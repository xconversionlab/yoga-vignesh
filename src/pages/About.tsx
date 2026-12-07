import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionLabel, ActionButton, PageHero, ImageBlock } from '@/components/ui';
import { content } from '@/content';
import usePageMeta from '@/hooks/usePageMeta';

export default function About() {
  usePageMeta();
  const { journey, instructor, philosophy } = content;

  return (
    <>
      <PageHero
        eyebrow="About"
        title="A practice learned beside the Ganges."
        intro={journey.intro}
        image={journey.image}
      />

      {/* ── Journey milestones ─────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <div className="grid gap-16 md:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="md:sticky md:top-32">
              <SectionLabel>The Journey</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
                From student to teacher, in the place where it was written down.
              </h2>
              <ImageBlock
                src={journey.portrait}
                alt="Practice in a quiet forest setting"
                ratio="aspect-[4/5]"
                className="mt-10 hidden md:block"
              />
            </div>
          </Reveal>
          <div className="space-y-0">
            {journey.milestones.map((m, i) => (
              <Reveal
                key={m.title}
                delay={i * 100}
                className="border-b border-forest/10 py-10 first:pt-0 md:py-14"
              >
                <p className="eyebrow text-sage-deep">{m.year}</p>
                <h3 className="mt-3 font-display text-3xl text-forest md:text-4xl">{m.title}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-charcoal-soft">{m.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certification ──────────────────────────────── */}
      <section className="relative overflow-hidden bg-forest grain">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal>
            <SectionLabel light>Certification & Training</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium text-ivory md:text-6xl">
              Five hundred hours, and the discipline of a lineage.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {instructor.credentials.map((c, i) => (
              <Reveal key={c.title} delay={i * 120} className="border-t border-ivory/15 pt-8">
                <p className="font-display text-2xl text-ivory">{c.title}</p>
                <p className="mt-4 text-sm leading-relaxed text-ivory/60">{c.detail}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-14">
              <ActionButton variant="light" href="/practices">
                See what this makes possible <ArrowUpRight size={14} />
              </ActionButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Teaching philosophy ────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <ImageBlock
              src={philosophy.image}
              alt="Meditation in nature"
              ratio="aspect-[4/5]"
            />
          </Reveal>
          <Reveal delay={150}>
            <SectionLabel>Teaching Philosophy</SectionLabel>
            <blockquote className="mt-6 font-display text-3xl font-medium italic leading-snug text-forest md:text-4xl">
              “{philosophy.quote}”
            </blockquote>
            {philosophy.body.map((p) => (
              <p key={p.slice(0, 24)} className="mt-6 max-w-lg leading-relaxed text-charcoal-soft">
                {p}
              </p>
            ))}
            <div className="mt-10">
              <ActionButton href="/book">
                Practice with me <ArrowUpRight size={14} />
              </ActionButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
