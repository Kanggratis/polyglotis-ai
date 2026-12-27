import { configureStorage, createStore } from '$sdk';

import { STORE_MIGRATIONS, STORE_SCHEMA_VERSION } from './migrations';
import type { RecordingSession, StudySet } from '../types';

configureStorage({
  partialize: (state: AppStore) => ({
    sessions: state.sessions,
    studySets: state.studySets,
    uiLanguage: state.uiLanguage,
    targetCode: state.targetCode,
    speed: state.speed,
  }),
  schemaVersion: STORE_SCHEMA_VERSION,
  migrations: STORE_MIGRATIONS,
});

interface AppStore {
  sessions: RecordingSession[];
  studySets: StudySet[];
  uiLanguage: string;
  targetCode: string;
  speed: number;
  init: () => Promise<void>;
  addSession: (session: RecordingSession) => void;
  deleteSession: (id: string) => void;
  addStudySet: (studySet: StudySet) => void;
  deleteStudySet: (id: string) => void;
  setUiLanguage: (code: string) => void;
  setTargetCode: (code: string) => void;
  setSpeed: (speed: number) => void;
}

export const useAppStore = createStore<AppStore>((set) => ({
  sessions: [],
  studySets: [],
  uiLanguage: 'id',
  targetCode: 'en',
  speed: 1,
  init: async () => {},
  addSession: (session) =>
    set((state) => ({ sessions: [session, ...state.sessions].slice(0, 30) })),
  deleteSession: (id) => set((state) => ({ sessions: state.sessions.filter((s) => s.id !== id) })),
  addStudySet: (studySet) =>
    set((state) => ({ studySets: [studySet, ...state.studySets].slice(0, 100) })),
  deleteStudySet: (id) => set((state) => ({ studySets: state.studySets.filter((s) => s.id !== id) })),
  setUiLanguage: (uiLanguage) => set({ uiLanguage }),
  setTargetCode: (targetCode) => set({ targetCode }),
  setSpeed: (speed) => set({ speed }),
}));
