import { ArrowRight } from 'lucide-react';
import { Reveal, SectionLabel, ActionButton, PageHero, ImageBlock } from '@/components/ui';
import { content } from '@/content';
import usePageMeta from '@/hooks/usePageMeta';

export default function Experiences() {
  usePageMeta();
  const { experiences, upcomingEvents } = content;

  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Ways to practice together."
        intro="Private teaching, live online classes, focused workshops and retreats in the Himalayan foothills — each one personal, none of them mass-produced."
        image={content.experiences[3]?.image ?? content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-2">
          {experiences.map((e, i) => (
            <Reveal key={e.id} delay={(i % 2) * 120}>
              <article className="group flex h-full flex-col border border-forest/10 bg-ivory-soft transition-all duration-500 ease-soft hover:border-forest/30 hover:shadow-[0_24px_60px_-32px_rgba(24,60,50,0.35)]">
                <ImageBlock src={e.image} alt={e.name} ratio="aspect-[16/10]" />
                <div className="flex flex-1 flex-col p-8 md:p-10">
                  <p className="eyebrow text-sage-deep">{e.format}</p>
                  <h2 className="mt-3 font-display text-3xl text-forest md:text-4xl">{e.name}</h2>
                  <p className="mt-4 flex-1 leading-relaxed text-charcoal-soft">{e.description}</p>
                  <p className="mt-6 text-sm italic text-charcoal-soft/80">{e.short}</p>
                  <div className="mt-8">
                    <ActionButton
                      href={`/book?experience=${encodeURIComponent(e.name)}`}
                      variant="outline"
                    >
                      Enquire <ArrowRight size={14} />
                    </ActionButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {upcomingEvents.length > 0 && (
        <section className="relative overflow-hidden bg-forest grain">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <Reveal>
              <SectionLabel light>Upcoming</SectionLabel>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium text-ivory md:text-6xl">
                Retreats & workshops on the calendar.
              </h2>
            </Reveal>
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {upcomingEvents.map((ev, i) => (
                <Reveal
                  key={ev.id}
                  delay={i * 120}
                  className="border border-ivory/15 bg-forest-deep/40 p-8 md:p-10"
                >
                  <p className="eyebrow text-sage-light">{ev.kind}</p>
                  <h3 className="mt-4 font-display text-3xl text-ivory">{ev.name}</h3>
                  <p className="mt-3 text-[12px] uppercase tracking-widest2 text-ivory/50">
                    {ev.dates} · {ev.location}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-ivory/70">{ev.description}</p>
                  <div className="mt-8">
                    <ActionButton variant="light" href="/book">
                      Enquire <ArrowRight size={14} />
                    </ActionButton>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <SectionLabel>A Note</SectionLabel>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-medium text-forest md:text-5xl">
            Every experience begins as an enquiry, and becomes real only when we confirm it
            together.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-charcoal-soft">
            Submitting a booking request sends your preferences to Vignesh. He replies personally
            to confirm times and details — nothing is reserved automatically.
          </p>
        </Reveal>
      </section>
    </>
  );
}
