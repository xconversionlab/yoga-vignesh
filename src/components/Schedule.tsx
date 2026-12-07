import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2 } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui';
import { content } from '@/content';
import { convertFromIST, dayNames, TIMEZONE_OPTIONS, localTimezone, dayShiftLabel } from '@/lib/time';

type DisciplineFilter = 'All' | 'Hatha' | 'Meditation' | 'Breathwork';

export default function Schedule() {
  const detectedTz = useMemo(localTimezone, []);
  const [tz, setTz] = useState(detectedTz);
  const [discipline, setDiscipline] = useState<DisciplineFilter>('All');

  const timezoneList = useMemo(() => {
    if (TIMEZONE_OPTIONS.some((t) => t.value === detectedTz)) return TIMEZONE_OPTIONS;
    return [
      { value: detectedTz, label: `Local (${detectedTz.replace(/_/g, ' ')})` },
      ...TIMEZONE_OPTIONS,
    ];
  }, [detectedTz]);

  const active = useMemo(() => {
    return content.schedule.classes.filter(
      (c) => c.active && (discipline === 'All' || c.discipline === discipline),
    );
  }, [discipline]);

  const byDay = useMemo(() => {
    return active
      .map((c) => ({ ...c, converted: convertFromIST(c.time, tz, c.day) }))
      .sort((a, b) => {
        const d = a.converted.date.localeCompare(b.converted.date);
        return d !== 0 ? d : a.converted.time.localeCompare(b.converted.time);
      });
  }, [active, tz]);

  const tzLabel =
    timezoneList.find((t) => t.value === tz)?.label ?? tz.replace(/_/g, ' ');

  const disciplines: DisciplineFilter[] = ['All', 'Hatha', 'Meditation', 'Breathwork'];

  return (
    <section id="schedule" className="scroll-mt-24 relative overflow-hidden bg-forest text-ivory grain">
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <SectionLabel light>Weekly Class Rhythm</SectionLabel>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-medium text-ivory md:text-6xl">
                Live from Rishikesh, in your local time.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ivory/75">
                Explore an illustrative weekly timetable from {content.schedule.timezoneLabel}. Times and availability are subject to Vignesh’s confirmation. Select a timezone to preview local times.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Globe2 size={16} className="shrink-0 text-sage-light" aria-hidden="true" />
              <label htmlFor="schedule-tz" className="sr-only">
                Select timezone
              </label>
              <select
                id="schedule-tz"
                value={tz}
                onChange={(e) => setTz(e.target.value)}
                className="min-h-[44px] border border-ivory/35 bg-forest-deep/60 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 text-ivory focus:border-ivory focus:outline-none [&>option]:bg-ivory [&>option]:text-charcoal"
              >
                {timezoneList.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Discipline Filter Tabs */}
          <div
            className="mt-10 flex flex-wrap gap-2 border-b border-ivory/15 pb-6"
            role="group"
            aria-label="Filter classes by discipline"
          >
            {disciplines.map((d) => {
              const isSelected = discipline === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDiscipline(d)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] border px-4 py-2 text-[11px] font-semibold uppercase tracking-widest2 transition-colors duration-200 whitespace-nowrap ${
                    isSelected
                      ? 'border-ivory bg-ivory text-forest'
                      : 'border-ivory/25 text-ivory/80 hover:border-ivory/60 hover:text-ivory'
                  }`}
                >
                  {d === 'All' ? 'All Practices' : d}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-px bg-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
          {dayNames.map((day, dayIdx) => {
            const classes = byDay.filter((c) => (c.day + c.converted.dayShift + 7) % 7 === dayIdx);
            return (
              <div key={day} className="flex flex-col justify-between bg-forest p-6 md:p-8">
                <div>
                  <p className="eyebrow text-sage-light">{day}</p>
                  {classes.length === 0 ? (
                    <p className="mt-5 text-sm text-ivory/60">No sessions listed</p>
                  ) : (
                    <ul className="mt-5 space-y-6">
                      {classes.map((c) => {
                        const shift = dayShiftLabel(c.converted.dayShift);
                        const practiceQuery =
                          c.discipline === 'Hatha'
                            ? 'Yoga Asana'
                            : c.discipline === 'Meditation'
                              ? 'Meditation'
                              : 'Breathwork · Pranayama';
                        return (
                          <li key={c.id} className="border-t border-ivory/10 pt-4 first:border-t-0 first:pt-0">
                            <div className="flex items-baseline justify-between gap-4">
                              <p className="font-display text-3xl tabular-nums text-ivory">
                                {c.converted.time}
                              </p>
                              <span className="text-[11px] uppercase tracking-widest2 tabular-nums text-sage-light">
                                {dayNames[c.day].slice(0, 3)} {c.time} IST
                              </span>
                            </div>
                            <p className="mt-1 text-base font-medium text-ivory/95">{c.name}</p>
                            <p className="mt-1 text-[11px] uppercase tracking-widest2 text-ivory/70">
                              {c.duration} · {c.level}
                              {shift ? ` · ${shift} local` : ''}
                            </p>
                            <Link
                              to={`/book?practice=${encodeURIComponent(practiceQuery)}&time=${encodeURIComponent(c.converted.time)}&date=${c.converted.date}&tz=${encodeURIComponent(tz)}`}
                              className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest2 text-sage-light transition-colors hover:text-ivory"
                            >
                              Enquire <ArrowRight size={11} />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <Reveal delay={150}>
          <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-ivory/75 sm:flex-row sm:items-center">
            <p>
              Next weekly occurrences shown in <span className="text-ivory">{tzLabel}</span>. Private 1-to-1
              sessions can also be scheduled outside group hours.
            </p>
            {tz !== detectedTz && (
              <button
                type="button"
                onClick={() => setTz(detectedTz)}
                className="self-start text-[11px] uppercase tracking-widest2 text-sage-light underline underline-offset-4 hover:text-ivory"
              >
                Reset to detected timezone
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
