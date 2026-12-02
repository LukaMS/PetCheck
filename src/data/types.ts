export type SpeciesId = 'dog' | 'cat' | 'snake';
export type Answer = 'yes' | 'no' | 'unsure';
export type Level = 'red' | 'amber' | 'green';

/**
 * One yes/no question in a body-area check.
 * `concern` is the answer that is a warning sign.
 * `level` is how serious that warning sign is:
 *  - red:   go to a vet now
 *  - amber: book a vet visit soon
 *  - info:  not a warning sign, but worth telling the owner (shown as "Good to know")
 * Text can include {name}, which is replaced with the pet's name.
 */
export interface Question {
  id: string;
  text: string;
  hint?: string;
  concern: 'yes' | 'no';
  level: 'red' | 'amber' | 'info';
  reason: string;
  detailPrompt?: string;
}

export interface Hotspot {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

export interface Region {
  id: string;
  label: string;
  /** Clickable area on the body map (SVG units, 600 x 360). Omit for list-only areas. */
  hotspot?: Hotspot;
  /** Where the label pin sits on the body map (SVG units). */
  pin?: { x: number; y: number };
  questions: Question[];
  watch: string[];
  bring: string[];
}

export interface Species {
  id: SpeciesId;
  name: string;
  plural: string;
  examples: string;
  regions: Region[];
  alertQuestion: Question;
  bring: string[];
  watch: string[];
  learn: { title: string; points: string[] };
  vetNote?: string;
}

export interface Pet {
  id: string;
  name: string;
  species: SpeciesId;
  ageYears: number | null;
  breed?: string;
  sex?: 'female' | 'male' | 'unknown';
  weightKg?: number | null;
}

export type LogKind = 'symptom' | 'meal' | 'shed' | 'enclosure' | 'note' | 'check' | 'vet';

export interface LogEntry {
  id: string;
  petId: string;
  at: string; // ISO date
  kind: LogKind;
  text: string;
}

export interface CheckRecord {
  id: string;
  petId: string;
  regionId: string;
  createdAt: string;
  answers: Record<string, Answer>;
  details: Record<string, string>;
  level: Level;
  bring: Record<string, boolean>;
  notes: string;
  sentTo?: { clinic: string; email: string; at: string };
}

export interface Reminder {
  id: string;
  petId: string;
  dueAt: string;
  text: string;
}

export interface Owner {
  name: string;
  phone: string;
  email: string;
}

export interface Draft {
  petId?: string;
  regionId?: string;
  answers: Record<string, Answer>;
  details: Record<string, string>;
  index: number;
  checkId?: string;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
  driveMin: number;
  hours: string;
  open24h: boolean;
  phone: string;
  email: string;
  species: SpeciesId[];
  note?: string;
  mapQuery: string;
}
