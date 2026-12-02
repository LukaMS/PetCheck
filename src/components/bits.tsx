import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import type { Clinic, Level, SpeciesId } from '../data/types';
import { mapHref, telHref } from '../data/clinics';

export function TrafficLight({ level }: { level: Level }) {
  const rows: { id: Level; label: string; color: string }[] = [
    { id: 'red', label: 'Go now', color: 'var(--red)' },
    { id: 'amber', label: 'Book soon', color: 'var(--amber)' },
    { id: 'green', label: 'Keep watching', color: 'var(--green)' },
  ];
  return (
    <div className="card light" role="img" aria-label={`Urgency: ${rows.find((r) => r.id === level)!.label}`}>
      <span className="section-title">Urgency</span>
      {rows.map((r) => (
        <div key={r.id} className={`light-row ${r.id}${r.id === level ? ' on' : ''}`}>
          <span className="lbl">{r.label}</span>
          <span className="light-dot" style={{ borderColor: r.color, background: r.id === level ? r.color : 'transparent' }} />
        </div>
      ))}
    </div>
  );
}

export function ClinicCard({ clinic, highlight, species }: { clinic: Clinic; highlight?: string; species?: SpeciesId }) {
  const showNote = clinic.note && (!species || species === 'snake');
  return (
    <div className="clinic">
      <div className="row between gap-8" style={{ alignItems: 'flex-start' }}>
        <div className="stack gap-4">
          {highlight && <span className="tag tag-grey" style={{ width: 'fit-content' }}>{highlight}</span>}
          <h3>{clinic.name}</h3>
        </div>
        {clinic.open24h && <span className="tag tag-green">24/7</span>}
      </div>
      <div className="stack gap-4 small" style={{ color: 'var(--ink-2)' }}>
        <span className="row gap-8">
          <MapPin size={16} aria-hidden="true" /> {clinic.address} · {clinic.distanceKm} km (about {clinic.driveMin} min)
        </span>
        <span className="row gap-8">
          <Clock size={16} aria-hidden="true" /> {clinic.hours}
        </span>
        {showNote && <span className="muted">{clinic.note}</span>}
      </div>
      <div className="row gap-8">
        <a className="btn btn-primary btn-sm grow" href={telHref(clinic.phone)}>
          <Phone size={16} aria-hidden="true" /> Call {clinic.phone}
        </a>
        <a className="btn btn-secondary btn-sm" href={mapHref(clinic)} target="_blank" rel="noreferrer">
          <Navigation size={16} aria-hidden="true" /> Directions
        </a>
      </div>
    </div>
  );
}
