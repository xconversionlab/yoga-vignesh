import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { Reveal, SectionLabel, ActionButton, PageHero, ImageBlock } from '@/components/ui';
import Schedule from '@/components/Schedule';
import { content } from '@/content';
import { formatArticleDate } from '@/lib/time';
import usePageMeta from '@/hooks/usePageMeta';

export function JournalIndex() {
  usePageMeta();
  const articles = content.journal;

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes on practice."
        intro="Occasional essays on yoga, breath and ordinary discipline — written from Rishikesh."
        image={articles[0]?.image ?? content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-14 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 2) * 120} className={i % 2 === 1 ? 'md:mt-20' : ''}>
              <article>
                <Link to={`/journal/${a.slug}`} className="group block">
                  <ImageBlock src={a.image} alt={a.title} ratio="aspect-[16/11]" />
                  <div className="mt-6 flex items-center gap-4 text-[11px] uppercase tracking-widest2 text-sage-deep">
                    <span>{a.category}</span>
                    <span aria-hidden="true" className="h-px w-6 bg-sage" />
                    <span className="flex items-center gap-1.5">
                      <Clock size={11} /> {a.readingTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl text-forest transition-colors duration-300 group-hover:text-forest-pale md:text-4xl">
                    {a.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-charcoal-soft">{a.excerpt}</p>
                  <p className="mt-4 text-xs uppercase tracking-widest2 text-charcoal-soft/60">
                    {formatArticleDate(a.date)}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest">
                    Read
                    <ArrowRight
                      size={12}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

export function JournalArticlePage() {
  const { slug } = useParams();
  const article = content.journal.find((a) => a.slug === slug);
  usePageMeta();

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-48 text-center">
        <h1 className="font-display text-5xl text-forest">This page could not be found.</h1>
        <div className="mt-10 flex justify-center">
          <ActionButton href="/journal" variant="outline">
            <ArrowLeft size={14} /> Back to the Journal
          </ActionButton>
        </div>
      </section>
    );
  }

  const others = content.journal.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`${article.category} · ${article.readingTime}`}
        title={article.title}
        intro={article.excerpt}
        image={article.image}
      />

      <article className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <Reveal>
          <p className="text-[11px] uppercase tracking-widest2 text-sage-deep">
            {formatArticleDate(article.date)}
          </p>
          <div className="mt-10 space-y-8">
            {article.body.map((p) => (
              <p key={p.slice(0, 24)} className="text-lg leading-[1.8] text-charcoal-soft">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-14 border-t border-forest/10 pt-10">
            <SectionLabel>Written by</SectionLabel>
            <p className="mt-3 font-display text-2xl text-forest">Vignesh</p>
            <p className="mt-2 text-sm text-charcoal-soft">{content.instructor.role}</p>
          </div>
        </Reveal>
      </article>

      {others.length > 0 && (
        <section className="bg-ivory-deep grain">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <SectionLabel>Continue reading</SectionLabel>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {others.map((a, i) => (
                <Reveal key={a.slug} delay={i * 120}>
                  <Link to={`/journal/${a.slug}`} className="group grid gap-6 sm:grid-cols-[1fr_1.4fr]">
                    <ImageBlock src={a.image} alt="" ratio="aspect-square" />
                    <div className="self-center">
                      <p className="eyebrow text-sage-deep">{a.category}</p>
                      <h3 className="mt-2 font-display text-2xl text-forest group-hover:text-forest-pale">
                        {a.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{a.excerpt}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
