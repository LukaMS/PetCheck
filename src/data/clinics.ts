import type { Clinic, SpeciesId } from './types';

/** Sample clinics for the prototype. Names, addresses and numbers are made up. */
export const CLINICS: Clinic[] = [
  {
    id: 'maple',
    name: 'Maple Grove Pet Hospital',
    address: '130 Main St W',
    distanceKm: 2.1,
    driveMin: 6,
    hours: 'Open until 11 pm',
    open24h: false,
    phone: '(905) 555-0142',
    email: 'frontdesk@maplegrove-pets.example',
    species: ['dog', 'cat'],
    mapQuery: 'veterinary clinic near me',
  },
  {
    id: 'lakeside',
    name: 'Lakeside 24-Hour Emergency Vet',
    address: '88 Harbour Rd',
    distanceKm: 6.8,
    driveMin: 14,
    hours: 'Open 24 hours',
    open24h: true,
    phone: '(905) 555-0199',
    email: 'triage@lakeside-er.example',
    species: ['dog', 'cat', 'snake'],
    note: 'Can stabilise reptiles, then refer you to an exotic vet.',
    mapQuery: '24 hour emergency vet near me',
  },
  {
    id: 'northshore',
    name: 'Northshore Exotic & Reptile Clinic',
    address: '412 Ridge Ave',
    distanceKm: 38,
    driveMin: 45,
    hours: 'Open until 8 pm',
    open24h: false,
    phone: '(905) 555-0177',
    email: 'hello@northshore-exotics.example',
    species: ['snake'],
    note: 'Reptile specialists.',
    mapQuery: 'reptile vet near me',
  },
];

export const clinicsFor = (species: SpeciesId, emergencyFirst = false) => {
  const list = CLINICS.filter((c) => c.species.includes(species));
  return list.sort((a, b) => {
    if (emergencyFirst && a.open24h !== b.open24h) return a.open24h ? -1 : 1;
    if (species === 'snake') {
      // reptile specialists first for non-emergencies
      const aSpec = a.species.length === 1 ? 0 : 1;
      const bSpec = b.species.length === 1 ? 0 : 1;
      if (!emergencyFirst && aSpec !== bSpec) return aSpec - bSpec;
    }
    return a.distanceKm - b.distanceKm;
  });
};

export const telHref = (phone: string) => 'tel:+1' + phone.replace(/\D/g, '');
export const mapHref = (c: Clinic) => 'https://www.google.com/maps/search/' + encodeURIComponent(c.mapQuery);
