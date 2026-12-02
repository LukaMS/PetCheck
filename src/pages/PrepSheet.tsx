import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Check, Plus, Printer, Send } from 'lucide-react';
import { useStore } from '../state/store';
import { SPECIES, fill } from '../data/species';
import { findRegion, questionsFor, LEVEL_COPY } from '../lib/triage';
import { ageLabel, toLocalInput, uid, whenLabel } from '../lib/format';
import { Stepper } from '../components/Stepper';
import { Disclaimer, useToast } from '../components/ui';
import { SendToVetModal } from '../components/dialogs';

const ANSWER_TEXT = { yes: 'Yes', no: 'No', unsure: 'Not sure' } as const;

export function PrepSheet() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const toast = useToast();
  const nav = useNavigate();
  const [sending, setSending] = useState(false);
  const [evText, setEvText] = useState('');
  const [evWhen, setEvWhen] = useState(toLocalInput(new Date()));
  const check = state.checks.find((c) => c.id === id);
  const pet = state.pets.find((p) => p.id === check?.petId);
  if (!check || !pet) return <Navigate to="/" replace />;
  const species = SPECIES[pet.species];
  const region = findRegion(species, check.regionId)!;
  const qs = questionsFor(species, region);
  const inFlow = state.draft.checkId === check.id;
  const bring = [...species.bring, ...region.bring].map((t) => fill(t, pet.name));
  const weekAgo = Date.now() - 7 * 864e5;
  const events = state.log
    .filter((l) => l.petId === pet.id && new Date(l.at).getTime() >= weekAgo)
    .sort((a, b) => a.at.localeCompare(b.at));
  const owner = state.owner;

  const setOwner = (patch: Partial<typeof owner>) => dispatch({ type: 'setOwner', owner: { ...owner, ...patch } });
  const setDetail = (qid: string, v: string) => dispatch({ type: 'updateCheck', id: check.id, patch: { details: { ...check.details, [qid]: v } } });
  const toggleBring = (b: string) => dispatch({ type: 'updateCheck', id: check.id, patch: { bring: { ...check.bring, [b]: !check.bring[b] } } });
  const addEvent = () => {
    if (!evText.trim()) return;
    dispatch({ type: 'addLog', entry: { id: uid(), petId: pet.id, kind: 'symptom', text: evText.trim(), at: new Date(evWhen).toISOString() } });
    setEvText('');
    toast('Added to the timeline');
  };
  const done = () => {
    dispatch({ type: 'startCheck' });
    toast(`Check saved to ${pet.name}’s log book`);
    nav('/');
  };

  return (
    <>
      {inFlow && <Stepper current={5} />}
      <div className="row between gap-16 wrap no-print" style={{ alignItems: 'flex-end', marginBottom: 20 }}>
        <div className="page-head" style={{ marginBottom: 0 }}>
          <Link to={`/check/result/${check.id}`} className="back-link">
            ← Back to result
          </Link>
          <h1>Summary for the vet</h1>
          <p>Show or send this to the clinic. It takes under a minute to read.</p>
        </div>
        <div className="row gap-8 wrap">
          <button className="btn btn-secondary" onClick={() => window.print()}>
            <Printer size={18} aria-hidden="true" /> Print or save as PDF
          </button>
          <button className="btn btn-secondary" onClick={() => setSending(true)}>
            <Send size={18} aria-hidden="true" /> Send to vet
          </button>
          {inFlow && (
            <button className="btn btn-primary" onClick={done}>
              <Check size={18} aria-hidden="true" /> Done
            </button>
          )}
        </div>
      </div>

      {check.sentTo && (
        <div className="notice info no-print" style={{ marginBottom: 16 }}>
          <Send size={18} aria-hidden="true" /> Sent to {check.sentTo.clinic} at {check.sentTo.email} ({whenLabel(check.sentTo.at)}).
        </div>
      )}

      <article className="card sheet" aria-label="Vet summary">
        <div className="sheet-meta">
          <div className="stack gap-4">
            <span className="section-title">Pet</span>
            <span className="bold">
              {pet.name} · {species.name}
            </span>
            <span className="small muted">{pet.breed ?? 'Breed not given'}</span>
          </div>
          <div className="stack gap-4">
            <span className="section-title">Age & sex</span>
            <span className="bold">{ageLabel(pet.ageYears)}</span>
            <span className="small muted">
              {pet.sex === 'unknown' || !pet.sex ? 'Sex not known' : pet.sex === 'female' ? 'Female' : 'Male'}
              {pet.weightKg ? ` · ${pet.weightKg} kg` : ''}
            </span>
          </div>
          <div className="stack gap-4">
            <label className="section-title" htmlFor="own-name">
              Owner
            </label>
            <input id="own-name" className="input" style={{ padding: '6px 10px' }} placeholder="Your name" value={owner.name} onChange={(e) => setOwner({ name: e.target.value })} />
            <input aria-label="Owner phone" className="input" style={{ padding: '6px 10px' }} placeholder="Phone" type="tel" value={owner.phone} onChange={(e) => setOwner({ phone: e.target.value })} />
          </div>
          <div className="stack gap-4">
            <span className="section-title">Check done</span>
            <span className="bold">{whenLabel(check.createdAt)}</span>
            <span className="small muted">With PetCheck</span>
          </div>
        </div>
        <div className={`sheet-strip ${check.level}`}>
          <span>
            Urgency check: {LEVEL_COPY[check.level].title.toUpperCase()} · Area: {region.label}
          </span>
          <span style={{ fontSize: 14, fontWeight: 500 }}>Based on the owner’s answers. Not a diagnosis.</span>
        </div>
        <div className="sheet-body">
          <div className="stack gap-24">
            <section className="stack gap-8">
              <h3>Owner’s answers</h3>
              <div style={{ border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
                <table className="qa-table">
                  <thead>
                    <tr>
                      <th style={{ width: '46%' }}>Question</th>
                      <th>Answer</th>
                      <th style={{ width: '34%' }}>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {qs.map((q) => {
                      const a = check.answers[q.id];
                      const flagged = a === q.concern && q.level !== 'info';
                      return (
                        <tr key={q.id}>
                          <td>{fill(q.text, pet.name)}</td>
                          <td>
                            <span className={`tag ${a === 'unsure' ? 'tag-grey' : flagged ? (q.level === 'red' ? 'tag-red' : 'tag-amber') : 'tag-green'}`}>{a ? ANSWER_TEXT[a] : '–'}</span>
                          </td>
                          <td>
                            <input
                              className="input"
                              style={{ padding: '5px 8px', fontSize: 14 }}
                              aria-label={`Details for: ${fill(q.text, pet.name)}`}
                              placeholder="Add details"
                              value={check.details[q.id] ?? ''}
                              onChange={(e) => setDetail(q.id, e.target.value)}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="stack gap-12">
              <h3>What happened (last 7 days)</h3>
              {events.length === 0 ? (
                <p className="small muted">Nothing logged yet. Add what you noticed below.</p>
              ) : (
                <ol className="timeline">
                  {events.map((e) => (
                    <li key={e.id}>
                      <strong>{whenLabel(e.at)}</strong> · {e.text}
                    </li>
                  ))}
                </ol>
              )}
              <div className="stack gap-8 no-print">
                <label className="label" htmlFor="ev-text">
                  Add something you noticed
                </label>
                <input id="ev-text" className="input" placeholder={`For example, ${pet.name} vomited again`} value={evText} onChange={(e) => setEvText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addEvent()} />
                <div className="inline-edit">
                  <input aria-label="When" className="input" type="datetime-local" value={evWhen} onChange={(e) => setEvWhen(e.target.value)} />
                  <button className="btn btn-secondary" onClick={addEvent} disabled={!evText.trim()}>
                    <Plus size={17} aria-hidden="true" /> Add
                  </button>
                </div>
              </div>
            </section>
          </div>

          <div className="stack gap-24">
            <section className="stack gap-8">
              <h3>Bring with you</h3>
              <div className="stack">
                {bring.map((b) => (
                  <label key={b} className={`checkline${check.bring[b] ? ' checked' : ''}`}>
                    <input type="checkbox" checked={!!check.bring[b]} onChange={() => toggleBring(b)} />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
            </section>
            <section className="stack gap-8">
              <label className="label" htmlFor="notes" style={{ fontSize: 17, fontWeight: 700 }}>
                Notes for the vet
              </label>
              <textarea
                id="notes"
                className="textarea"
                style={{ minHeight: 140 }}
                placeholder="Anything else the vet should know: other symptoms, medicines, recent changes at home…"
                value={check.notes}
                onChange={(e) => dispatch({ type: 'updateCheck', id: check.id, patch: { notes: e.target.value } })}
              />
              <span className="tiny muted no-print">Saved automatically.</span>
            </section>
          </div>
        </div>
      </article>
      <div style={{ marginTop: 12 }}>
        <Disclaimer />
      </div>
      {sending && <SendToVetModal pet={pet} checkId={check.id} onClose={() => setSending(false)} />}
    </>
  );
}
