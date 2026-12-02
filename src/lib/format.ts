export const uid = () => Math.random().toString(36).slice(2, 10);

const timeFmt = new Intl.DateTimeFormat('en-CA', { hour: 'numeric', minute: '2-digit' });
const dateFmt = new Intl.DateTimeFormat('en-CA', { month: 'short', day: 'numeric' });

export function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** "Today, 7:00 a.m.", "Yesterday, 8:00 p.m." or "Nov 28, 3:15 p.m." */
export function whenLabel(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const y = new Date(now);
  y.setDate(now.getDate() - 1);
  const day = sameDay(d, now) ? 'Today' : sameDay(d, y) ? 'Yesterday' : dateFmt.format(d);
  return `${day}, ${timeFmt.format(d)}`;
}

export function dueLabel(iso: string) {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return 'Due now';
  const h = Math.round(ms / 36e5);
  if (h < 1) return 'In less than an hour';
  if (h < 24) return `In ${h} hour${h === 1 ? '' : 's'}`;
  return whenLabel(iso);
}

/** Value for <input type="datetime-local"> */
export function toLocalInput(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export const ageLabel = (age: number | null) => (age == null ? 'Age unknown' : age < 1 ? 'Under 1 year' : `${age} year${age === 1 ? '' : 's'}`);
