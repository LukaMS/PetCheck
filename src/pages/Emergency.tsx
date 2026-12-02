import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Siren } from 'lucide-react';
import { useStore } from '../state/store';
import { CLINICS, clinicsFor } from '../data/clinics';
import type { SpeciesId } from '../data/types';
import { ClinicCard } from '../components/bits';
import { SpeciesIcon } from '../components/ui';

export function Emergency() {
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const draftPet = state.pets.find((p) => p.id === state.draft.petId);
  const [species, setSpecies] = useState<SpeciesId | 'all'>(draftPet?.species ?? 'all');
  const clinics = species === 'all' ? [...CLINICS].sort((a, b) => Number(b.open24h) - Number(a.open24h) || a.distanceKm - b.distanceKm) : clinicsFor(species, true);
  const kinds = Array.from(new Set(state.pets.map((p) => p.species)));

  return (
    <div className="stack gap-24" style={{ maxWidth: 1040, margin: '0 auto' }}>
      <section className="emergency-card" style={{ padding: 28 }}>
        <h1 className="row gap-12" style={{ color: 'var(--red-dark)' }}>
          <Siren size={32} aria-hidden="true" /> Emergency help
        </h1>
        <p style={{ fontSize: 17 }}>
          If your pet is <strong>not breathing, has collapsed, is bleeding heavily, is having a seizure</strong> or you think they ate something poisonous, go to an emergency vet now. Call on the way so they can get ready.
        </p>
      </section>

      <div className="split-wide">
        <section className="stack gap-12" aria-labelledby="er-clinics">
          <div className="row between wrap gap-12">
            <h2 id="er-clinics">Vets that can help now</h2>
            {kinds.length > 1 && (
              <div className="row gap-8 wrap" role="group" aria-label="Show clinics for">
                <button className="chip" aria-pressed={species === 'all'} onClick={() => setSpecies('all')}>
                  All
                </button>
                {kinds.map((k) => (
                  <button key={k} className="chip" aria-pressed={species === k} onClick={() => setSpecies(k)}>
                    <SpeciesIcon species={k} size={16} /> {k === 'snake' ? 'Reptile' : k === 'dog' ? 'Dog' : 'Cat'}
                  </button>
                ))}
              </div>
            )}
          </div>
          {clinics.map((c, i) => (
            <ClinicCard key={c.id} clinic={c} highlight={i === 0 ? 'Closest open option' : undefined} />
          ))}
        </section>

        <aside className="stack gap-16">
          <section className="card card-pad stack gap-12">
            <h2>While you travel</h2>
            <ol className="stack gap-8 small" style={{ paddingLeft: 20, margin: 0 }}>
              <li>Call the clinic so they are ready when you arrive.</li>
              <li>Keep your pet calm, warm and as still as you can.</li>
              <li>Use a carrier, blanket or secure container to move them.</li>
              <li>Bring any packaging, plant or object they may have eaten.</li>
              <li>Do not give human medicines unless a vet tells you to.</li>
            </ol>
          </section>
          <section className="card card-pad stack gap-12">
            <h3>Not sure it’s an emergency?</h3>
            <p className="small muted">A quick check helps you decide. If anything gets worse, come back here.</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                dispatch({ type: 'startCheck', petId: state.draft.petId });
                nav(state.draft.petId ? '/check/area' : '/check/pet');
              }}
            >
              Start a quick check <ArrowRight size={18} aria-hidden="true" />
            </button>
            <Link to="/" className="small bold">
              Back to home
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
