import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  MessageCircle,
  Mail,
  RotateCcw,
  Sparkles,
  Wind,
} from 'lucide-react';
import { Reveal, SectionLabel, PageHero, ActionButton } from '@/components/ui';
import BreathingTool from '@/components/BreathingTool';
import { content } from '@/content';
import {
  submitEnquiry,
  availableChannels,
  hasBookingChannel,
  type BookingDetails,
} from '@/lib/booking';
import { TIMEZONE_OPTIONS, localTimezone } from '@/lib/time';
import usePageMeta from '@/hooks/usePageMeta';

const inputCls =
  'w-full border border-forest/20 bg-ivory-soft px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal-soft/40 transition-colors duration-300 focus:border-forest focus:outline-none';

const labelCls = 'block text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep mb-2';

type QuizState =
  | { phase: 'idle' }
  | { phase: 'question'; index: number; scores: Record<string, number> }
  | { phase: 'result'; scores: Record<string, number> };

export default function Book() {
  usePageMeta();
  const [params] = useSearchParams();
  const channels = useMemo(availableChannels, []);

  const [practice, setPractice] = useState(params.get('practice') ?? content.practices[0]?.name ?? '');
  const [format, setFormat] = useState<'Online' | 'In person'>('Online');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [timezone, setTimezone] = useState(localTimezone());
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const exp = params.get('experience');
    if (exp) setMessage(`I am interested in: ${exp}.`);
  }, [params]);

  if (!hasBookingChannel()) {
    return (
      <>
        <PageHero
          eyebrow="Book a Session"
          title="Booking opens soon."
          image={content.hero.image}
        />
        <section className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
          <p className="mx-auto max-w-xl text-charcoal-soft">
            Online booking is not configured yet. Please check back shortly, or explore the
            practices and journal in the meantime.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <ActionButton href="/practices" variant="outline">
              Explore Practices
            </ActionButton>
            <ActionButton href="/contact" variant="outline">
              Contact
            </ActionButton>
          </div>
        </section>
      </>
    );
  }

  const details: BookingDetails = { practice, format, date, time, timezone, name, message };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!practice || !date || !time) {
      setError('Please choose a practice, date and time.');
      return;
    }
    const result = submitEnquiry(details, channels[0]);
    if ('error' in result) {
      setError(result.error);
      return;
    }
    window.open(result.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageHero
        eyebrow="Book a Session"
        title="Begin with an enquiry."
        intro="Choose your practice and preferred time. Submitting this form sends your request to Vignesh directly — he replies personally to confirm."
        image={content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          {/* ── Enquiry form ───────────────────────────── */}
          <Reveal>
            <form onSubmit={handleSubmit} className="border border-forest/10 bg-ivory-soft p-8 md:p-12">
              <SectionLabel>Session Enquiry</SectionLabel>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="practice" className={labelCls}>
                    Practice
                  </label>
                  <select
                    id="practice"
                    value={practice}
                    onChange={(e) => setPractice(e.target.value)}
                    className={inputCls}
                  >
                    {content.practices.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <span className={labelCls}>Format</span>
                  <div className="grid grid-cols-2 gap-px border border-forest/20">
                    {(['Online', 'In person'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFormat(f)}
                        aria-pressed={format === f}
                        className={`px-4 py-3 text-[12px] font-semibold uppercase tracking-widest2 transition-colors duration-300 ${
                          format === f
                            ? 'bg-forest text-ivory'
                            : 'bg-ivory-soft text-charcoal-soft hover:bg-ivory-deep'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="date" className={labelCls}>
                    Preferred date
                  </label>
                  <input
                    id="date"
                    type="date"
                    value={date}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => setDate(e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="time" className={labelCls}>
                    Preferred time
                  </label>
                  <input
                    id="time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={inputCls}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="tz" className={labelCls}>
                    Your timezone
                  </label>
                  <select
                    id="tz"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className={inputCls}
                  >
                    {TIMEZONE_OPTIONS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="name" className={labelCls}>
                    Name <span className="normal-case text-charcoal-soft/50">(optional)</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputCls}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="msg" className={labelCls}>
                    Message <span className="normal-case text-charcoal-soft/50">(optional)</span>
                  </label>
                  <textarea
                    id="msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Experience level, injuries, anything else worth knowing."
                    className={inputCls}
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-6 border-l-2 border-clay bg-clay/10 px-4 py-3 text-sm text-charcoal">
                  {error}
                </p>
              )}

              <p className="mt-8 flex items-start gap-3 border-l-2 border-sage bg-ivory-deep px-4 py-3 text-xs leading-relaxed text-charcoal-soft">
                <Sparkles size={14} className="mt-0.5 shrink-0 text-sage-deep" />
                This sends an enquiry only. A session is confirmed once Vignesh replies and you
                agree on a time — it is not an automatic reservation.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <ActionButton type="submit">
                  {channels[0] === 'email' ? (
                    <>
                      <Mail size={14} /> Send Email Enquiry
                    </>
                  ) : (
                    <>
                      <MessageCircle size={14} /> Send WhatsApp Enquiry
                    </>
                  )}
                </ActionButton>
              </div>
            </form>
          </Reveal>

          {/* ── Side column: schedule + breathing ──────── */}
          <div className="space-y-16">
            <Reveal delay={120}>
              <div className="border border-forest/10 bg-ivory-deep p-8 md:p-10">
                <div className="flex items-center gap-3">
                  <Clock size={16} strokeWidth={1.5} className="text-sage-deep" />
                  <h2 className="font-display text-2xl text-forest">This Week's Classes</h2>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-soft">
                  Group classes in {content.schedule.timezoneLabel}. Converted to your local time
                  on the schedule page.
                </p>
                <ul className="mt-6 space-y-3">
                  {content.schedule.classes
                    .filter((c) => c.active)
                    .slice(0, 4)
                    .map((c) => (
                      <li
                        key={c.id}
                        className="flex items-center justify-between border-b border-forest/10 pb-3 text-sm"
                      >
                        <span className="text-charcoal">{c.name}</span>
                        <span className="text-charcoal-soft">{c.time}</span>
                      </li>
                    ))}
                </ul>
                <div className="mt-6">
                  <ActionButton href="/#schedule" variant="ghost" className="px-0">
                    Full schedule <ArrowRight size={14} />
                  </ActionButton>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative overflow-hidden bg-forest p-8 text-ivory grain md:p-10">
                <div className="flex items-center gap-3">
                  <Wind size={16} strokeWidth={1.5} className="text-sage-light" />
                  <h2 className="font-display text-2xl">Try a breath first</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                  A short guided breathing practice — the same one used at the start of sessions.
                </p>
                <div className="mt-8">
                  <ActionButton
                    variant="light"
                    href="/book#breathing"
                    onClick={() =>
                      document.getElementById('breathing')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    Open the breathing tool
                  </ActionButton>
                </div>
                <div id="breathing" className="mt-10 scroll-mt-28">
                  <BreathingTool />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Recommendation quiz ────────────────────────── */}
      <section id="quiz" className="scroll-mt-20 bg-ivory-deep grain">
        <div className="mx-auto max-w-3xl px-6 py-24 md:py-32">
          <Reveal>
            <div className="text-center">
              <SectionLabel>Practice Quiz</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
                Not sure which practice suits you?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-charcoal-soft">
                Three quiet questions. A considered suggestion at the end.
              </p>
            </div>
            <Quiz />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Quiz() {
  const [state, setState] = useState<QuizState>({ phase: 'idle' });
  const questions = content.quiz;

  const answer = (scores: Record<string, number>, weight: Record<string, number>) => {
    const next = { ...scores };
    for (const [k, v] of Object.entries(weight)) next[k] = (next[k] ?? 0) + v;
    const index = state.phase === 'question' ? state.index + 1 : 0;
    if (index >= questions.length) setState({ phase: 'result', scores: next });
    else setState({ phase: 'question', index, scores: next });
  };

  const winner = (() => {
    if (state.phase !== 'result') return null;
    const entries = Object.entries(state.scores).sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] ?? null;
  })();

  const best = content.practices.find((p) => p.id === winner);

  if (state.phase === 'idle') {
    return (
      <div className="mt-12 text-center">
        <ActionButton onClick={() => setState({ phase: 'question', index: 0, scores: {} })}>
          Begin <ArrowRight size={14} />
        </ActionButton>
      </div>
    );
  }

  if (state.phase === 'result' && best) {
    return (
      <div className="mt-12 border border-forest/15 bg-ivory p-8 text-center md:p-12">
        <p className="eyebrow text-sage-deep">A suggestion</p>
        <h3 className="mt-4 font-display text-4xl text-forest">{best.name}</h3>
        <p className="mx-auto mt-4 max-w-md text-charcoal-soft">{best.short}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ActionButton href={`/practices#${best.id}`}>Explore this practice</ActionButton>
          <ActionButton
            variant="outline"
            onClick={() => setState({ phase: 'idle' })}
          >
            <RotateCcw size={14} /> Start over
          </ActionButton>
        </div>
      </div>
    );
  }

  if (state.phase === 'question') {
    const q = questions[state.index];
    return (
      <div className="mt-12">
        <div className="flex items-center justify-center gap-2" aria-hidden="true">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`h-1 w-10 transition-colors duration-300 ${
                i <= state.index ? 'bg-forest' : 'bg-forest/20'
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-center text-[11px] uppercase tracking-widest2 text-sage-deep">
          Question {state.index + 1} of {questions.length}
        </p>
        <h3 className="mt-6 text-center font-display text-3xl text-forest md:text-4xl">
          {q.question}
        </h3>
        <div className="mx-auto mt-8 max-w-lg space-y-3">
          {q.options.map((o) => (
            <button
              key={o.label}
              onClick={() => answer(state.phase === 'question' ? state.scores : {}, o.weight)}
              className="group w-full border border-forest/15 bg-ivory px-6 py-4 text-left text-sm text-charcoal transition-all duration-300 hover:border-forest hover:bg-forest hover:text-ivory"
            >
              <span className="flex items-center justify-between">
                {o.label}
                <ArrowRight
                  size={14}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
