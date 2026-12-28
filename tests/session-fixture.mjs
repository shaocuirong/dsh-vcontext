// DSH 0.3 test fixture: the runtime Session/SessionStore moved to
// @deepseek-ai/dsh-session-store and Session creation now goes through
// ctx.sessionData -> SessionStore.prepare/enter/announce. This module keeps
// tests on the real classes while providing an in-memory SessionData provider
// and the small convenience surface the existing fixtures used to get from the
// pre-0.3 SessionStore (create / prepare(id) / fork).
import { Context } from '@deepseek-ai/cordis';
import { Session, SessionStore as RuntimeSessionStore } from '@deepseek-ai/dsh-session-store';
import { SessionDataService, ArraySessionData, buildForkCreation } from '@deepseek-ai/dsh-session-data';
import { buildSessionHeader, checkSessionLog } from '@deepseek-ai/dsh-session';
import { NativeToolRegistry } from '@deepseek-ai/dsh-tools/pipeline';

export { Session };

/** Writable ArraySessionData provider; no backend means flush/close are no-ops. */
export class InMemorySessionDataService extends SessionDataService {
  async createData(header, options) {
    const { seed, inheritedEventCount } = options;
    const log = checkSessionLog(header.id, header, seed, inheritedEventCount, 'snapshot');
    return new ArraySessionData(log, this);
  }

  async open() {
    throw new Error('InMemorySessionDataService has no stored sessions to open');
  }
}

const providers = new WeakMap();

/** Real SessionStore with a per-Context in-memory SessionData provider attached. */
export class SessionStore extends RuntimeSessionStore {
  constructor(ctx) {
    if (!providers.has(ctx)) providers.set(ctx, new InMemorySessionDataService(ctx));
    super(ctx);
    this.sessionData = providers.get(ctx);
    this.sessionDataBySession = new WeakMap();
  }

  #live(header, options) {
    const data = new ArraySessionData(checkSessionLog(header.id, header, options.seed, options.inheritedEventCount, 'snapshot'), this.sessionData);
    const session = super.prepare(data, { mode: 'create' });
    void data.flush();
    this.enter(session);
    this.announce(session);
    this.sessionDataBySession.set(session, data);
    return session;
  }

  /**
   * Test-fixture equivalent of the removed synchronous SessionStore.create.
   * options: { meta?, seed?, inheritedEventCount? }. Uses the real
   * prepare/enter/announce path so listeners and live-store semantics are kept.
   */
  create(id, options = {}) {
    const { meta, ...rest } = options;
    return this.#live(buildSessionHeader(id, meta), rest);
  }

  /** Fork a live child at an inclusive source seq following the public data-layer seed rules. */
  fork(session, at, childId) {
    const parent = this.sessionDataBySession.get(session);
    if (!parent) throw new Error('fork source was not created by this fixture store');
    const creation = buildForkCreation(parent, childId, { at });
    return this.#live(creation.header, creation.options);
  }

  /**
   * A string id alone builds a writable detached session. A string plus
   * { seed, meta, inheritedEventCount } reconstructs a detached session from a
   * cold observation (the pre-0.3 host prepare shape used by adapter tests).
   * Real SessionData stays on the base path.
   */
  prepare(input, options) {
    if (typeof input !== 'string') return super.prepare(input, options);
    if (options?.seed !== undefined) {
      const header = options.meta ?? buildSessionHeader(input);
      const log = checkSessionLog(input, header, options.seed, options.inheritedEventCount ?? 0, 'snapshot');
      const data = new ArraySessionData(log, this.sessionData);
      const session = Session.fromData(data, { mode: 'restore' });
      this.sessionDataBySession.set(session, data);
      return session;
    }
    const data = new ArraySessionData(checkSessionLog(input, buildSessionHeader(input), undefined, undefined, 'snapshot'), this.sessionData);
    const session = Session.fromData(data, { mode: 'create' });
    this.sessionDataBySession.set(session, data);
    return session;
  }
}

/** Detached writable session for tests that do not need a live store. */
export function createStandaloneSession(id, options = {}) {
  return new SessionStore(new Context()).create(id, options);
}

/**
 * Validate a released/live log into detached writable Session data, then build
 * the real Session class over it. Replaces the removed Session.create(id, events,
 * header, inheritedEventCount) static.
 */
export function replaySession(id, events, header, inheritedEventCount = 0) {
  const log = checkSessionLog(id, header, events, inheritedEventCount, 'snapshot');
  const service = new InMemorySessionDataService(new Context());
  const data = new ArraySessionData(log, service);
  return Session.fromData(data, { mode: 'restore' });
}


/** 0.3 no longer makes ToolRuntime itself a root registry; install the native pipeline root for fixture tools. */
export function useNativeTools(tools, label = 'vctx-test-native') {
  return tools.setRoot(new NativeToolRegistry(label));
}
