import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BellRing, ClipboardList, Droplets, Pencil, Plus, Stethoscope, StickyNote, Thermometer, Trash, Utensils, Activity, X } from 'lucide-react';
import { useStore } from '../state/store';
import { SPECIES } from '../data/species';
import type { LogKind } from '../data/types';
import { ageLabel, dueLabel, whenLabel } from '../lib/format';
import { LevelTag, Modal, PetAvatar, useToast } from '../components/ui';
import { LOG_KINDS, LogEntryModal, PetFormModal, ReminderModal } from '../components/dialogs';

export function Pets() {
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const [adding, setAdding] = useState(false);
  return (
    <>
      <div className="row between wrap gap-12" style={{ marginBottom: 24 }}>
        <div className="page-head" style={{ marginBottom: 0 }}>
          <h1>My pets</h1>
          <p>Profiles, log books and past checks.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setAdding(true)}>
          <Plus size={18} aria-hidden="true" /> Add a pet
        </button>
      </div>
      {state.pets.length === 0 && <div className="empty">No pets yet. Add one to get started.</div>}
      <div className="grid-3 pets-grid">
        {state.pets.map((p) => {
          const checks = state.checks.filter((c) => c.petId === p.id).length;
          return (
            <div key={p.id} className="card card-pad stack gap-16">
              <div className="row gap-16">
                <PetAvatar species={p.species} large />
                <div>
                  <h2>{p.name}</h2>
                  <div className="small muted">
                    {SPECIES[p.species].name} · {ageLabel(p.ageYears)}
                  </div>
                </div>
              </div>
              <div className="small muted">
                {checks} check{checks === 1 ? '' : 's'} · {state.log.filter((l) => l.petId === p.id).length} log entries
              </div>
              <div className="row gap-8 wrap">
                <button
                  className="btn btn-primary btn-sm grow"
                  onClick={() => {
                    dispatch({ type: 'startCheck', petId: p.id });
                    nav('/check/area');
                  }}
                >
                  Start a check
                </button>
                <Link to={`/pets/${p.id}`} className="btn btn-secondary btn-sm grow">
                  Profile & log book
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      {adding && <PetFormModal onClose={() => setAdding(false)} />}
    </>
  );
}

const KIND_ICON: Record<LogKind, React.ReactNode> = {
  symptom: <Activity size={18} />,
  meal: <Utensils size={18} />,
  shed: <Droplets size={18} />,
  enclosure: <Thermometer size={18} />,
  note: <StickyNote size={18} />,
  check: <ClipboardList size={18} />,
  vet: <Stethoscope size={18} />,
};

export function PetDetail() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const toast = useToast();
  const [modal, setModal] = useState<'edit' | 'log' | 'remove' | 'remind' | null>(null);
  const pet = state.pets.find((p) => p.id === id);
  if (!pet) return <Navigate to="/pets" replace />;
  const sp = SPECIES[pet.species];
  const log = state.log.filter((l) => l.petId === pet.id).sort((a, b) => b.at.localeCompare(a.at));
  const checks = state.checks.filter((c) => c.petId === pet.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const reminders = state.reminders.filter((r) => r.petId === pet.id);

  return (
    <>
      <Link to="/pets" className="back-link" style={{ marginBottom: 16 }}>
        ← My pets
      </Link>
      <section className="card card-pad row gap-24 wrap" style={{ marginBottom: 24 }}>
        <PetAvatar species={pet.species} large />
        <div className="grow">
          <h1>{pet.name}</h1>
          <p className="muted">
            {sp.name}
            {pet.breed ? ` · ${pet.breed}` : ''} · {ageLabel(pet.ageYears)}
            {pet.sex && pet.sex !== 'unknown' ? ` · ${pet.sex === 'female' ? 'Female' : 'Male'}` : ''}
          </p>
        </div>
        <div className="row gap-8 wrap">
          <button
            className="btn btn-primary"
            onClick={() => {
              dispatch({ type: 'startCheck', petId: pet.id });
              nav('/check/area');
            }}
          >
            Start a health check <ArrowRight size={18} aria-hidden="true" />
          </button>
          <button className="btn btn-secondary" onClick={() => setModal('edit')}>
            <Pencil size={17} aria-hidden="true" /> Edit
          </button>
          <button className="btn btn-danger-outline" onClick={() => setModal('remove')}>
            <Trash size={17} aria-hidden="true" /> Remove
          </button>
        </div>
      </section>

      <div className="split-wide">
        <section className="card card-pad stack gap-12" aria-labelledby="log-h">
          <div className="row between">
            <h2 id="log-h">Log book</h2>
            <button className="btn btn-secondary btn-sm" onClick={() => setModal('log')}>
              <Plus size={16} aria-hidden="true" /> Add entry
            </button>
          </div>
          <p className="small muted">Write things down as they happen, so you don’t have to remember dates at the vet.</p>
          {log.length === 0 && <div className="empty">No entries yet.</div>}
          <div>
            {log.map((l) => (
              <div key={l.id} className="log-item">
                <span className="log-icon" aria-hidden="true">
                  {KIND_ICON[l.kind]}
                </span>
                <div className="grow">
                  <div className="tiny muted bold">
                    {LOG_KINDS[l.kind]} · {whenLabel(l.at)}
                  </div>
                  <div>{l.text}</div>
                </div>
                <button className="btn btn-ghost btn-icon" aria-label="Delete entry" onClick={() => dispatch({ type: 'deleteLog', id: l.id })}>
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <aside className="stack gap-16">
          <section className="card card-pad stack gap-12" aria-labelledby="checks-h">
            <h2 id="checks-h">Past checks</h2>
            {checks.length === 0 && <p className="small muted">No checks yet.</p>}
            {checks.map((c) => (
              <div key={c.id} className="stack gap-8" style={{ paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                <div className="row between gap-8">
                  <div>
                    <div className="bold small">{sp.regions.find((r) => r.id === c.regionId)?.label}</div>
                    <div className="tiny muted">{whenLabel(c.createdAt)}</div>
                  </div>
                  <LevelTag level={c.level} />
                </div>
                <div className="row gap-12 small">
                  <Link to={`/check/result/${c.id}`} className="bold">
                    Result
                  </Link>
                  <Link to={`/check/prep/${c.id}`} className="bold">
                    Vet summary
                  </Link>
                </div>
              </div>
            ))}
          </section>
          <section className="card card-pad stack gap-12">
            <div className="row between">
              <h2 className="row gap-8">
                <BellRing size={19} aria-hidden="true" /> Reminders
              </h2>
              <button className="btn btn-secondary btn-sm" onClick={() => setModal('remind')}>
                <Plus size={16} aria-hidden="true" /> Add
              </button>
            </div>
            {reminders.length === 0 && <p className="small muted">No reminders.</p>}
            {reminders.map((r) => (
              <div key={r.id} className="row gap-8 between">
                <div>
                  <div className="small bold">{r.text}</div>
                  <div className="tiny muted">{dueLabel(r.dueAt)}</div>
                </div>
                <button className="btn btn-ghost btn-icon" aria-label="Dismiss reminder" onClick={() => dispatch({ type: 'removeReminder', id: r.id })}>
                  <X size={17} />
                </button>
              </div>
            ))}
          </section>
        </aside>
      </div>

      {modal === 'edit' && <PetFormModal pet={pet} onClose={() => setModal(null)} />}
      {modal === 'log' && <LogEntryModal pet={pet} onClose={() => setModal(null)} />}
      {modal === 'remind' && <ReminderModal pet={pet} onClose={() => setModal(null)} />}
      {modal === 'remove' && (
        <Modal
          title={`Remove ${pet.name}?`}
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setModal(null)}>
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  dispatch({ type: 'deletePet', id: pet.id });
                  toast(`${pet.name} removed`);
                  nav('/pets');
                }}
              >
                Remove {pet.name}
              </button>
            </>
          }
        >
          <p>This deletes {pet.name}’s profile, log book, checks and reminders. You can’t undo this.</p>
        </Modal>
      )}
    </>
  );
}
