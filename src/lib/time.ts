const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

export function formatArticleDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Convert the next occurrence of a weekly IST class using its actual date (including DST). */
export function convertFromIST(time: string, targetTz: string, day = 0, now = new Date()): {
  time: string;
  dayShift: -1 | 0 | 1;
  dayName: string;
  date: string;
} {
  const [h, m] = time.split(':').map(Number);
  const istNow = new Date(now.getTime() + 330 * 60000);
  const tillDay = (day - istNow.getUTCDay() + 7) % 7;
  let utc = new Date(Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate() + tillDay, h, m - 330));
  if (utc < now) utc = new Date(utc.getTime() + 7 * 86400000);
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: targetTz, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short',
  });
  const parts = fmt.formatToParts(utc);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const outIdx = dayShort.indexOf(get('weekday'));
  const delta = (outIdx - day + 7) % 7;
  const shift = delta === 1 ? 1 : delta === 6 ? -1 : 0;
  return { time: `${get('hour')}:${get('minute')}`, dayShift: shift, dayName: get('weekday'), date: `${get('year')}-${get('month')}-${get('day')}` };
}

export function dayShiftLabel(shift: -1 | 0 | 1): string | null {
  if (shift === 0) return null;
  return shift === 1 ? 'next day' : 'previous day';
}

export const TIMEZONE_OPTIONS: { value: string; label: string }[] = [
  { value: 'Asia/Kolkata', label: 'India Standard Time (GMT+5:30)' },
  { value: 'Europe/London', label: 'London (GMT+0/+1)' },
  { value: 'Europe/Berlin', label: 'Berlin / Paris (GMT+1/+2)' },
  { value: 'America/New_York', label: 'New York (GMT-5/-4)' },
  { value: 'America/Chicago', label: 'Chicago (GMT-6/-5)' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (GMT-8/-7)' },
  { value: 'Asia/Dubai', label: 'Dubai (GMT+4)' },
  { value: 'Asia/Singapore', label: 'Singapore (GMT+8)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (GMT+9)' },
  { value: 'Australia/Sydney', label: 'Sydney (GMT+10/+11)' },
];

export function localTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return 'Asia/Kolkata';
  }
}
