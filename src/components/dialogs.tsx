import { useState } from 'react';
import { BookOpen, Send } from 'lucide-react';
import type { LogKind, Pet, SpeciesId } from '../data/types';
import { SPECIES, SPECIES_LIST, fill } from '../data/species';
import { clinicsFor } from '../data/clinics';
import { uid, toLocalInput } from '../lib/format';
import { useStore } from '../state/store';
import { Modal, SpeciesIcon, useToast } from './ui';

/* ---------- Add / edit pet ---------- */
export function PetFormModal({ pet, onClose, onSaved }: { pet?: Pet; onClose: () => void; onSaved?: (p: Pet) => void }) {
  const { dispatch } = useStore();
  const toast = useToast();
  const [name, setName] = useState(pet?.name ?? '');
  const [species, setSpecies] = useState<SpeciesId | null>(pet?.species ?? null);
  const [age, setAge] = useState(pet?.ageYears != null ? String(pet.ageYears) : '');
  const [breed, setBreed] = useState(pet?.breed ?? '');
  const [sex, setSex] = useState<Pet['sex']>(pet?.sex ?? 'unknown');
  const [tried, setTried] = useState(false);
  const nameErr = !name.trim() ? 'Enter a name.' : '';
  const speciesErr = !species ? 'Choose an animal.' : '';

  const save = () => {
    setTried(true);
    if (nameErr || speciesErr) return;
    const p: Pet = {
      id: pet?.id ?? uid(),
      name: name.trim(),
      species: species!,
      ageYears: age === '' ? null : Math.max(0, Number(age)),
      breed: breed.trim() || undefined,
      sex,
      weightKg: pet?.weightKg ?? null,
    };
    dispatch({ type: pet ? 'updatePet' : 'addPet', pet: p });
    toast(pet ? `${p.name} updated` : `${p.name} added`);
    onSaved?.(p);
    onClose();
  };

  return (
    <Modal
      title={pet ? `Edit ${pet.name}` : 'Add a pet'}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={save}>
            {pet ? 'Save changes' : 'Add pet'}
          </button>
        </>
      }
    >
      <div className="field">
        <span className="label" id="sp-label">
          Animal
        </span>
        <div className="grid-3" role="group" aria-labelledby="sp-label">
          {SPECIES_LIST.map((s) => (
            <button key={s.id} type="button" className="species-tile" aria-pressed={species === s.id} onClick={() => setSpecies(s.id)}>
              <SpeciesIcon species={s.id} size={30} />
              {s.name}
            </button>
          ))}
        </div>
        {tried && speciesErr && <span className="field-error">{speciesErr}</span>}
        <span className="tiny muted">PetCheck supports dogs, cats and corn snakes for now.</span>
      </div>
      <div className="field">
        <label htmlFor="pet-name">Name</label>
        <input id="pet-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="For example, Max" />
        {tried && nameErr && <span className="field-error">{nameErr}</span>}
      </div>
      <div className="grid-2" style={{ gap: 14 }}>
        <div className="field">
          <label htmlFor="pet-age">Age in years (optional)</label>
          <input id="pet-age" className="input" type="number" min={0} max={40} value={age} onChange={(e) => setAge(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="pet-sex">Sex</label>
          <select id="pet-sex" className="select" value={sex} onChange={(e) => setSex(e.target.value as Pet['sex'])}>
            <option value="unknown">Not sure</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="pet-breed">Breed or morph (optional)</label>
        <input id="pet-breed" className="input" value={breed} onChange={(e) => setBreed(e.target.value)} placeholder={species ? SPECIES[species].examples : ''} />
      </div>
    </Modal>
  );
}

/* ---------- Send summary to a clinic ---------- */
export function SendToVetModal({ pet, checkId, onClose }: { pet: Pet; checkId: string; onClose: () => void }) {
  const { state, dispatch } = useStore();
  const toast = useToast();
  const clinics = clinicsFor(pet.species);
  const [clinicId, setClinicId] = useState(clinics[0]?.id);
  const clinic = clinics.find((c) => c.id === clinicId)!;
  const [email, setEmail] = useState(clinic?.email ?? '');
  const [ownerName, setOwnerName] = useState(state.owner.name);
  const [phone, setPhone] = useState(state.owner.phone);
  const [tried, setTried] = useState(false);
  const emailOk = /^\S+@\S+\.\S+$/.test(email);
  const send = () => {
    setTried(true);
    if (!emailOk || !ownerName.trim()) return;
    dispatch({ type: 'setOwner', owner: { ...state.owner, name: ownerName.trim(), phone } });
    dispatch({ type: 'updateCheck', id: checkId, patch: { sentTo: { clinic: clinic.name, email, at: new Date().toISOString() } } });
    toast(`Summary sent to ${clinic.name}`);
    onClose();
  };
  return (
    <Modal
      title="Send summary to a vet"
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={send}>
            <Send size={17} aria-hidden="true" /> Send summary
          </button>
        </>
      }
    >
      <p className="muted small">The clinic gets {pet.name}’s one-page summary, so the front desk knows what is happening before you arrive.</p>
      <div className="field">
        <label htmlFor="clinic">Clinic</label>
        <select
          id="clinic"
          className="select"
          value={clinicId}
          onChange={(e) => {
            setClinicId(e.target.value);
            setEmail(clinics.find((c) => c.id === e.target.value)?.email ?? '');
          }}
        >
          {clinics.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} · {c.distanceKm} km
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="clinic-email">Clinic email</label>
        <input id="clinic-email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {tried && !emailOk && <span className="field-error">Enter a valid email address.</span>}
      </div>
      <div className="grid-2" style={{ gap: 14 }}>
        <div className="field">
          <label htmlFor="owner-name">Your name</label>
          <input id="owner-name" className="input" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
          {tried && !ownerName.trim() && <span className="field-error">Enter your name.</span>}
        </div>
        <div className="field">
          <label htmlFor="owner-phone">Phone (optional)</label>
          <input id="owner-phone" className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
      </div>
    </Modal>
  );
}

