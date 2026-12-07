import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  Reveal,
  SectionLabel,
  ActionButton,
  PageHero,
  ImageBlock,
  ShareLinkButton,
} from '@/components/ui';
import { content } from '@/content';
import usePageMeta from '@/hooks/usePageMeta';

type FormatFilter = 'All' | 'Online' | 'Rishikesh';

export default function Experiences() {
  usePageMeta();
  const { experiences, upcomingEvents } = content;
  const [filter, setFilter] = useState<FormatFilter>('All');

  const filtered = experiences.filter((e) => {
    if (filter === 'All') return true;
    return e.category === filter || e.category === 'Hybrid';
  });

  const filters: FormatFilter[] = ['All', 'Online', 'Rishikesh'];

  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Ways to practice together."
        intro="Private tuition, live online classes, focused workshops and small immersions in Rishikesh — each personal, none mass-produced."
        image={content.experiences[3]?.image ?? content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        {/* Format Filter Controls */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-forest/10 pb-8">
            <div>
              <SectionLabel>Formats</SectionLabel>
              <h2 className="mt-3 font-display text-3xl text-forest md:text-4xl">
                Choose your setting.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter experiences by location">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`min-h-[42px] border px-4 py-2 text-[11px] font-semibold uppercase tracking-widest2 transition-colors whitespace-nowrap ${
                    filter === f
                      ? 'border-forest bg-forest text-ivory'
                      : 'border-forest/20 text-charcoal-soft hover:border-forest hover:text-forest'
                  }`}
                >
                  {f === 'All' ? 'All Formats' : f === 'Online' ? 'Live Online' : 'In Rishikesh'}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-2">
          {filtered.map((e, i) => (
            <Reveal key={e.id} delay={(i % 2) * 90}>
              <article
                id={e.id}
                className="group flex h-full scroll-mt-28 flex-col border border-forest/10 bg-ivory-soft transition-colors duration-300 hover:border-forest/30"
              >
                <ImageBlock src={e.image} alt={e.name} ratio="aspect-[16/10]" />
                <div className="flex flex-1 flex-col p-8 md:p-10">
                  <p className="eyebrow text-sage-deep">
                    {e.format} · {e.rhythm}
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-forest md:text-4xl">{e.name}</h3>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-charcoal-soft">
                    {e.description}
                  </p>
                  <p className="mt-5 font-display text-xl italic text-forest-pale">{e.short}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <ActionButton
                      href={`/book?experience=${encodeURIComponent(e.name)}`}
                      variant="outline"
                    >
                      Enquire <ArrowRight size={14} />
                    </ActionButton>
                    <ShareLinkButton url={`/experiences#${e.id}`} label="Share" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Retreats & Workshops Calendar */}
      <section className="relative overflow-hidden bg-forest text-ivory grain">
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal>
            <SectionLabel light>Retreats &amp; Workshops</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium text-ivory md:text-6xl">
              {upcomingEvents.length > 0
                ? 'Upcoming gatherings on the calendar.'
                : 'Seasonal immersions in Rishikesh, arranged by enquiry.'}
            </h2>
          </Reveal>

          {upcomingEvents.length > 0 ? (
            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {upcomingEvents.map((ev, i) => (
                <Reveal
                  key={ev.id}
                  delay={i * 100}
                  className="border border-ivory/20 bg-forest-deep/40 p-8 md:p-10"
                >
                  <p className="eyebrow text-sage-light">{ev.kind}</p>
                  <h3 className="mt-3 font-display text-3xl text-ivory">{ev.name}</h3>
                  <p className="mt-2 text-[11px] uppercase tracking-widest2 text-ivory/75">
                    {ev.dates} · {ev.location}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-ivory/80">{ev.description}</p>
                  <div className="mt-8">
                    <ActionButton variant="light" href={`/book?experience=${encodeURIComponent(ev.name)}`}>
                      Enquire <ArrowRight size={14} />
                    </ActionButton>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal delay={100}>
              <div className="mt-12 grid items-center gap-10 border border-ivory/15 bg-forest-deep/35 p-8 md:grid-cols-[1.4fr_auto] md:p-12">
                <div>
                  <p className="text-base leading-relaxed text-ivory/85">
                    Rather than running high-volume retreats on fixed tourist calendars, Vignesh
                    hosts private immersions and small-group workshops in Rishikesh by direct
                    arrangement. Share your preferred travel window to check availability.
                  </p>
                </div>
                <ActionButton variant="light" href="/book?experience=Himalayan%20Immersions">
                  Enquire About Rishikesh Dates <ArrowRight size={14} />
                </ActionButton>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <SectionLabel>Personal Confirmation</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
            Every session begins with a conversation, never an automated checkout.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal-soft">
            Once you submit a session enquiry, Vignesh reviews your goals, experience and timezone
            personally before confirming dates and joining details.
          </p>
        </Reveal>
      </section>
    </>
  );
}
