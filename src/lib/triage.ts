import type { Answer, Level, Pet, Question, Region, Species } from '../data/types';
import { SPECIES, fill } from '../data/species';

export const questionsFor = (species: Species, region: Region): Question[] => [...region.questions, species.alertQuestion];

export const findRegion = (species: Species, regionId?: string) => species.regions.find((r) => r.id === regionId);

export interface Evaluation {
  level: Level;
  reasons: string[]; // warning signs found
  unsure: string[]; // questions the owner was not sure about
  goodToKnow: string[];
  calm: { text: string; answer: string }[]; // reassuring answers (used when the result is green)
}

/**
 * Turns the owner's answers into one of three next steps.
 *  - any red warning sign                        -> red (go now)
 *  - "not sure" on a red-level question           -> at least amber
 *  - any amber warning sign, or 2+ "not sure"     -> amber (book soon)
 *  - otherwise                                    -> green (keep watching)
 */
export function evaluate(pet: Pet, regionId: string, answers: Record<string, Answer>): Evaluation {
  const species = SPECIES[pet.species];
  const region = findRegion(species, regionId)!;
  const qs = questionsFor(species, region);
  let level: Level = 'green';
  const reasons: string[] = [];
  const unsure: string[] = [];
  const goodToKnow: string[] = [];
  const calm: { text: string; answer: string }[] = [];
  const raise = (l: Level) => {
    if (l === 'red' || (l === 'amber' && level === 'green')) level = l;
  };
  for (const q of qs) {
    const a = answers[q.id];
    if (!a) continue;
    if (a === 'unsure') {
      unsure.push(fill(q.text, pet.name));
      if (q.level === 'red') raise('amber');
      continue;
    }
    if (a === q.concern) {
      if (q.level === 'info') goodToKnow.push(fill(q.reason, pet.name));
      else {
        reasons.push(fill(q.reason, pet.name));
        raise(q.level);
      }
    } else if (q.level !== 'info') {
      calm.push({ text: fill(q.text, pet.name), answer: a === 'yes' ? 'Yes' : 'No' });
    }
  }
  if (unsure.length >= 2) raise('amber');
  return { level, reasons, unsure, goodToKnow, calm };
}

export const LEVEL_COPY: Record<Level, { title: string; short: string; action: string }> = {
  red: { title: 'Go to a vet now', short: 'Go now', action: 'Take {name} to a vet now. Call ahead so they can get ready.' },
  amber: { title: 'Book a vet visit soon', short: 'Book', action: 'Book an appointment in the next 24–48 hours. Go sooner if things get worse.' },
  green: { title: 'Keep watching at home', short: 'Watch', action: 'No warning signs right now. Keep an eye on {name} and check again if anything changes.' },
};
