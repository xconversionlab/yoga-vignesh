import { useMemo, useState } from 'react';
import { Globe2 } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui';
import { content } from '@/content';
import { convertFromIST, dayNames, TIMEZONE_OPTIONS, localTimezone, dayShiftLabel } from '@/lib/time';

export default function Schedule() {
  const [tz, setTz] = useState(localTimezone());
  const active = content.schedule.classes.filter((c) => c.active);

  const byDay = useMemo(() => {
    return active
      .map((c) => ({ ...c, converted: convertFromIST(c.time, tz) }))
      .sort((a, b) => {
        const d = a.day - b.day;
        return d !== 0 ? d : a.time.localeCompare(b.time);
      });
  }, [active, tz]);

  const tzLabel =
    TIMEZONE_OPTIONS.find((t) => t.value === tz)?.label ?? tz.replace(/_/g, ' ');

  return (
    <section id="schedule" className="scroll-mt-24 relative overflow-hidden bg-forest grain">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <SectionLabel light>Class Schedule</SectionLabel>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-medium text-ivory md:text-6xl">
                Weekly rhythm, your local time.
              </h2>
              <p className="mt-4 max-w-md text-sm text-ivory/60">
                Classes are held live in {content.schedule.timezoneLabel}. Times below are shown in
                your selected timezone.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Globe2 size={16} className="text-sage-light" />
              <label htmlFor="schedule-tz" className="sr-only">
                Select timezone
              </label>
              <select
                id="schedule-tz"
                value={tz}
                onChange={(e) => setTz(e.target.value)}
                className="border border-ivory/30 bg-transparent px-4 py-3 text-[12px] uppercase tracking-widest2 text-ivory focus:border-ivory focus:outline-none [&>option]:text-charcoal"
              >
                {TIMEZONE_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
          {dayNames.map((day, dayIdx) => {
            const classes = byDay.filter((c) => c.day === dayIdx);
            return (
              <Reveal key={day} delay={dayIdx * 60} className="bg-forest p-6 md:p-8">
                <p className="eyebrow text-sage-light">{day}</p>
                {classes.length === 0 ? (
                  <p className="mt-4 text-sm text-ivory/40">Rest / personal practice</p>
                ) : (
                  <ul className="mt-4 space-y-4">
                    {classes.map((c) => (
                      <li key={c.id}>
                        <p className="font-display text-2xl text-ivory">{c.converted.time}</p>
                        <p className="text-sm text-ivory/70">{c.name}</p>
                        <p className="mt-1 text-[11px] uppercase tracking-widest2 text-ivory/45">
                          {c.level}
                          {dayShiftLabel(c.converted.dayShift)
                            ? ` · ${dayShiftLabel(c.converted.dayShift)}`
                            : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-xs text-ivory/50">
            Times shown for {tzLabel}. Class availability may vary — confirm when you enquire.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
