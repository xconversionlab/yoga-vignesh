import { ArrowRight, Check } from 'lucide-react';
import { Reveal, SectionLabel, ActionButton, PageHero, ImageBlock } from '@/components/ui';
import { content } from '@/content';
import usePageMeta from '@/hooks/usePageMeta';

export default function Practices() {
  usePageMeta();
  const { practices } = content;

  return (
    <>
      <PageHero
        eyebrow="Practices"
        title="Four practices. One direction."
        intro="Yoga, meditation, breathwork and personalized wellness — each taught from the same tradition, shaped to the person in front of me."
        image={content.practices[0]?.image ?? content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="space-y-24 md:space-y-36">
          {practices.map((p, i) => (
            <article
              key={p.id}
              id={p.id}
              className="grid scroll-mt-28 items-center gap-12 md:grid-cols-2 md:gap-20"
            >
              <Reveal className={i % 2 === 1 ? 'md:order-2' : ''}>
                <ImageBlock
                  src={p.image}
                  alt={p.name}
                  ratio="aspect-[4/3] md:aspect-[3/4]"
                />
              </Reveal>
              <Reveal delay={120} className={i % 2 === 1 ? 'md:order-1' : ''}>
                <p className="eyebrow text-sage-deep">
                  {String(i + 1).padStart(2, '0')} — {p.level}
                </p>
                <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
                  {p.name}
                </h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal-soft">
                  {p.description}
                </p>
                <ul className="mt-8 space-y-3">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-sm text-charcoal-soft">
                      <Check size={16} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.75} />
                      {inc}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-6 text-[12px] uppercase tracking-widest2 text-sage-deep">
                  <span>{p.duration}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-sage" />
                  <span>{p.level}</span>
                </div>
                <div className="mt-10">
                  <ActionButton href={`/book?practice=${encodeURIComponent(p.name)}`}>
                    Enquire about {p.name.split(' ')[0].toLowerCase()} sessions
                    <ArrowRight size={14} />
                  </ActionButton>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ivory-deep grain">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
          <Reveal>
            <SectionLabel>Unsure where to begin?</SectionLabel>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-medium text-forest md:text-5xl">
              Answer three quiet questions, and I will point you to the right door.
            </h2>
            <div className="mt-10">
              <ActionButton href="/book#quiz" variant="outline">
                Take the Practice Quiz <ArrowRight size={14} />
              </ActionButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
