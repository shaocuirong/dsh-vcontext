import json
from pathlib import Path
import tempfile
import unittest

from vcontext import ContextStore, ContextError


class ReplacementTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.path = Path(self.tmp.name) / 'memory.db'
        self.store = ContextStore(self.path, json.dumps(['project', 'alice']), budget=6000)
        # Exercise the legacy policy independently of the v0.13 default controller.
        self.store.dispatch('auto_configure', {'l2_enabled': False})
        # New namespaces now default to threshold_then_turns; pin the previous
        # defaults explicitly so the legacy-mode tests keep their original intent.
        self.store.set_policy(mode='manual', every_n=5, threshold_pct=80, target_pct=50,
                              strategy='value', keep_recent=1)

    def tearDown(self):
        self.store.close()
        self.tmp.cleanup()

    def pages(self):
        core = self.store.write('must stay', title='core', tier='core')['page']['id']
        working = [self.store.write(str(i) * 550, title=str(i), tier='working')['page']['id'] for i in range(5)]
        return core, working

    def test_manual_mode_does_not_replace(self):
        self.pages()
        result = self.store.policy_tick(turn_id='1')
        self.assertFalse(result['triggered'])
        self.assertFalse(result['armed'])
        self.assertEqual(result['evicted'], [])

    def test_empty_session_explains_noop_and_does_not_count_a_replacement(self):
        result = self.store.policy_tick(force=True)
        self.assertEqual(result['noop_reason'], 'no_working_pages')
        self.assertEqual(result['outcome'], 'unchanged')
        self.assertEqual(result['runs'], 0)
        self.assertEqual(result['working_pages'], 0)

    def test_protected_and_below_target_are_distinct_noop_reasons(self):
        self.store.write('small working page', tier='working')
        self.assertEqual(self.store.policy_tick(force=True)['noop_reason'], 'protected_pages')
        self.store.set_policy(keep_recent=0)
        result = self.store.policy_tick(force=True)
        self.assertEqual(result['noop_reason'], 'below_target')
        self.assertEqual(result['runs'], 0)

    def test_interval_deduplicates_steps_persists_and_preserves_content(self):
        core, working = self.pages()
        self.store.set_policy(mode='turns', every_n=2, target_pct=20)
        self.assertFalse(self.store.policy_tick(turn_id='10')['triggered'])
        self.assertFalse(self.store.policy_tick(turn_id='10')['triggered'])
        self.store.close()
        self.store = ContextStore(self.path, json.dumps(['project', 'alice']), budget=6000)
        result = self.store.policy_tick(turn_id='11')
        self.assertTrue(result['triggered'])
        self.assertTrue(result['evicted'])
        self.assertNotIn(core, result['evicted'])
        self.assertNotIn(working[-1], result['evicted'])
        for page_id in result['evicted']:
            self.assertTrue(self.store.read(page_id)['content'])
        self.assertFalse(self.store.policy_tick()['triggered'])

    def test_threshold_target_and_namespace_isolation(self):
        self.pages()
        self.store.set_policy(mode='threshold', threshold_pct=50, target_pct=25, keep_recent=0)
        result = self.store.policy_tick()
        self.assertTrue(result['triggered'])
        self.assertLessEqual(result['after'], result['target'])
        with ContextStore(self.path, json.dumps(['project', 'bob'])) as peer:
            self.assertEqual(peer.replacement_policy()['mode'], 'threshold')
        with ContextStore(self.path, json.dumps(['other', 'bob'])) as other:
            self.assertEqual(other.replacement_policy(), dict(
                mode='threshold_then_turns', every_n=1, threshold_pct=63, target_pct=50,
                strategy='value', keep_recent=3))

    def test_protected_core_reports_unreachable_target_without_deletion(self):
        core = self.store.write('x' * 2000, tier='core')['page']['id']
        self.store.set_policy(target_pct=5, keep_recent=0)
        result = self.store.policy_tick(force=True)
        self.assertFalse(result['target_reached'])
        self.assertEqual(result['evicted'], [])
        self.assertEqual(len(self.store.read(core)['content']), 2000)

    def test_invalid_configuration_is_atomic(self):
        before = self.store.replacement_policy()
        for config in [dict(mode='bad'), dict(every_n=True), dict(every_n=0),
                       dict(target_pct=90, threshold_pct=80), dict(unknown=1), dict(keep_recent=21)]:
            with self.assertRaises(ContextError):
                self.store.set_policy(**config)
            self.assertEqual(self.store.replacement_policy(), before)

    def test_either_mode_and_lru_record_auditable_reason(self):
        _, working = self.pages()
        self.store.set_policy(mode='either', every_n=2, threshold_pct=90,
                              target_pct=25, keep_recent=0, strategy='lru')
        self.assertFalse(self.store.policy_tick(turn_id='1')['triggered'])
        result = self.store.policy_tick(turn_id='2')
        self.assertEqual(result['reason'], 'turns')
        self.assertEqual(result['evicted'][0], working[0])
        dashboard = self.store.dashboard()
        self.assertTrue(any(e['operation'] == 'policy_replace' for e in dashboard['residency']))
        self.assertEqual(dashboard['replacement']['state']['runs'], 1)


