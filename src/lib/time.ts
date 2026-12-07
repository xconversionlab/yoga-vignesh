const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

export function formatArticleDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Convert a 24h "HH:MM" class time from IST (UTC+5:30) to a target timezone. */
export function convertFromIST(time: string, targetTz: string): {
  time: string;
  dayShift: -1 | 0 | 1;
  dayName: string;
} {
  const [h, m] = time.split(':').map(Number);
  // Anchored to a known Sunday so weekday math is deterministic.
  const utc = new Date(Date.UTC(2026, 0, 4, h, m - 330));

  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: targetTz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    weekday: 'short',
  });
  const parts = fmt.formatToParts(utc);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const outTime = `${get('hour')}:${get('minute')}`;

  const istFmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'short' });
  const istIdx = dayShort.indexOf(istFmt.format(utc));
  const outIdx = dayShort.indexOf(get('weekday'));
  const shift = ((outIdx - istIdx + 7) % 7) as -1 | 0 | 1;

  return { time: outTime, dayShift: shift, dayName: get('weekday') };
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
