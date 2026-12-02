import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { useStore, usePet } from '../state/store';
import { SPECIES, fill } from '../data/species';
import type { Answer, CheckRecord } from '../data/types';
import { evaluate, findRegion, questionsFor, LEVEL_COPY } from '../lib/triage';
import { uid } from '../lib/format';
import { Stepper } from '../components/Stepper';
import { BodyMap } from '../components/BodyMap';
import { Disclaimer } from '../components/ui';

export function Questions() {
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const d = state.draft;
  const pet = usePet(d.petId);
  const species = pet ? SPECIES[pet.species] : undefined;
  const region = species ? findRegion(species, d.regionId) : undefined;
  const qs = species && region ? questionsFor(species, region) : [];
  const i = Math.min(d.index, Math.max(qs.length - 1, 0));
  const q = qs[i];
  const [detail, setDetail] = useState('');
  useEffect(() => {
    setDetail(q ? d.details[q.id] ?? '' : '');
  }, [q?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!pet || !species) return <Navigate to="/check/pet" replace />;
  if (!region || !q) return <Navigate to="/check/area" replace />;

  const answer = d.answers[q.id];
  const isLast = i === qs.length - 1;
  const showDetail = !!q.detailPrompt && answer === q.concern;

  const finish = (answers: Record<string, Answer>, details: Record<string, string>) => {
    const ev = evaluate(pet, region.id, answers);
    const existing = d.checkId ? state.checks.find((c) => c.id === d.checkId) : undefined;
    const check: CheckRecord = {
      id: existing?.id ?? uid(),
      petId: pet.id,
      regionId: region.id,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      answers,
      details,
      level: ev.level,
      bring: existing?.bring ?? {},
      notes: existing?.notes ?? '',
      sentTo: existing?.sentTo,
    };
    dispatch({ type: 'saveCheck', check });
    if (!existing)
      dispatch({ type: 'addLog', entry: { id: uid(), petId: pet.id, at: check.createdAt, kind: 'check', text: `PetCheck, ${region.label.toLowerCase()}: ${LEVEL_COPY[ev.level].title.toLowerCase()}` } });
    dispatch({ type: 'setDraft', patch: { answers, details, checkId: check.id } });
    nav(`/check/result/${check.id}`);
  };

  const next = (answers = d.answers, details = d.details) => {
    if (isLast) finish(answers, details);
    else dispatch({ type: 'setDraft', patch: { answers, details, index: i + 1 } });
  };

  const choose = (a: Answer) => {
    const answers = { ...d.answers, [q.id]: a };
    const needsDetail = !!q.detailPrompt && a === q.concern;
    dispatch({ type: 'setDraft', patch: { answers } });
    if (!needsDetail) setTimeout(() => next(answers, d.details), 180);
  };

  const saveDetailAndNext = () => {
    const details = { ...d.details, [q.id]: detail.trim() };
    dispatch({ type: 'setDraft', patch: { details } });
    next(d.answers, details);
  };

  const opts: { a: Answer; label: string }[] = [
    { a: 'yes', label: 'Yes' },
    { a: 'no', label: 'No' },
    { a: 'unsure', label: 'Not sure' },
  ];

  return (
    <>
      <Stepper current={3} />
      <div className="page-head">
        <Link to="/check/area" className="back-link">
          ← Change body area
        </Link>
        <h1>A few questions about {pet.name}</h1>
        <p>
          Area: <strong style={{ color: 'var(--ink)' }}>{region.label}</strong>. Answer what you can. “Not sure” is fine.
        </p>
      </div>
      <div className="split">
        <section className="card q-card" aria-labelledby="q-text">
          <div className="row between">
            <span className="section-title">
              Question {i + 1} of {qs.length}
            </span>
            <span className="tiny muted">{region.label}</span>
          </div>
          <div className="progress" aria-hidden="true">
            {qs.map((x, k) => (
              <span key={x.id} className={k <= i ? 'on' : ''} />
            ))}
          </div>
          <p id="q-text" className="q-text" aria-live="polite">
            {fill(q.text, pet.name)}
          </p>
          {q.hint && (
            <p className="hint">
              <Info size={17} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} /> {q.hint}
            </p>
          )}
          <div className="answers" role="group" aria-labelledby="q-text">
            {opts.map((o) => (
              <button key={o.a} type="button" className={`answer-btn${o.a === 'unsure' ? ' unsure' : ''}`} aria-pressed={answer === o.a} onClick={() => choose(o.a)}>
                {o.label}
              </button>
            ))}
          </div>
          {showDetail && (
            <div className="field">
              <label htmlFor="detail">
                {fill(q.detailPrompt!, pet.name)} <span className="muted">(optional, goes on the vet summary)</span>
              </label>
              <textarea id="detail" className="textarea" style={{ minHeight: 70 }} value={detail} onChange={(e) => setDetail(e.target.value)} autoFocus />
            </div>
          )}
          <div className="row between gap-12 wrap">
            <button className="btn btn-ghost" disabled={i === 0} onClick={() => dispatch({ type: 'setDraft', patch: { index: i - 1 } })}>
              <ArrowLeft size={18} aria-hidden="true" /> Previous question
            </button>
            {answer && (
              <button className="btn btn-primary" onClick={showDetail ? saveDetailAndNext : () => next()}>
                {isLast ? 'See result' : 'Next question'} <ArrowRight size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
        <aside className="card card-pad stack gap-12" style={{ alignItems: 'center' }}>
          <BodyMap species={species} selected={region.id} mini />
          <div className="center">
            <div className="section-title">Checking</div>
            <div className="bold">
              {pet.name}’s {region.label.toLowerCase()}
            </div>
          </div>
          <Disclaimer />
        </aside>
      </div>
    </>
  );
}
