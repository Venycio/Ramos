/*
  Site settings, edited by Jesse in Pages CMS (src/data/site.json).
  The CMS can drop fields that are left empty, so every field gets a safe
  default here. Import site settings from this file, never from the JSON.
*/
import json from './site.json';

type Link = { label?: string; url?: string };
const raw = json as Record<string, unknown>;
const str = (v: unknown, fallback = '') => (typeof v === 'string' && v.trim() ? v.trim() : fallback);

const name = str(raw.name, 'Jesse Ramos');

const site = {
  name,
  tagline: str(raw.tagline),
  description: str(raw.description, `Paintings by ${name}.`),
  email: str(raw.email),
  contactNote: str(raw.contactNote, 'For commissions, available work or anything else:'),
  location: str(raw.location),
  links: (Array.isArray(raw.links) ? (raw.links as Link[]) : [])
    .filter((l): l is Required<Link> => Boolean(l && str(l.label) && str(l.url)))
    .map((l) => ({ label: l.label.trim(), url: l.url.trim() })),
  tintWalls: raw.tintWalls === true,
  showSignature: raw.showSignature === true,
};

export default site;
