import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  Reveal,
  SectionLabel,
  ActionButton,
  PageHero,
  ImageBlock,
  ShareLinkButton,
} from '@/components/ui';
import BreathingTool from '@/components/BreathingTool';
import MeditationTimer from '@/components/MeditationTimer';
import PracticeQuiz from '@/components/PracticeQuiz';
import { content } from '@/content';
import usePageMeta from '@/hooks/usePageMeta';

export default function Practices() {
  usePageMeta();
  const { practices } = content;
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const studioTab = params.get('studio') === 'meditation' ? 'meditation' : 'breathwork';
  const setStudioTab = (value: 'breathwork' | 'meditation') => {
    const next = new URLSearchParams(params);
    next.set('studio', value);
    navigate({ search: next.toString(), hash: '#studio' }, { replace: true, preventScrollReset: true });
  };

  const scrollToPractice = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageHero
        eyebrow="Practices"
        title="Four practices. One direction."
        intro="Classical hatha yoga, meditation, breathwork and personalized wellness — each rooted in Rishikesh and tailored to the individual in front of me."
        image={content.practices[0]?.image ?? content.hero.image}
      />

      {/* Quick Editorial Index Bar */}
      <div className="border-b border-forest/10 bg-ivory-soft">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex flex-wrap items-center gap-6">
            {practices.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToPractice(p.id)}
                className="min-h-[40px] text-[11px] font-semibold uppercase tracking-widest2 tabular-nums text-charcoal-soft transition-colors hover:text-forest whitespace-nowrap"
              >
                {String(i + 1).padStart(2, '0')} · {p.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollToPractice('studio')}
            className="min-h-[40px] text-[11px] font-semibold uppercase tracking-widest2 text-forest underline underline-offset-4 whitespace-nowrap"
          >
            Interactive Breath &amp; Stillness Studio
          </button>
        </div>
      </div>

      {/* Detailed Programme Sections */}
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
                  ratio="aspect-[4/3] md:aspect-[4/5]"
                />
              </Reveal>

              <Reveal delay={100} className={i % 2 === 1 ? 'md:order-1' : ''}>
                <p className="eyebrow tabular-nums text-sage-deep">
                  {String(i + 1).padStart(2, '0')} · {p.sanskrit}
                </p>
                <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
                  {p.name}
                </h2>
                <p className="mt-3 text-sm font-medium text-forest-pale">{p.focus}</p>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-charcoal-soft md:text-lg">
                  {p.description}
                </p>

                <ul className="mt-8 space-y-3 border-t border-forest/10 pt-6">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-sm text-charcoal-soft">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-sage-deep"
                        strokeWidth={1.75}
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-7 text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep">
                  {p.duration} · {p.level} · {p.formats.join(' / ')}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <ActionButton href={`/book?practice=${encodeURIComponent(p.name)}`}>
                    Enquire About {p.name} <ArrowRight size={14} />
                  </ActionButton>
                  <ShareLinkButton url={`/practices#${p.id}`} label="Copy Link" />
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Breathwork & Stillness Studio */}
      <section id="studio" className="scroll-mt-24 relative overflow-hidden bg-forest text-ivory grain">
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 md:py-32">
          <Reveal>
            <div className="text-center">
              <SectionLabel light>Interactive Practice Studio</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-medium text-ivory md:text-6xl">
                Pranayama &amp; silent sitting.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ivory/75">
                Practice at your own pace with guided breath intervals or a quiet meditation bell
                timer.
              </p>

              <div
                className="mt-8 inline-flex max-w-full flex-wrap justify-center border border-ivory/25 p-1"
                role="tablist"
                aria-label="Practice studio mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={studioTab === 'breathwork'}
                  onClick={() => setStudioTab('breathwork')}
                  className={`min-h-[40px] px-5 py-2 text-[11px] font-semibold uppercase tracking-widest2 transition-colors whitespace-nowrap ${
                    studioTab === 'breathwork'
                      ? 'bg-ivory text-forest'
                      : 'text-ivory/80 hover:text-ivory'
                  }`}
                >
                  Guided Breathwork
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={studioTab === 'meditation'}
                  onClick={() => setStudioTab('meditation')}
                  className={`min-h-[40px] px-5 py-2 text-[11px] font-semibold uppercase tracking-widest2 transition-colors whitespace-nowrap ${
                    studioTab === 'meditation'
                      ? 'bg-ivory text-forest'
                      : 'text-ivory/80 hover:text-ivory'
                  }`}
                >
                  Stillness Timer
                </button>
              </div>
            </div>

            <div className="mt-12 border border-ivory/15 bg-forest-deep/40 p-6 md:p-12">
              {studioTab === 'breathwork' ? <BreathingTool /> : <MeditationTimer />}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Practice Discovery Quiz */}
      <section className="bg-ivory-deep grain">
        <div className="mx-auto max-w-3xl px-6 py-24 md:py-32">
          <Reveal>
            <div className="text-center">
              <SectionLabel>Practice Discovery</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
                Unsure which door to open first?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal-soft">
                Three quiet questions to point you toward the most supportive starting practice.
              </p>
            </div>
            <PracticeQuiz />
          </Reveal>
        </div>
      </section>
    </>
  );
}
