import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mountain, Wind, Flower2, Compass } from 'lucide-react';
import { Reveal, SectionLabel, ActionButton, ImageBlock } from '@/components/ui';
import { content } from '@/content';
import usePageMeta from '@/hooks/usePageMeta';

const practiceIcons = [Mountain, Flower2, Wind, Compass];

export default function Home() {
  usePageMeta();
  const { hero, instructor, philosophy, practices } = content;

  return (
    <>
      {/* ── Cinematic hero ─────────────────────────────── */}
      <section className="relative flex min-h-screen items-end overflow-hidden grain">
        <img
          src={hero.image}
          alt="Yoga practice at sunrise in the Himalayas"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/40 to-forest-deep/30" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-40 md:pb-32">
          <Reveal>
            <p className="eyebrow text-sage-light">{hero.eyebrow}</p>
          </Reveal>
          <Reveal delay={150}>
            <h1 className="mt-6 max-w-4xl whitespace-pre-line font-display text-6xl font-medium text-ivory md:text-8xl">
              {hero.headline}
            </h1>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
              {hero.subline}
            </p>
          </Reveal>
          <Reveal delay={450}>
            <div className="mt-10 flex flex-wrap gap-4">
              <ActionButton variant="light" href={hero.ctaPrimary.href}>
                {hero.ctaPrimary.label} <ArrowRight size={14} />
              </ActionButton>
              <ActionButton
                variant="ghost"
                href={hero.ctaSecondary.href}
                className="text-ivory/90 hover:text-ivory"
              >
                {hero.ctaSecondary.label}
              </ActionButton>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-8 right-8 z-10 hidden md:block">
          <p className="text-[10px] uppercase tracking-widest3 text-ivory/50 [writing-mode:vertical-rl]">
            Scroll
          </p>
        </div>
      </section>

      {/* ── Instructor introduction ────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <ImageBlock
              src={instructor.portrait}
              alt="Portrait of Vignesh practicing yoga"
              ratio="aspect-[4/5]"
            />
          </Reveal>
          <div>
            <Reveal>
              <SectionLabel>The Instructor</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-6xl">
                {instructor.name}
              </h2>
              <p className="mt-3 text-sm uppercase tracking-widest2 text-sage-deep">
                {instructor.role}
              </p>
              <p className="mt-8 max-w-md text-base leading-relaxed text-charcoal-soft md:text-lg">
                {instructor.shortBio}
              </p>
              <div className="mt-10">
                <ActionButton variant="outline" href="/about">
                  The Journey <ArrowUpRight size={14} />
                </ActionButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Credentials ────────────────────────────────── */}
      <section className="relative overflow-hidden bg-forest grain">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal>
            <SectionLabel light>Grounding</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium text-ivory md:text-6xl">
              Trained in the tradition. Teaching in the present.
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
        </div>
      </section>

      {/* ── Practice offerings ─────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel>The Practices</SectionLabel>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-medium text-forest md:text-6xl">
                Four doors into the same room.
              </h2>
            </div>
            <Link
              to="/practices"
              className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-widest2 text-forest"
            >
              All practices
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-px bg-forest/10 sm:grid-cols-2 lg:grid-cols-4">
          {practices.map((p, i) => {
            const Icon = practiceIcons[i % practiceIcons.length];
            return (
              <Reveal key={p.id} delay={i * 100}>
                <Link
                  to={`/practices#${p.id}`}
                  className="group flex h-full flex-col bg-ivory p-8 transition-colors duration-500 hover:bg-ivory-deep"
                >
                  <Icon size={22} strokeWidth={1.25} className="text-sage-deep" />
                  <h3 className="mt-6 font-display text-2xl text-forest">{p.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-soft">
                    {p.short}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep">
                    Explore
                    <ArrowRight
                      size={12}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── Philosophy ─────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ivory-deep grain">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-36">
          <div className="grid items-center gap-14 md:grid-cols-[1fr_1.2fr] md:gap-20">
            <Reveal className="order-2 md:order-1">
              <SectionLabel>Philosophy</SectionLabel>
              <blockquote className="mt-6 font-display text-3xl font-medium italic leading-snug text-forest md:text-5xl">
                “{philosophy.quote}”
              </blockquote>
              {philosophy.body.map((p) => (
                <p key={p.slice(0, 24)} className="mt-6 max-w-lg leading-relaxed text-charcoal-soft">
                  {p}
                </p>
              ))}
              <div className="mt-10">
                <ActionButton href="/book">
                  Book a Session <ArrowRight size={14} />
                </ActionButton>
              </div>
            </Reveal>
            <Reveal delay={150} className="order-1 md:order-2">
              <ImageBlock
                src={philosophy.image}
                alt="Meditation by the river in nature"
                ratio="aspect-[3/4] md:aspect-[4/5]"
                className="md:ml-auto md:max-w-md"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Booking CTA ────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center md:py-36">
        <Reveal>
          <SectionLabel>Begin</SectionLabel>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-medium text-forest md:text-7xl">
            The best time to begin was years ago. The second best is now.
          </h2>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <ActionButton href="/book">
              Book a Session <ArrowRight size={14} />
            </ActionButton>
            <ActionButton variant="outline" href="/experiences">
              Experiences
            </ActionButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
