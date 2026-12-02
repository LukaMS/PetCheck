import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useStore } from '../state/store';

const STEPS = ['Pet', 'Body area', 'Questions', 'Result', 'Prep sheet'];

/** Progress bar for the check. Steps you have already reached are links. */
export function Stepper({ current }: { current: 1 | 2 | 3 | 4 | 5 }) {
  const { state } = useStore();
  const d = state.draft;
  const reachable = [true, !!d.petId, !!d.petId && !!d.regionId, !!d.checkId, !!d.checkId];
  const href = ['/check/pet', '/check/area', '/check/questions', `/check/result/${d.checkId}`, `/check/prep/${d.checkId}`];
  return (
    <nav className="stepper" aria-label="Health check steps">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const inner = (
          <>
            <span className="num">{n < current && reachable[i] ? <Check size={15} strokeWidth={3} aria-hidden="true" /> : n}</span>
            <span className="txt">{label}</span>
          </>
        );
        if (n === current)
          return (
            <span key={n} className="step current" aria-current="step">
              {inner}
            </span>
          );
        if (reachable[i])
          return (
             <Link key={n} to={href[i]} className={`step ${n < current ? 'done' : 'ahead'}`} aria-label={`Step ${n}: ${label}`}>
              {inner}
            </Link>
          );
        return (
          <span key={n} className="step" aria-disabled="true" title="Finish the earlier steps first">
            {inner}
          </span>
        );
      })}
    </nav>
  );
}
