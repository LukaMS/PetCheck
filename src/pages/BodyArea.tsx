import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, Info, Siren } from 'lucide-react';
import { useStore, usePet } from '../state/store';
import { SPECIES } from '../data/species';
import { ageLabel } from '../lib/format';
import { Stepper } from '../components/Stepper';
import { BodyMap } from '../components/BodyMap';

export function BodyArea() {
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const pet = usePet(state.draft.petId);
  if (!pet) return <Navigate to="/check/pet" replace />;
  const species = SPECIES[pet.species];
  const selectedId = state.draft.regionId;
  const region = species.regions.find((r) => r.id === selectedId);

  const select = (id: string) => {
    if (id === selectedId) return;
    dispatch({ type: 'setDraft', patch: { regionId: id, answers: {}, details: {}, index: 0, checkId: undefined } });
  };

  return (
    <>
      <Stepper current={2} />
      <div className="page-head">
        <Link to="/check/pet" className="back-link">
          ← Change pet
        </Link>
        <h1>Where is the problem on {pet.name}?</h1>
        <p>
          {species.name} · {ageLabel(pet.ageYears)}. Tap the body map, or pick an area from the list.
        </p>
      </div>
      <div className="split">
        <section className="card map-card" aria-label="Body map">
          <BodyMap species={species} selected={selectedId} onSelect={select} />
          <div className="stack gap-8" style={{ width: '100%', alignItems: 'center', marginTop: 6 }}>
            <span className="small bold" style={{ color: 'var(--ink-2)' }} id="area-list">
              Can’t find the spot? Pick from the list:
            </span>
            <div className="chip-list" role="group" aria-labelledby="area-list">
              {species.regions.map((r) => (
                <button key={r.id} type="button" className="chip" aria-pressed={selectedId === r.id} onClick={() => select(r.id)}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <aside className="stack gap-16">
          <div className="card card-pad stack gap-16">
            <div className="side-step">
              <span className="n">1</span>
              <p>Tap the spot of concern on the map.</p>
            </div>
            <div className="side-step">
              <span className="n">2</span>
              <p>Drag the model, or use “Show other side”, if the spot is hidden.</p>
            </div>
            <div className="selected-box" aria-live="polite">
              <div className="section-title">Selected area</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{region ? region.label : 'None yet'}</div>
              {region && (
                <div className="small muted">
                  {region.questions.length + 1} quick questions about {pet.name}’s {region.label.toLowerCase()}
                </div>
              )}
            </div>
            <button className="btn btn-primary btn-lg btn-block" disabled={!region} onClick={() => nav('/check/questions')}>
              {region ? (
                <>
                  Continue to questions <ArrowRight size={19} aria-hidden="true" />
                </>
              ) : (
                'Select an area to continue'
              )}
            </button>
          </div>
          {species.vetNote && (
            <div className="notice info">
              <Info size={18} aria-hidden="true" style={{ flexShrink: 0 }} />
              {species.vetNote}
            </div>
          )}
          <div className="emergency-card" role="region" aria-label="Emergency">
            <h3>
              <Siren size={20} aria-hidden="true" /> Is this an emergency?
            </h3>
            <p className="small">If {pet.name} is not breathing, has collapsed, is bleeding heavily or is having a seizure, don’t answer questions. Go now.</p>
            <Link to="/emergency" className="btn btn-danger btn-block">
              Get help now
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