class ThresholdThenTurnsTests(unittest.TestCase):
    """The default two-phase policy for namespaces without a saved policy row."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.path = Path(self.tmp.name) / 'memory.db'
        self.scope = ['fresh', 'alice']
        self.store = self.open(l2=False)

    def tearDown(self):
        self.store.close()
        self.tmp.cleanup()

    def open(self, l2=False, budget=6000):
        store = ContextStore(self.path, json.dumps(self.scope), budget=budget)
        # Most scenarios disable automatic L2 protection to isolate the policy;
        # the protected-page scenario explicitly re-enables it.
        store.dispatch('auto_configure', {'l2_enabled': l2})
        return store

    def reopen(self, l2=False):
        self.store.close()
        self.store = self.open(l2=l2)

    def pages(self, count=8, size=500, core='must stay'):
        core_id = self.store.write(core, title='core', tier='core')['page']['id']
        working = [self.store.write(chr(97 + i) * size, title=str(i), tier='working')['page']['id']
                   for i in range(count)]
        return core_id, working

    def test_new_namespace_defaults_to_63_50_one_turn_keep_three(self):
        self.assertEqual(self.store.replacement_policy(), dict(
            mode='threshold_then_turns', every_n=1, threshold_pct=63, target_pct=50,
            strategy='value', keep_recent=3))
        self.assertEqual(self.store.replacement_state(),
                         dict(turns=0, runs=0, armed=False, last={}))
        core_id, working = self.pages()
        result = self.store.policy_tick()
        before = result['before']
        self.assertGreaterEqual(before * 100, 6000 * 63)
        self.assertEqual(result['target'], 3000)
        self.assertFalse(result['triggered'])
        self.assertEqual(result['evicted'], [])
        self.assertTrue(result['armed'])
        self.assertFalse(result['armed_before'])
        self.assertEqual(result['reason'], 'threshold')
        self.assertEqual(result['noop_reason'], 'armed')
        self.assertEqual(result['turns'], 0)
        state = self.store.replacement_state()
        self.assertTrue(state['armed'])
        self.assertEqual((state['turns'], state['runs']), (0, 0))
        self.assertEqual(state['last']['reason'], 'threshold')
        self.assertTrue(state['last']['armed'])
        self.assertTrue(all(self.store.read(page_id)['tier'] == 'working' for page_id in working))
        self.assertEqual(self.store.read(core_id)['tier'], 'core')

    def test_below_threshold_never_arms_or_replaces(self):
        self.store.write('a' * 300, title='a', tier='working')
        self.store.write('b' * 300, title='b', tier='working')
        for turn in ('u1', 'u2'):
            result = self.store.policy_tick(turn_id=turn)
            self.assertFalse(result['triggered'])
            self.assertFalse(result['armed'])
            self.assertEqual(result['evicted'], [])
            self.assertIsNone(result.get('reason'))
            self.assertLess(result['before'] * 100, 6000 * 63)
        state = self.store.replacement_state()
        self.assertFalse(state['armed'])
        self.assertEqual((state['turns'], state['runs']), (0, 0))

    def test_threshold_only_arms_then_next_real_user_turn_replaces(self):
        core_id, working = self.pages()
        armed = self.store.policy_tick()
        self.assertFalse(armed['triggered'])
        self.assertTrue(armed['armed'])
        self.assertEqual(armed['evicted'], [])
        self.assertEqual(self.store.replacement_state()['turns'], 0)
        waiting = self.store.policy_tick()
        self.assertFalse(waiting['triggered'])
        self.assertTrue(waiting['armed'])
        self.assertEqual(waiting['noop_reason'], 'awaiting_turns')
        self.assertEqual(waiting['evicted'], [])
        result = self.store.policy_tick(turn_id='100')
        self.assertTrue(result['triggered'])
        self.assertEqual(result['reason'], 'threshold_then_turns')
        self.assertTrue(result['armed_before'])
        self.assertFalse(result['armed'])
        self.assertTrue(result['evicted'])
        self.assertEqual(set(result['evicted']), set(working[:4]))
        self.assertLessEqual(result['after'], result['target'])
        self.assertEqual((result['turns'], result['runs']), (0, 1))
        self.assertNotIn(core_id, result['evicted'])
        for page_id in working[-3:]:
            self.assertEqual(self.store.read(page_id)['tier'], 'working')
        for page_id in result['evicted']:
            self.assertEqual(self.store.read(page_id)['tier'], 'archive')
            self.assertTrue(self.store.read(page_id)['content'])
        state = self.store.replacement_state()
        self.assertFalse(state['armed'])
        self.assertEqual((state['turns'], state['runs']), (0, 1))
        self.assertEqual(state['last']['reason'], 'threshold_then_turns')
        self.assertFalse(state['last']['armed'])
        again = self.store.policy_tick(turn_id='101')
        self.assertFalse(again['triggered'])
        self.assertEqual(again['evicted'], [])
        self.assertFalse(again['armed'])

    def test_threshold_crossing_on_user_turn_arms_only_and_duplicates_do_not_count(self):
        _, working = self.pages()
        first = self.store.policy_tick(turn_id='t1')
        self.assertFalse(first['triggered'])
        self.assertTrue(first['armed'])
        self.assertEqual(first['evicted'], [])
        self.assertEqual(first['reason'], 'threshold')
        self.assertEqual(first['turns'], 0)
        duplicate = self.store.policy_tick(turn_id='t1')
        self.assertFalse(duplicate['triggered'])
        self.assertTrue(duplicate['armed'])
        self.assertEqual(duplicate['turns'], 0)
        self.assertEqual(duplicate['evicted'], [])
        state = self.store.replacement_state()
        self.assertTrue(state['armed'])
        self.assertEqual((state['turns'], state['runs']), (0, 0))
        second = self.store.policy_tick(turn_id='t2')
        self.assertTrue(second['triggered'])
        self.assertEqual(second['reason'], 'threshold_then_turns')
        self.assertEqual(second['evicted'], working[:4])
        self.assertEqual(second['runs'], 1)
        self.assertFalse(self.store.replacement_state()['armed'])

    def test_persisted_armed_interval_counts_only_new_turns_across_reopen(self):
        self.assertEqual(self.store.set_policy(mode='threshold_then_turns', every_n=2,
                                                threshold_pct=63, target_pct=50,
                                                keep_recent=3)['every_n'], 2)
        _, working = self.pages()
        armed = self.store.policy_tick()
        self.assertTrue(armed['armed'])
        self.assertFalse(armed['triggered'])
        self.reopen()
        self.assertTrue(self.store.replacement_state()['armed'])
        self.assertEqual(self.store.replacement_state()['turns'], 0)
        one = self.store.policy_tick(turn_id='a')
        self.assertFalse(one['triggered'])
        self.assertTrue(one['armed'])
        self.assertEqual(one['turns'], 1)
        duplicate = self.store.policy_tick(turn_id='a')
        self.assertFalse(duplicate['triggered'])
        self.assertEqual(duplicate['turns'], 1)
        self.assertEqual(duplicate['evicted'], [])
        self.reopen()
        state = self.store.replacement_state()
        self.assertTrue(state['armed'])
        self.assertEqual(state['turns'], 1)
        two = self.store.policy_tick(turn_id='b')
        self.assertTrue(two['triggered'])
        self.assertEqual(two['reason'], 'threshold_then_turns')
        self.assertTrue(two['evicted'])
        self.assertEqual(two['evicted'], working[:4])
        self.assertFalse(two['armed'])
        self.assertEqual((two['turns'], two['runs']), (0, 1))
        after = self.store.replacement_state()
        self.assertFalse(after['armed'])
        self.assertEqual(after['turns'], 0)
        late_duplicate = self.store.policy_tick(turn_id='b')
        self.assertFalse(late_duplicate['triggered'])
        self.assertEqual(late_duplicate['evicted'], [])
        new_turn = self.store.policy_tick(turn_id='c')
        self.assertFalse(new_turn['triggered'])
        self.assertFalse(new_turn['armed'])

    def test_armed_stays_when_pages_are_protected(self):
        self.reopen(l2=True)
        _, working = self.pages(count=7, size=550)
        armed = self.store.policy_tick()
        self.assertTrue(armed['armed'])
        self.assertFalse(armed['triggered'])
        first = self.store.policy_tick(turn_id='u1')
        self.assertTrue(first['triggered'])
        self.assertEqual(first['evicted'], [])
        self.assertEqual(first['outcome'], 'unchanged')
        self.assertEqual(first['noop_reason'], 'protected_pages')
        self.assertGreater(first['after'], first['target'])
        self.assertTrue(first['armed'])
        self.assertEqual((first['turns'], first['runs']), (0, 0))
        second = self.store.policy_tick(turn_id='u2')
        self.assertTrue(second['triggered'])
        self.assertEqual(second['evicted'], [])
        self.assertEqual(second['noop_reason'], 'protected_pages')
        self.assertTrue(second['armed'])
        state = self.store.replacement_state()
        self.assertTrue(state['armed'])
        self.assertEqual((state['turns'], state['runs']), (0, 0))
        self.assertTrue(all(self.store.read(page_id)['tier'] == 'working' for page_id in working))

    def test_armed_stays_and_retries_when_target_unreachable(self):
        core_id, working = self.pages(count=4, size=500, core='c' * 2600)
        armed = self.store.policy_tick()
        self.assertTrue(armed['armed'])
        self.assertFalse(armed['triggered'])
        first = self.store.policy_tick(turn_id='u1')
        self.assertTrue(first['triggered'])
        self.assertTrue(first['armed'])
        self.assertEqual(first['outcome'], 'replaced')
        self.assertEqual(set(first['evicted']), {working[0]})
        self.assertGreater(first['after'], first['target'])
        self.assertEqual((first['turns'], first['runs']), (0, 1))
        second = self.store.policy_tick(turn_id='u2')
        self.assertTrue(second['triggered'])
        self.assertTrue(second['armed'])
        self.assertEqual(second['evicted'], [])
        self.assertEqual(second['noop_reason'], 'protected_pages')
        self.assertEqual((second['turns'], second['runs']), (0, 1))
        self.assertEqual(self.store.read(core_id)['tier'], 'core')
        state = self.store.replacement_state()
        self.assertTrue(state['armed'])
        self.assertEqual(state['runs'], 1)

    def test_manual_force_replaces_immediately_below_threshold_and_disarms_at_target(self):
        core_id, working = self.pages(count=5, size=550)
        forced = self.store.policy_tick(force=True)
        self.assertLess(forced['before'] * 100, 6000 * 63)
        self.assertTrue(forced['triggered'])
        self.assertEqual(forced['reason'], 'manual')
        self.assertFalse(forced['armed_before'])
        self.assertFalse(forced['armed'])
        self.assertTrue(forced['evicted'])
        self.assertLessEqual(forced['after'], forced['target'])
        self.assertEqual((forced['turns'], forced['runs']), (0, 1))
        self.assertNotIn(core_id, forced['evicted'])
        state = self.store.replacement_state()
        self.assertFalse(state['armed'])
        self.assertEqual((state['turns'], state['runs']), (0, 1))
        self.assertEqual(state['last']['reason'], 'manual')
        self.assertTrue(all(self.store.read(page_id)['tier'] == 'working' for page_id in working[-3:]))

    def test_manual_force_disarms_when_armed_and_reaches_target(self):
        _, working = self.pages()
        armed = self.store.policy_tick()
        self.assertTrue(armed['armed'])
        forced = self.store.policy_tick(force=True)
        self.assertTrue(forced['triggered'])
        self.assertEqual(forced['reason'], 'manual')
        self.assertTrue(forced['armed_before'])
        self.assertFalse(forced['armed'])
        self.assertEqual(set(forced['evicted']), set(working[:4]))
        self.assertLessEqual(forced['after'], forced['target'])
        self.assertFalse(self.store.replacement_state()['armed'])

    def test_manual_force_keeps_armed_when_target_unreachable(self):
        core_id, working = self.pages(count=4, size=500, core='c' * 2600)
        armed = self.store.policy_tick()
        self.assertTrue(armed['armed'])
        forced = self.store.policy_tick(force=True)
        self.assertTrue(forced['triggered'])
        self.assertEqual(forced['reason'], 'manual')
        self.assertTrue(forced['armed_before'])
        self.assertTrue(forced['armed'])
        self.assertEqual(set(forced['evicted']), {working[0]})
        self.assertGreater(forced['after'], forced['target'])
        self.assertEqual((forced['turns'], forced['runs']), (0, 1))
        retry = self.store.policy_tick(turn_id='u1')
        self.assertTrue(retry['triggered'])
        self.assertEqual(retry['reason'], 'threshold_then_turns')
        self.assertEqual(retry['evicted'], [])
        self.assertTrue(retry['armed'])
        self.assertEqual(self.store.read(core_id)['tier'], 'core')

    def test_saved_legacy_policy_is_unchanged_after_reopen(self):
        old = self.store.set_policy(mode='manual', every_n=5, threshold_pct=80, target_pct=50,
                                    strategy='value', keep_recent=1)
        self.reopen()
        self.assertEqual(self.store.replacement_policy(), old)
        core_id, working = self.pages()
        result = self.store.policy_tick(turn_id='1')
        self.assertFalse(result['triggered'])
        self.assertEqual(result['evicted'], [])
        self.assertFalse(self.store.replacement_state()['armed'])
        self.assertEqual(self.store.replacement_state()['runs'], 0)

    def test_legacy_state_row_without_armed_column_migrates_additively(self):
        import sqlite3
        legacy_path = Path(self.tmp.name) / 'legacy.db'
        raw = sqlite3.connect(str(legacy_path))
        try:
            raw.execute("""CREATE TABLE replacement_state(
                scope TEXT PRIMARY KEY, last_turn TEXT, turns INTEGER NOT NULL DEFAULT 0,
                runs INTEGER NOT NULL DEFAULT 0, last_result TEXT NOT NULL DEFAULT '{}')""")
            raw.execute('INSERT INTO replacement_state VALUES(?,?,?,?,?)',
                        (json.dumps(self.scope), 'old-turn', 2, 1, '{}'))
            raw.commit()
        finally:
            raw.close()
        with ContextStore(legacy_path, json.dumps(self.scope), budget=6000) as store:
            store.dispatch('auto_configure', {'l2_enabled': False})
            state = store.replacement_state()
            self.assertFalse(state['armed'])
            self.assertEqual((state['turns'], state['runs']), (2, 1))
            self.assertEqual(store.replacement_policy()['mode'], 'threshold_then_turns')
            result = store.policy_tick(force=True)
            self.assertEqual(result['reason'], 'manual')
            self.assertFalse(store.replacement_state()['armed'])


if __name__ == '__main__':
    unittest.main()
