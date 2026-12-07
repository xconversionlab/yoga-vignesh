import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  Reveal,
  MaskedHeading,
  SectionLabel,
  ActionButton,
  ImageBlock,
  ParallaxFrame,
  ImageFallback,
} from '@/components/ui';
import { LUXURY_EASE } from '@/lib/motion';
import BreathingTool from '@/components/BreathingTool';
import Schedule from '@/components/Schedule';
import DailyRitual from '@/components/DailyRitual';
import { content } from '@/content';
import usePageMeta from '@/hooks/usePageMeta';

export default function Home() {
  usePageMeta();
  const { hero, instructor, philosophy, practices, experiences, journal } = content;
  const [selectedPracticeId, setSelectedPracticeId] = useState(practices[0]?.id ?? 'yoga');
  const [heroImgError, setHeroImgError] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '18%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], reduced ? [1, 1] : [1, 0.25]);

  const activePractice = practices.find((p) => p.id === selectedPracticeId) ?? practices[0];

  return (
    <>
      {/* ── 1. Full-Screen Cinematic Hero ────────────────────── */}
      <section
        ref={heroRef}
        className="hero-sanctuary relative flex min-h-[100svh] items-end overflow-hidden bg-forest-deep grain"
      >
        {heroImgError ? (
          <div className="absolute inset-0">
            <ImageFallback />
          </div>
        ) : (
          <motion.img
            style={{ y: heroY }}
            src={hero.image}
            alt="Stone and teakwood yoga terrace overlooking the Ganges valley at dawn in Rishikesh"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 h-[115%] w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/92 via-forest-deep/45 to-forest-deep/30" />

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-32 md:pb-28"
        >
          <Reveal y={14}>
            <p className="eyebrow text-sage-light">{hero.eyebrow}</p>
          </Reveal>

          <MaskedHeading
            as="h1"
            delay={90}
            className="mt-5 max-w-4xl whitespace-pre-line font-display text-5xl font-medium tracking-[-0.01em] text-ivory sm:text-6xl md:text-8xl"
          >
            {hero.headline}
          </MaskedHeading>

          <Reveal delay={220} y={14}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
              {hero.subline}
            </p>
          </Reveal>

          <Reveal delay={320} y={14}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <ActionButton variant="light" href={hero.ctaPrimary.href}>
                {hero.ctaPrimary.label} <ArrowRight size={14} />
              </ActionButton>
              <Link
                to={hero.ctaSecondary.href}
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-ivory/40 pb-1 text-[11px] font-semibold uppercase tracking-widest2 text-ivory/90 transition-colors hover:border-ivory hover:text-ivory whitespace-nowrap"
              >
                {hero.ctaSecondary.label}
              </Link>
            </div>
          </Reveal>
        </motion.div>

        <div className="absolute right-8 top-28 z-10 hidden items-center gap-3 text-ivory/80 md:flex">
          <span className="h-px w-10 bg-ivory/50" />
          <span className="text-[10px] font-semibold uppercase tracking-widest2">30° N · Rishikesh, India</span>
        </div>
        {/* Animated Scroll Indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-8 right-8 z-10 hidden flex-col items-center gap-3 md:flex"
        >
          <span className="text-[10px] font-semibold uppercase tracking-widest3 text-ivory/65 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <motion.span
            animate={reduced ? undefined : { scaleY: [0.35, 1, 0.35], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2.6, repeat: 2, ease: 'easeInOut' }}
            className="h-10 w-px origin-top bg-ivory/60"
          />
        </div>
      </section>

      {/* ── 2. Asymmetric Editorial Introduction ─────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <div className="grid items-center gap-14 md:grid-cols-[1.05fr_1fr] md:gap-20">
          <Reveal>
            <ImageBlock
              src={instructor.portrait}
              alt="Illustrative portrait of a yoga practitioner seated in meditation"
              ratio="aspect-[3/4]"
            />
            <p className="mt-3 text-xs text-charcoal-soft">Editorial concept imagery · instructor photograph pending</p>
          </Reveal>

          <div>
            <Reveal>
              <SectionLabel>The Teacher</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-6xl">
                {instructor.name}
              </h2>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep">
                {instructor.role} · {instructor.location}
              </p>
              <p className="mt-8 max-w-md text-base leading-relaxed text-charcoal-soft md:text-lg">
                {instructor.shortBio}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <ActionButton variant="outline" href="/about">
                  Read His Story <ArrowUpRight size={14} />
                </ActionButton>
                <Link
                  to="/book"
                  className="text-[11px] font-semibold uppercase tracking-widest2 text-forest underline underline-offset-4 transition-colors hover:text-forest-pale"
                >
                  Enquire for private tuition
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 3. Verified 500-Hour Rishikesh Lineage ───────────── */}
      <section className="relative overflow-hidden bg-forest text-ivory grain">
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
              <div>
                <SectionLabel light>Lineage &amp; Grounding</SectionLabel>
                <h2 className="mt-4 max-w-xl font-display text-4xl font-medium text-ivory md:text-6xl">
                  Trained in Rishikesh. Accessible everywhere.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ivory/75">
                Five hundred hours of study beside the Ganges, carried forward through patient,
                individual teaching rather than mass classes.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-10 border-t border-ivory/15 pt-12 md:grid-cols-3">
            {instructor.credentials.map((c, i) => (
              <Reveal key={c.code} delay={i * 100}>
                <p className="font-display text-3xl tabular-nums text-sage-light">{c.code}.</p>
                <h3 className="mt-4 font-display text-2xl text-ivory">{c.title}</h3>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest2 text-sage-light">
                  {c.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ivory/75">{c.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Interactive Practice & Programme Explorer ─────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel>The Practices</SectionLabel>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-medium text-forest md:text-6xl">
                Four doors into the same quiet room.
              </h2>
            </div>
            <Link
              to="/practices"
              className="group inline-flex min-h-[44px] items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest"
            >
              Explore full curriculum
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.95fr_1.25fr] lg:items-start">
          {/* Interactive Selector List */}
          <div className="divide-y divide-forest/15 border-y border-forest/15">
            {practices.map((p, idx) => {
              const active = p.id === activePractice.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPracticeId(p.id)}
                  aria-pressed={active}
                  className={`group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-200 ${
                    active ? 'text-forest' : 'text-charcoal-soft hover:text-forest'
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest2 tabular-nums text-sage-deep">
                      {String(idx + 1).padStart(2, '0')} · {p.sanskrit}
                    </p>
                    <p
                      className={`mt-2 font-display text-3xl transition-all duration-200 ${
                        active ? 'italic text-forest' : 'text-charcoal group-hover:text-forest'
                      }`}
                    >
                      {p.name}
                    </p>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-charcoal-soft">
                      {p.short}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className={`mt-8 shrink-0 transition-all duration-200 ${
                      active
                        ? 'translate-x-0 text-forest opacity-100'
                        : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Practice Editorial Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePractice.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: reduced ? 0.01 : 0.35, ease: LUXURY_EASE }}
              className="border border-forest/10 bg-ivory-soft p-6 md:p-10"
            >
              <ImageBlock
                src={activePractice.image}
                alt={activePractice.name}
                ratio="aspect-[16/10]"
              />
              <div className="mt-8">
                <p className="eyebrow text-sage-deep">
                  {activePractice.duration} · {activePractice.level} · {activePractice.formats.join(' / ')}
                </p>
                <h3 className="mt-3 font-display text-3xl text-forest md:text-4xl">
                  {activePractice.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-soft md:text-base">
                  {activePractice.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-forest/10 pt-6">
                  {activePractice.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-sm text-charcoal-soft">
                      <Check size={15} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.75} />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-4">
                  <ActionButton href={`/book?practice=${encodeURIComponent(activePractice.name)}`}>
                    Enquire Now <ArrowRight size={14} />
                  </ActionButton>
                  <ActionButton variant="outline" href={`/practices#${activePractice.id}`}>
                    Full Details
                  </ActionButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── 5. Philosophy & Full-Width Photographic Transition ─ */}
      <section className="relative overflow-hidden bg-ivory-deep grain">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="grid items-center gap-14 md:grid-cols-[1.05fr_1fr] md:gap-20">
            <Reveal>
              <SectionLabel>Philosophy</SectionLabel>
              <blockquote className="mt-6 font-display text-3xl font-medium italic leading-snug text-forest md:text-5xl">
                “{philosophy.quote}”
              </blockquote>
              {philosophy.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft"
                >
                  {paragraph}
                </p>
              ))}
              <div className="mt-10">
                <ActionButton href="/about" variant="outline">
                  Teaching Approach <ArrowUpRight size={14} />
                </ActionButton>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <ImageBlock
                src={philosophy.image}
                alt="Minimalist stone and timber yoga sanctuary overlooking Himalayan pines"
                ratio="aspect-[3/4]"
                className="md:ml-auto md:max-w-md"
              />
            </Reveal>
          </div>
        </div>

        {/* Full-Width Parallax Landscape Transition */}
        <ParallaxFrame
          src={content.journey.image}
          alt="Evening mist rising above the Ganges valley in Rishikesh"
          ratio="aspect-[16/8] md:aspect-[21/8]"
          className="w-full"
        />
      </section>

      {/* ── 6. Experiences & Programmes Showcase ─────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel>Ways to Study</SectionLabel>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-medium text-forest md:text-6xl">
                Intimate formats, online and beside the river.
              </h2>
            </div>
            <Link
              to="/experiences"
              className="group inline-flex min-h-[44px] items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest"
            >
              All experiences
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 divide-y divide-forest/10 border-y border-forest/10">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 60}>
              <Link
                to={`/experiences#${exp.id}`}
                className="group grid items-center gap-6 py-8 transition-colors duration-200 hover:bg-ivory-soft md:grid-cols-[0.6fr_1.4fr_1.6fr_auto] md:px-4"
              >
                <span className="text-[11px] font-semibold uppercase tracking-widest2 tabular-nums text-sage-deep">
                  {String(idx + 1).padStart(2, '0')} · {exp.format}
                </span>
                <h3 className="font-display text-3xl text-forest transition-transform duration-300 group-hover:translate-x-1">
                  {exp.name}
                </h3>
                <p className="text-sm leading-relaxed text-charcoal-soft">{exp.short}</p>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest">
                  Explore <ArrowRight size={13} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── 7. Dynamic Weekly Class Schedule ─────────────────── */}
      <Schedule />

      <DailyRitual />

      {/* ── 8. Guided Breathwork & Discovery Studio ──────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionLabel>Experience Now</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
              Begin with two quiet minutes of breath.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-soft">
              Before reading schedules or choosing a programme, slow the breath down. This simple
              pranayama pace is where most of Vignesh’s sessions open.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ActionButton href="/practices#studio" variant="outline">
                Open Full Breath &amp; Stillness Studio
              </ActionButton>
              <ActionButton href="/book#quiz" variant="ghost">
                Take Practice Quiz <ArrowRight size={14} />
              </ActionButton>
            </div>

            {/* Latest Journal Preview Links */}
            <div className="mt-12 border-t border-forest/10 pt-8">
              <p className="eyebrow text-sage-deep">From the Journal</p>
              <ul className="mt-4 space-y-3">
                {journal.slice(0, 2).map((article) => (
                  <li key={article.slug}>
                    <Link
                      to={`/journal/${article.slug}`}
                      className="group flex items-baseline justify-between gap-4 py-1 text-sm text-charcoal transition-colors hover:text-forest"
                    >
                      <span className="font-display text-xl text-forest group-hover:underline">
                        {article.title}
                      </span>
                      <span className="shrink-0 text-[11px] uppercase tracking-widest2 text-charcoal-soft">
                        {article.readingTime}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden bg-forest p-8 grain md:p-12">
              <div className="relative z-10">
                <BreathingTool compact />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 9. Closing Booking Invitation ────────────────────── */}
      <section className="border-t border-forest/10 bg-ivory-deep grain">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center md:py-36">
          <Reveal>
            <SectionLabel>Begin Practice</SectionLabel>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-medium text-forest md:text-7xl">
              Step onto the mat, wherever you are in the world.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-charcoal-soft">
              Private one-to-one sessions, live online classes and in-person practice in Rishikesh —
              always beginning with a personal conversation.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <ActionButton href="/book">
                Begin Session Enquiry <ArrowRight size={14} />
              </ActionButton>
              <ActionButton variant="outline" href="/contact">
                Write to Vignesh
              </ActionButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
