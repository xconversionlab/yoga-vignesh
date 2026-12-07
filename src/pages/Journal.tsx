import { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, Search, X } from 'lucide-react';
import {
  Reveal,
  SectionLabel,
  ActionButton,
  PageHero,
  ImageBlock,
  ShareLinkButton,
} from '@/components/ui';
import { content } from '@/content';
import { formatArticleDate } from '@/lib/time';
import usePageMeta from '@/hooks/usePageMeta';

export function JournalIndex() {
  usePageMeta();
  const articles = content.journal;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catMatch = selectedCategory === 'All' || a.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.body.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [articles, selectedCategory, query]);

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes on practice."
        intro="Occasional essays on yoga, breath and ordinary discipline — written beside the Ganges in Rishikesh."
        image={articles[0]?.image ?? content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        {/* Category Filters & Search */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-forest/10 pb-8 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter essays by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                  className={`min-h-[40px] border px-4 py-2 text-[11px] font-semibold uppercase tracking-widest2 transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'border-forest bg-forest text-ivory'
                      : 'border-forest/20 text-charcoal-soft hover:border-forest hover:text-forest'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="journal-search" className="sr-only">
                Search essays
              </label>
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-soft"
              />
              <input
                id="journal-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search essays..."
                className="min-h-[42px] w-full border border-forest/20 bg-ivory-soft pl-10 pr-9 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:border-forest focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-charcoal-soft hover:text-forest"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-forest">No essays match your search.</p>
            <p className="mt-3 text-sm text-charcoal-soft">
              Try a different keyword or return to all categories.
            </p>
            <div className="mt-8">
              <ActionButton
                variant="outline"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
              >
                Reset Filters
              </ActionButton>
            </div>
          </div>
        ) : (
          <div className="mt-14 grid gap-14 md:grid-cols-2">
            {filtered.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 2) * 100} className={i % 2 === 1 ? 'md:mt-16' : ''}>
                <article>
                  <Link to={`/journal/${a.slug}`} className="group block">
                    <ImageBlock src={a.image} alt={a.title} ratio="aspect-[16/10]" />
                    <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep">
                      <span>{a.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={11} aria-hidden="true" /> {a.readingTime}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formatArticleDate(a.date)}</span>
                    </div>
                    <h2 className="mt-3 font-display text-3xl text-forest transition-colors duration-300 group-hover:text-forest-pale md:text-4xl">
                      {a.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-charcoal-soft">{a.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest">
                      Read Essay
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
        )}
      </section>
    </>
  );
}

export function JournalArticlePage() {
  const { slug } = useParams();
  const article = content.journal.find((a) => a.slug === slug);
  const articleRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start start', 'end end'],
  });

  usePageMeta(
    article
      ? {
          customMeta: {
            title: `${article.title} — Vignesh Journal`,
            description: article.excerpt,
            type: 'article',
          },
          articleSchema: {
            title: article.title,
            description: article.excerpt,
            datePublished: article.date,
          },
        }
      : undefined,
  );

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-48 text-center">
        <h1 className="font-display text-5xl text-forest">This essay could not be found.</h1>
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
      {/* Article Reading Progress Indicator */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed inset-x-0 top-16 z-40 h-0.5 origin-left bg-forest lg:top-20"
        />
      )}

      <PageHero
        eyebrow={`${article.category} · ${article.readingTime}`}
        title={article.title}
        intro={article.excerpt}
        image={article.image}
      />

      <article ref={articleRef} className="mx-auto max-w-2xl px-6 py-20 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest/10 pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep">
              Published {formatArticleDate(article.date)} · {article.readingTime}
            </p>
            <ShareLinkButton url={`/journal/${article.slug}`} label="Share Essay" />
          </div>

          <div className="mt-10 space-y-8">
            {article.body.map((p) => (
              <p key={p.slice(0, 24)} className="text-lg leading-[1.85] text-charcoal-soft">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-forest/10 pt-10">
            <div>
              <SectionLabel>Written by</SectionLabel>
              <p className="mt-2 font-display text-2xl text-forest">Vignesh</p>
              <p className="mt-1 text-sm text-charcoal-soft">
                {content.instructor.role} · {content.instructor.location}
              </p>
            </div>
            <ActionButton href="/book" variant="outline">
              Practice With Vignesh <ArrowRight size={14} />
            </ActionButton>
          </div>
        </Reveal>
      </article>

      {others.length > 0 && (
        <section className="border-t border-forest/10 bg-ivory-deep grain">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <SectionLabel>Continue Reading</SectionLabel>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {others.map((a, i) => (
                <Reveal key={a.slug} delay={i * 100}>
                  <Link
                    to={`/journal/${a.slug}`}
                    className="group grid gap-6 sm:grid-cols-[1fr_1.4fr]"
                  >
                    <ImageBlock src={a.image} alt={a.title} ratio="aspect-square" />
                    <div className="self-center">
                      <p className="eyebrow text-sage-deep">
                        {a.category} · {a.readingTime}
                      </p>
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
