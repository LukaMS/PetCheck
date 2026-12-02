import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import type { CheckRecord, Draft, LogEntry, Owner, Pet, Reminder } from '../data/types';
import { uid } from '../lib/format';

export interface AppState {
  version: 1;
  pets: Pet[];
  log: LogEntry[];
  checks: CheckRecord[];
  reminders: Reminder[];
  owner: Owner;
  draft: Draft;
}

const STORAGE_KEY = 'petcheck-state-v1';
const emptyDraft = (petId?: string): Draft => ({ petId, answers: {}, details: {}, index: 0 });

function hoursAgo(h: number) {
  return new Date(Date.now() - h * 36e5).toISOString();
}

export function seedState(): AppState {
  const pets: Pet[] = [
    { id: 'max', name: 'Max', species: 'dog', ageYears: 4, breed: 'Labrador retriever', sex: 'male', weightKg: 31 },
    { id: 'luna', name: 'Luna', species: 'cat', ageYears: 2, breed: 'Domestic shorthair', sex: 'female', weightKg: 4.2 },
    { id: 'bobby', name: 'Bobby', species: 'snake', ageYears: 3, breed: 'Corn snake (amelanistic)', sex: 'unknown', weightKg: 0.45 },
  ];
  const log: LogEntry[] = [
    { id: uid(), petId: 'max', at: hoursAgo(20), kind: 'symptom', text: 'Chewed a squeaky toy. A piece is missing.' },
    { id: uid(), petId: 'max', at: hoursAgo(7), kind: 'meal', text: 'Skipped breakfast.' },
    { id: uid(), petId: 'max', at: hoursAgo(6.5), kind: 'symptom', text: 'Vomited once after drinking water.' },
    { id: uid(), petId: 'luna', at: hoursAgo(50), kind: 'note', text: 'Annual check-up booked for next month.' },
    { id: uid(), petId: 'bobby', at: hoursAgo(24 * 9), kind: 'meal', text: 'Fed one adult mouse. Ate normally.' },
    { id: uid(), petId: 'bobby', at: hoursAgo(26), kind: 'enclosure', text: 'Warm side 30 °C, humidity 35%.' },
    { id: uid(), petId: 'bobby', at: hoursAgo(5), kind: 'shed', text: 'Shed came off in pieces. Some skin still on the tail tip.' },
  ];
  return {
    version: 1,
    pets,
    log,
    checks: [],
    reminders: [],
    owner: { name: '', phone: '', email: '' },
    draft: emptyDraft(),
  };
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.version === 1) return s as AppState;
    }
  } catch {
    /* storage unavailable: fall back to demo data */
  }
  return seedState();
}

type Action =
  | { type: 'addPet'; pet: Pet }
  | { type: 'updatePet'; pet: Pet }
  | { type: 'deletePet'; id: string }
  | { type: 'addLog'; entry: LogEntry }
  | { type: 'deleteLog'; id: string }
  | { type: 'startCheck'; petId?: string }
  | { type: 'setDraft'; patch: Partial<Draft> }
  | { type: 'saveCheck'; check: CheckRecord }
  | { type: 'updateCheck'; id: string; patch: Partial<CheckRecord> }
  | { type: 'addReminder'; reminder: Reminder }
  | { type: 'removeReminder'; id: string }
  | { type: 'setOwner'; owner: Owner }
  | { type: 'reset' };

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case 'addPet':
      return { ...s, pets: [...s.pets, a.pet] };
    case 'updatePet':
      return { ...s, pets: s.pets.map((p) => (p.id === a.pet.id ? a.pet : p)) };
    case 'deletePet':
      return {
        ...s,
        pets: s.pets.filter((p) => p.id !== a.id),
        log: s.log.filter((l) => l.petId !== a.id),
        checks: s.checks.filter((c) => c.petId !== a.id),
        reminders: s.reminders.filter((r) => r.petId !== a.id),
        draft: s.draft.petId === a.id ? emptyDraft() : s.draft,
      };
    case 'addLog':
      return { ...s, log: [...s.log, a.entry] };
    case 'deleteLog':
      return { ...s, log: s.log.filter((l) => l.id !== a.id) };
    case 'startCheck':
      return { ...s, draft: emptyDraft(a.petId) };
    case 'setDraft':
      return { ...s, draft: { ...s.draft, ...a.patch } };
    case 'saveCheck':
      return { ...s, checks: [...s.checks.filter((c) => c.id !== a.check.id), a.check] };
    case 'updateCheck':
      return { ...s, checks: s.checks.map((c) => (c.id === a.id ? { ...c, ...a.patch } : c)) };
    case 'addReminder':
      return { ...s, reminders: [...s.reminders, a.reminder] };
    case 'removeReminder':
      return { ...s, reminders: s.reminders.filter((r) => r.id !== a.id) };
    case 'setOwner':
      return { ...s, owner: a.owner };
    case 'reset':
      return seedState();
  }
}

const Ctx = createContext<{ state: AppState; dispatch: (a: Action) => void } | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore must be used inside StoreProvider');
  return c;
}

export function usePet(id?: string) {
  const { state } = useStore();
  return state.pets.find((p) => p.id === id);
}
