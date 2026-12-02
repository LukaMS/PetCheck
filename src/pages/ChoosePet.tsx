import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useStore } from '../state/store';
import { SPECIES } from '../data/species';
import { ageLabel } from '../lib/format';
import { Stepper } from '../components/Stepper';
import { PetAvatar } from '../components/ui';
import { PetFormModal } from '../components/dialogs';

export function ChoosePet() {
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const [adding, setAdding] = useState(false);
  const selected = state.draft.petId;

  const choose = (petId: string) => {
    if (petId !== state.draft.petId) dispatch({ type: 'startCheck', petId });
    nav('/check/area');
  };

  return (
    <>
      <Stepper current={1} />
      <div className="page-head">
        <Link to="/" className="back-link">
          ← Home
        </Link>
        <h1>Who are we checking on today?</h1>
        <p>Choose one of your pets, or add a new one.</p>
      </div>
      <div className="grid-2" style={{ maxWidth: 900 }}>
        {state.pets.map((p) => (
          <button key={p.id} className="pet-option" aria-pressed={selected === p.id} onClick={() => choose(p.id)}>
            <PetAvatar species={p.species} />
            <span className="grow">
              <span className="bold" style={{ display: 'block', fontSize: 18 }}>
                {p.name}
              </span>
              <span className="small muted">
                {SPECIES[p.species].name}
                {p.breed ? ` · ${p.breed}` : ''} · {ageLabel(p.ageYears)}
              </span>
            </span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        ))}
        <button className="pet-option add-option" onClick={() => setAdding(true)}>
          <span className="pet-avatar" style={{ background: 'var(--bg)' }}>
            <Plus size={24} aria-hidden="true" />
          </span>
          <span className="grow">
            <span className="bold" style={{ display: 'block', fontSize: 18 }}>
              Add a pet
            </span>
            <span className="small muted">Dog, cat or corn snake</span>
          </span>
        </button>
      </div>
      {adding && <PetFormModal onClose={() => setAdding(false)} onSaved={(p) => choose(p.id)} />}
    </>
  );
}
