// Proposed for lemma: src/platform/port.ts (item OS-L4; Life methods arrive with A9).
// One interface in front of every native capability, so the React workspace never calls Capacitor directly
// and a future host only has to implement this port. Web and iPad get the same interface with "unsupported".

export type Capability =
  | 'timer' | 'reminders' | 'share' | 'calendar' | 'push' | 'moneyIntake' // existing (N123, N163, N296)
  | 'browser' | 'browserWatch' | 'browserDrive' | 'lookups' | 'rulesSigning'
  | 'activityIntake' | 'health' | 'usage' | 'imap' | 'memorySignals' | 'secureScreen'

export type Permission = 'granted' | 'denied' | 'not-asked' | 'not-needed'

export interface CapabilityInfo {
  available: boolean
  permission: Permission
  /** Plain words for Settings when unavailable, e.g. "Update the app" or "Only on your phone". */
  reason?: string
}

export type Decision = 'allow' | 'ask' | 'block' | 'hand'
export type ActionClass =
  | 'read' | 'navigate' | 'navigate.outside' | 'tabs' | 'view' | 'ui' | 'type.search' | 'type.other' | 'submit'
  | 'cart' | 'post' | 'send' | 'account.create' | 'account.change' | 'delete' | 'upload' | 'download' | 'order'
  | 'payment' | 'credentials' | 'external' | 'permissions' | 'storage'
export type Preset = 'research' | 'shopping' | 'errands' | 'custom'

export interface RuleChange {
  /** Registrable domain ("amazon.in") or a group id ("commerce"). */
  target: string
  actionClass: ActionClass
  decision: Decision
  scope: 'all' | 'session'
}

export interface RuleView {
  target: string
  actionClass: ActionClass
  decision: Decision
  source: 'fixed' | 'default' | 'group' | 'site' | 'session'
  /** True when this phone signed it; only signed rules may be looser than the defaults. */
  signedHere: boolean
}

export interface BrowserSessionView {
  id: string
  kind: 'watch' | 'drive'
  state: 'waiting_for_chat' | 'active' | 'paused' | 'handed_over' | 'ended'
  task: string
  client?: string
  endsAt: string
}

export interface PlatformPort {
  readonly host: 'android' | 'web' | 'ipad'
  /** Increases by one with every new native method (A3 checks it at start-up). */
  readonly bridgeVersion: number
  capabilities(): Promise<Record<Capability, CapabilityInfo>>

  // Browser
  browserOpen(o: { url?: string; site?: string }): Promise<void>
  browserWatch(): Promise<void>
  browserDrive(o: { task?: string; preset: Preset; requestId?: string }): Promise<void>
  browserSessions(): Promise<BrowserSessionView[]>
  browserStop(): Promise<void>

  // Rules: tightening applies at once; loosening opens the app lock and is signed on the phone.
  rulesGet(): Promise<RuleView[]>
  rulesSet(changes: RuleChange[]): Promise<{ applied: number; needsPhone: number }>

  // Lookups
  lookupWindowStart(o: { clientId: string; sources: string[]; minutes: 15 | 30 | 60 }): Promise<void>
  lookupStop(): Promise<void>
  approvalDecide(o: { requestId: string; decision: 'allow' | 'allow_once' | 'deny'; minutes?: 15 | 30 | 60 }): Promise<void>

  // Device data
  intakeSet(o: { activity: boolean; apps: string[] }): Promise<void>
  openNotificationAccess(): Promise<void>
  healthRequest(o: { types: ('sleep' | 'steps' | 'exercise')[]; background: boolean; history: boolean }): Promise<CapabilityInfo>
  usageSet(o: { apps: string[] }): Promise<void>
  memorySignals(o: { enabled: boolean; categories: string[] }): Promise<void>

  // Safety
  setSecureScreen(on: boolean): Promise<void>
  deviceRevokeSelf(): Promise<void>
}

export class UnsupportedError extends Error {
  constructor(readonly capability: Capability) {
    super(`${capability} is only available in the Lemma app on your phone`)
  }
}

const off: CapabilityInfo = { available: false, permission: 'not-needed', reason: 'Only on your phone' }
const fail = (c: Capability) => () => Promise.reject(new UnsupportedError(c))

/** Website and iPad: everything native is unsupported; screens show "Open on your phone". */
export const webPort: PlatformPort = {
  host: 'web',
  bridgeVersion: 0,
  capabilities: async () => ({
    timer: off, reminders: off, share: off, calendar: off, push: off, moneyIntake: off,
    browser: off, browserWatch: off, browserDrive: off, lookups: off, rulesSigning: off,
    activityIntake: off, health: off, usage: off, imap: off, memorySignals: off, secureScreen: off,
  }),
  browserOpen: fail('browser'),
  browserWatch: fail('browserWatch'),
  browserDrive: fail('browserDrive'),
  browserSessions: async () => [],
  browserStop: fail('browser'),
  rulesGet: fail('rulesSigning'),
  // The web editor writes tightening changes through life_command instead; it never calls this.
  rulesSet: fail('rulesSigning'),
  lookupWindowStart: fail('lookups'),
  lookupStop: fail('lookups'),
  approvalDecide: fail('lookups'),
  intakeSet: fail('activityIntake'),
  openNotificationAccess: fail('activityIntake'),
  healthRequest: fail('health'),
  usageSet: fail('usage'),
  memorySignals: fail('memorySignals'),
  setSecureScreen: async () => undefined,
  deviceRevokeSelf: fail('lookups'),
}
