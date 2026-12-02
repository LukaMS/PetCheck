import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BellRing, ClipboardList, Hand, ListChecks, PawPrint, Plus, Siren, Stethoscope, X } from 'lucide-react';
import { useStore } from '../state/store';
import { SPECIES } from '../data/species';
import { ageLabel, dueLabel, whenLabel } from '../lib/format';
import { LevelTag, PetAvatar, Disclaimer } from '../components/ui';
import { PetFormModal } from '../components/dialogs';

export function Home() {
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const [adding, setAdding] = useState(false);
  const pets = state.pets;
  const reminders = [...state.reminders].sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  const recent = [...state.checks].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
  const petName = (id: string) => pets.find((p) => p.id === id)?.name ?? 'Pet';

  const start = () => {
    dispatch({ type: 'startCheck' });
    nav('/check/pet');
  };
  const startFor = (petId: string) => {
    dispatch({ type: 'startCheck', petId });
    nav('/check/area');
  };

  return (
    <div className="stack gap-24">
      <section className="hero">
        <div className="stack gap-16">
          <h1>Is something wrong with your pet?</h1>
          <p>Point to the problem, answer a few quick questions, and get one clear next step: go to a vet now, book a visit, or keep watching at home.</p>
          <div className="row gap-12 wrap">
            <button className="btn btn-primary btn-lg" onClick={start}>
              Start a health check <ArrowRight size={20} aria-hidden="true" />
            </button>
            <span className="small" style={{ opacity: 0.9 }}>Takes about 1 minute</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Stethoscope size={96} strokeWidth={1.5} />
        </div>
      </section>

      <section className="emergency-strip" aria-label="Emergency">
        <span className="icon">
          <Siren size={22} aria-hidden="true" />
        </span>
        <div className="grow">
          <h3 style={{ color: 'var(--red-dark)' }}>Emergency?</h3>
          <p className="small">Not breathing, collapsed, bleeding heavily or having a seizure? Skip the questions.</p>
        </div>
        <Link to="/emergency" className="btn btn-danger">
          Get help now
        </Link>
      </section>

      <div className="split-wide">
        <section className="card card-pad stack gap-16" aria-labelledby="pets-h">
          <div className="row between">
            <h2 id="pets-h">Your pets</h2>
            <Link to="/pets" className="small bold">
              Manage pets
            </Link>
          </div>
          {pets.length === 0 && <div className="empty">No pets yet. Add one to start a check.</div>}
          <div className="stack gap-12">
            {pets.map((p) => (
              <div key={p.id} className="row gap-16" style={{ padding: '12px 0', borderTop: '1px solid var(--line)' }}>
                <PetAvatar species={p.species} />
                <Link to={`/pets/${p.id}`} className="grow" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="bold">{p.name}</div>
                  <div className="small muted">
                    {SPECIES[p.species].name} · {ageLabel(p.ageYears)}
                  </div>
                </Link>
                <button className="btn btn-secondary btn-sm" onClick={() => startFor(p.id)}>
                  Check {p.name}
                </button>
              </div>
            ))}
          </div>
          <button className="pet-option add-option" onClick={() => setAdding(true)}>
            <Plus size={20} aria-hidden="true" /> <span className="bold">Add a pet</span>
          </button>
        </section>

        <aside className="stack gap-16">
          <section className="card card-pad stack gap-12" aria-labelledby="rem-h">
            <h2 id="rem-h" className="row gap-8">
              <BellRing size={20} aria-hidden="true" /> Reminders
            </h2>
            {reminders.length === 0 && <p className="small muted">No reminders. You can set one after a check.</p>}
            {reminders.map((r) => (
              <div key={r.id} className="row gap-12" style={{ alignItems: 'flex-start' }}>
                <div className="grow">
                  <div className="bold small">{r.text}</div>
                  <div className="tiny muted">{dueLabel(r.dueAt)}</div>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={() => startFor(r.petId)}>
                  Check now
                </button>
                <button className="btn btn-ghost btn-icon" aria-label="Dismiss reminder" onClick={() => dispatch({ type: 'removeReminder', id: r.id })}>
                  <X size={18} />
                </button>
              </div>
            ))}
          </section>
          <section className="card card-pad stack gap-12" aria-labelledby="recent-h">
            <h2 id="recent-h" className="row gap-8">
              <ClipboardList size={20} aria-hidden="true" /> Recent checks
            </h2>
            {recent.length === 0 && <p className="small muted">Your checks will show here.</p>}
            {recent.map((c) => (
              <Link key={c.id} to={`/check/result/${c.id}`} className="row gap-12 between" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div>
                  <div className="bold small">
                    {petName(c.petId)} · {SPECIES[pets.find((p) => p.id === c.petId)?.species ?? 'dog'].regions.find((r) => r.id === c.regionId)?.label}
                  </div>
                  <div className="tiny muted">{whenLabel(c.createdAt)}</div>
                </div>
                <LevelTag level={c.level} />
              </Link>
            ))}
          </section>
        </aside>
      </div>

      <section className="stack gap-16" aria-labelledby="how-h">
        <h2 id="how-h">How it works</h2>
        <div className="grid-3 how">
          {[
            { icon: <Hand size={22} />, t: 'Point to the problem', d: 'Tap the spot on a body map of your pet.' },
            { icon: <ListChecks size={22} />, t: 'Answer a few questions', d: 'Yes, no or not sure. Written for your type of pet.' },
            { icon: <PawPrint size={22} />, t: 'Get a clear next step', d: 'Go now, book soon or keep watching, plus a summary for your vet.' },
          ].map((s, i) => (
            <div key={s.t} className="card card-pad stack gap-8">
              <span className="side-step">
                <span className="n">{i + 1}</span>
                <span style={{ color: 'var(--brand)' }}>{s.icon}</span>
              </span>
              <h3>{s.t}</h3>
              <p className="small muted">{s.d}</p>
            </div>
          ))}
        </div>
        <Disclaimer />
      </section>

      {adding && <PetFormModal onClose={() => setAdding(false)} />}
    </div>
  );
}
