import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { BellRing, BookOpen, CircleCheck, ClipboardList, CircleQuestionMark, Eye, Info, MapPin, NotebookPen, Send, TriangleExclamationPoint, CalendarClock, ShieldExclamationPoint } from 'lucide-react';
import { useStore } from '../state/store';
import { SPECIES, fill } from '../data/species';
import { clinicsFor } from '../data/clinics';
import { evaluate, findRegion, LEVEL_COPY } from '../lib/triage';
import { whenLabel } from '../lib/format';
import { Stepper } from '../components/Stepper';
import { ClinicCard, TrafficLight } from '../components/bits';
import { Disclaimer } from '../components/ui';
import { LearnMoreModal, LogEntryModal, ReminderModal, SendToVetModal } from '../components/dialogs';

export function Result() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const [modal, setModal] = useState<'send' | 'remind' | 'learn' | 'log' | null>(null);
  const check = state.checks.find((c) => c.id === id);
  const pet = state.pets.find((p) => p.id === check?.petId);
  if (!check || !pet) return <Navigate to="/" replace />;
  const species = SPECIES[pet.species];
  const region = findRegion(species, check.regionId)!;
  const ev = evaluate(pet, region.id, check.answers);
  const level = check.level;
  const copy = LEVEL_COPY[level];
  const inFlow = state.draft.checkId === check.id;
  const bring = [...species.bring, ...region.bring].map((t) => fill(t, pet.name));
  const watch = [...region.watch, ...species.watch].map((t) => fill(t, pet.name));
  const clinics = clinicsFor(pet.species, level === 'red').slice(0, 2);
  const Icon = level === 'red' ? TriangleExclamationPoint : level === 'amber' ? CalendarClock : CircleCheck;

  const checkAnother = () => {
    dispatch({ type: 'startCheck', petId: pet.id });
    nav('/check/area');
  };

  return (
    <>
      {inFlow ? (
        <Stepper current={4} />
      ) : (
        <Link to={`/pets/${pet.id}`} className="back-link" style={{ marginBottom: 16 }}>
          ← {pet.name}’s profile
        </Link>
      )}
      <div className="split-wide">
        <div className="stack gap-12">
          <section className="card sheet" aria-labelledby="result-title">
            <div className="card-head">
              <div>
                <div className="bold">
                  Check for {pet.name} · {region.label}
                </div>
                <div className="tiny muted">{whenLabel(check.createdAt)}</div>
              </div>
              {inFlow && (
                <Link
                  to="/check/questions"
                  className="small bold"
                  onClick={() => dispatch({ type: 'setDraft', patch: { index: 0 } })}
                >
                  Change answers
                </Link>
              )}
            </div>
            <div className={`result-banner ${level}`}>
              <span className="ricon">
                <Icon size={30} aria-hidden="true" />
              </span>
              <div className="stack gap-4">
                <h1 id="result-title">{copy.title}</h1>
                <p style={{ fontSize: 16.5, fontWeight: 500 }}>{fill(copy.action, pet.name)}</p>
              </div>
            </div>
            <div className="card-pad grid-2">
              <div className="stack gap-16">
                <div className="stack gap-8">
                  <h3>{ev.reasons.length ? 'Why we suggest this' : 'No warning signs in your answers'}</h3>
                  <ul className="reason-list">
                    {ev.reasons.map((r) => (
                      <li key={r}>
                        <ShieldExclamationPoint size={18} color={level === 'red' ? 'var(--red)' : 'var(--amber-ink)'} aria-hidden="true" />
                        {r}
                      </li>
                    ))}
                    {ev.reasons.length === 0 &&
                      ev.calm.slice(0, 5).map((r) => (
                        <li key={r.text}>
                          <CircleCheck size={18} color="var(--green)" aria-hidden="true" />
                          <span>
                            {r.text} <span className="tag tag-green">{r.answer}</span>
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>
                {ev.unsure.length > 0 && (
                  <div className="stack gap-8">
                    <h3>You weren’t sure about</h3>
                    <ul className="reason-list">
                      {ev.unsure.map((r) => (
                        <li key={r}>
                          <CircleQuestionMark size={18} color="var(--muted)" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <p className="tiny muted">If you can’t check these, the vet can help over the phone.</p>
                  </div>
                )}
                {ev.goodToKnow.length > 0 && (
                  <div className="stack gap-8">
                    <h3>Good to know</h3>
                    <ul className="reason-list">
                      {ev.goodToKnow.map((r) => (
                        <li key={r}>
                          <Info size={18} color="var(--brand)" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div className="stack gap-16">
                {level !== 'green' ? (
                  <div className="stack gap-8">
                    <h3>What to bring to the vet</h3>
                    <ul className="reason-list">
                      {bring.map((b) => (
                        <li key={b}>
                          <ClipboardList size={18} color="var(--ink-2)" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="stack gap-8">
                    <h3>What to watch for</h3>
                    <ul className="reason-list">
                      {watch.map((b) => (
                        <li key={b}>
                          <Eye size={18} color="var(--ink-2)" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <p className="small muted">If anything here gets worse, run the check again.</p>
                  </div>
                )}
              </div>
            </div>
            <div className="card-pad stack gap-12" style={{ borderTop: '1px solid var(--line)' }}>
              {check.sentTo && (
                <div className="notice info">
                  <Send size={18} aria-hidden="true" /> Summary sent to {check.sentTo.clinic} ({whenLabel(check.sentTo.at)}).
                </div>
              )}
              <div className="row gap-12 wrap">
                {level !== 'green' ? (
                  <>
                    <Link to={`/check/prep/${check.id}`} className="btn btn-primary btn-lg">
                      <ClipboardList size={19} aria-hidden="true" /> View summary for the vet
                    </Link>
                    <button className="btn btn-secondary btn-lg" onClick={() => setModal('send')}>
                      <Send size={18} aria-hidden="true" /> Send summary to vet
                    </button>
                    <button className="btn btn-secondary btn-lg" onClick={() => document.getElementById('clinics-h')?.scrollIntoView({ behavior: 'smooth' })}>
                      <MapPin size={18} aria-hidden="true" /> {level === 'red' ? 'Nearest open vets' : 'Find a vet'}
                    </button>
                    {level === 'amber' && (
                      <button className="btn btn-secondary btn-lg" onClick={() => setModal('remind')}>
                        <BellRing size={18} aria-hidden="true" /> Remind me to check again
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <button className="btn btn-primary btn-lg" onClick={() => setModal('log')}>
                      <NotebookPen size={18} aria-hidden="true" /> Add a note to {pet.name}’s log book
                    </button>
                    <button className="btn btn-secondary btn-lg" onClick={() => setModal('remind')}>
                      <BellRing size={18} aria-hidden="true" /> Remind me to check again
                    </button>
                    <button className="btn btn-secondary btn-lg" onClick={() => setModal('learn')}>
                      <BookOpen size={18} aria-hidden="true" /> What’s normal for a {species.name.toLowerCase()}?
                    </button>
                  </>
                )}
              </div>
              {level === 'green' && (
                <div className="row gap-16 wrap small">
                  <Link to={`/check/prep/${check.id}`} className="bold">
                    View the summary anyway
                  </Link>
                  <button className="back-link small" style={{ color: 'var(--brand)', fontWeight: 700 }} onClick={checkAnother}>
                    Check another body area
                  </button>
                </div>
              )}
            </div>
          </section>
          <Disclaimer />
        </div>

        <aside className="stack gap-16">
          <TrafficLight level={level} />
          {level !== 'green' && (
            <section className="stack gap-12" aria-labelledby="clinics-h">
              <h2 id="clinics-h" className="row gap-8">
                <MapPin size={20} aria-hidden="true" /> {level === 'red' ? 'Nearest open vets' : 'Book with a vet'}
              </h2>
              {species.vetNote && <div className="notice info small">{species.vetNote}</div>}
              {clinics.map((c, k) => (
                <ClinicCard key={c.id} clinic={c} species={pet.species} highlight={k === 0 ? (level === 'red' ? 'Best option now' : 'Recommended') : undefined} />
              ))}
            </section>
          )}
          {level === 'green' && (
            <div className="card card-pad stack gap-12">
              <h3>All done for now</h3>
              <p className="small muted">This check is saved in {pet.name}’s log book.</p>
              <Link to="/" className="btn btn-secondary btn-block" onClick={() => inFlow && dispatch({ type: 'startCheck' })}>
                Back to home
              </Link>
            </div>
          )}
        </aside>
      </div>
      {modal === 'send' && <SendToVetModal pet={pet} checkId={check.id} onClose={() => setModal(null)} />}
      {modal === 'remind' && <ReminderModal pet={pet} onClose={() => setModal(null)} />}
      {modal === 'learn' && <LearnMoreModal pet={pet} onClose={() => setModal(null)} />}
      {modal === 'log' && <LogEntryModal pet={pet} onClose={() => setModal(null)} />}
    </>
  );
}
