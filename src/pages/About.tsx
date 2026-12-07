import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal, SectionLabel, ActionButton, PageHero, ImageBlock } from '@/components/ui';
import { content } from '@/content';
import usePageMeta from '@/hooks/usePageMeta';

export default function About() {
  usePageMeta();
  const { journey, instructor, philosophy } = content;

  return (
    <>
      <PageHero
        eyebrow="About Vignesh"
        title="A practice learned beside the Ganges."
        intro={journey.intro}
        image={journey.image}
      />

      {/* Journey Milestones */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <div className="grid gap-16 md:grid-cols-[1fr_1.35fr]">
          <Reveal>
            <div className="md:sticky md:top-28">
              <SectionLabel>The Journey</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
                From student to teacher, in the place where the lineage lives.
              </h2>
              <ImageBlock
                src={instructor.portrait}
                alt="Illustrative portrait of a yoga practitioner"
                ratio="aspect-[3/4]"
                className="mt-10 hidden md:block"
              />
              <p className="mt-3 hidden text-xs text-charcoal-soft md:block">Editorial concept imagery · instructor photograph pending</p>
            </div>
          </Reveal>

          <div className="divide-y divide-forest/10 border-t border-forest/10">
            {journey.milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 90} className="py-10 md:py-14">
                <p className="eyebrow text-sage-deep">{m.year}</p>
                <h3 className="mt-3 font-display text-3xl text-forest md:text-4xl">{m.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal-soft">
                  {m.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 500-Hour Certification */}
      <section className="relative overflow-hidden bg-forest text-ivory grain">
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal>
            <SectionLabel light>Training &amp; Certification</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium text-ivory md:text-6xl">
              Five hundred hours, and the quiet discipline of staying.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-10 border-t border-ivory/15 pt-12 md:grid-cols-3">
            {instructor.credentials.map((c, i) => (
              <Reveal key={c.code} delay={i * 100}>
                <p className="font-display text-3xl tabular-nums text-sage-light">{c.code}.</p>
                <p className="mt-4 font-display text-2xl text-ivory">{c.title}</p>
                <p className="mt-1 text-[11px] uppercase tracking-widest2 text-sage-light">
                  {c.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ivory/75">{c.detail}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180}>
            <div className="mt-14">
              <ActionButton variant="light" href="/practices">
                Explore the Practices <ArrowUpRight size={14} />
              </ActionButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <ImageBlock
              src={philosophy.image}
              alt="Minimalist stone yoga shala overlooking forested Himalayan slopes"
              ratio="aspect-[3/4]"
            />
          </Reveal>
          <Reveal delay={120}>
            <SectionLabel>Teaching Philosophy</SectionLabel>
            <blockquote className="mt-6 font-display text-3xl font-medium italic leading-snug text-forest md:text-4xl">
              “{philosophy.quote}”
            </blockquote>
            {philosophy.body.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft"
              >
                {p}
              </p>
            ))}
            <div className="mt-10 flex flex-wrap gap-4">
              <ActionButton href="/book">
                Begin a Session Enquiry <ArrowRight size={14} />
              </ActionButton>
              <ActionButton href="/experiences" variant="outline">
                View Formats
              </ActionButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
