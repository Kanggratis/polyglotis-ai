import type { StoreMigration } from '$sdk';
import type { RecordingSession, StudySet } from '../../types';

/**
 * PersistedState mirrors EXACTLY the object returned by `partialize`
 * in `store/index.ts` — persisted fields only.
 */
export interface PersistedState extends Record<string, unknown> {
  sessions: RecordingSession[];
  studySets: StudySet[];
  uiLanguage: string;
  targetCode: string;
  speed: number;
}

/**
 * Baseline for a brand-new app: version 0 with an empty registry.
 * Append contiguous steps (and bump by exactly 1) for future shape changes.
 */
export const STORE_SCHEMA_VERSION = 1;

const migrateV0ToV1: StoreMigration<PersistedState> = {
  fromVersion: 0,
  toVersion: 1,
  migrate: (state) => ({
    ...state,
    sessions: Array.isArray(state.sessions) ? state.sessions : [],
    studySets: Array.isArray(state.studySets) ? state.studySets : [],
    uiLanguage: typeof state.uiLanguage === 'string' ? state.uiLanguage : 'id',
    targetCode: typeof state.targetCode === 'string' ? state.targetCode : 'en',
    speed: typeof state.speed === 'number' ? state.speed : 1,
  }),
};

export const STORE_MIGRATIONS: StoreMigration<PersistedState>[] = [migrateV0ToV1];