/* ---------- Reminder ---------- */
export function ReminderModal({ pet, onClose }: { pet: Pet; onClose: () => void }) {
  const { dispatch } = useStore();
  const toast = useToast();
  const options = [
    { label: 'In 2 hours', hours: 2 },
    { label: 'In 6 hours', hours: 6 },
    { label: 'Tomorrow morning', hours: -1 },
  ];
  const [choice, setChoice] = useState(1);
  const save = () => {
    const o = options[choice];
    let due: Date;
    if (o.hours > 0) due = new Date(Date.now() + o.hours * 36e5);
    else {
      due = new Date();
      due.setDate(due.getDate() + 1);
      due.setHours(8, 0, 0, 0);
    }
    dispatch({ type: 'addReminder', reminder: { id: uid(), petId: pet.id, dueAt: due.toISOString(), text: `Check on ${pet.name} again` } });
    toast(`Reminder set: ${o.label.toLowerCase()}`);
    onClose();
  };
  return (
    <Modal
      title={`Remind me to check on ${pet.name}`}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={save}>
            Set reminder
          </button>
        </>
      }
    >
      <div className="stack gap-8" role="radiogroup" aria-label="When">
        {options.map((o, i) => (
          <label key={o.label} className="checkline" style={{ border: '1.5px solid var(--line)' }}>
            <input type="radio" name="when" checked={choice === i} onChange={() => setChoice(i)} />
            <span style={{ fontWeight: 600 }}>{o.label}</span>
          </label>
        ))}
      </div>
      <p className="small muted">The reminder shows on your home screen.</p>
    </Modal>
  );
}

/* ---------- Learn more ---------- */
export function LearnMoreModal({ pet, onClose }: { pet: Pet; onClose: () => void }) {
  const sp = SPECIES[pet.species];
  return (
    <Modal title={sp.learn.title} onClose={onClose} footer={<button className="btn btn-primary" onClick={onClose}>Got it</button>}>
      <ul className="reason-list">
        {sp.learn.points.map((p) => (
          <li key={p}>
            <BookOpen size={18} color="var(--brand)" aria-hidden="true" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      {sp.vetNote && <div className="notice info">{sp.vetNote}</div>}
      <p className="tiny muted">General information for the prototype. Always follow your own vet’s advice for {pet.name}.</p>
    </Modal>
  );
}

/* ---------- Log entry ---------- */
export const LOG_KINDS: Record<LogKind, string> = {
  symptom: 'Symptom',
  meal: 'Food or water',
  shed: 'Shedding',
  enclosure: 'Enclosure reading',
  note: 'Note',
  check: 'PetCheck result',
  vet: 'Vet visit',
};

export function LogEntryModal({ pet, onClose }: { pet: Pet; onClose: () => void }) {
  const { dispatch } = useStore();
  const toast = useToast();
  const kinds = (Object.keys(LOG_KINDS) as LogKind[]).filter((k) => k !== 'check' && (pet.species === 'snake' || (k !== 'shed' && k !== 'enclosure')));
  const [kind, setKind] = useState<LogKind>('symptom');
  const [text, setText] = useState('');
  const [when, setWhen] = useState(toLocalInput(new Date()));
  const [tried, setTried] = useState(false);
  const save = () => {
    setTried(true);
    if (!text.trim()) return;
    dispatch({ type: 'addLog', entry: { id: uid(), petId: pet.id, kind, text: text.trim(), at: new Date(when).toISOString() } });
    toast('Added to the log book');
    onClose();
  };
  const placeholder = fill(kind === 'enclosure' ? 'Warm side 30 °C, humidity 45%' : kind === 'meal' ? 'Ate half of dinner' : kind === 'shed' ? 'Shed came off in one piece' : 'What did you notice about {name}?', pet.name);
  return (
    <Modal
      title={`Add to ${pet.name}’s log book`}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={save}>
            Add entry
          </button>
        </>
      }
    >
      <div className="field">
        <span className="label">Type</span>
        <div className="row wrap gap-8">
          {kinds.map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {LOG_KINDS[k]}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label htmlFor="log-text">What happened?</label>
        <textarea id="log-text" className="textarea" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} />
        {tried && !text.trim() && <span className="field-error">Write a short note.</span>}
      </div>
      <div className="field">
        <label htmlFor="log-when">When</label>
        <input id="log-when" className="input" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
      </div>
    </Modal>
  );
}
