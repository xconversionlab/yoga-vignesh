import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Mail,
  MessageCircle,
  Wind,
} from 'lucide-react';
import {
  Reveal,
  SectionLabel,
  PageHero,
  ActionButton,
} from '@/components/ui';
import { LUXURY_EASE } from '@/lib/motion';
import BreathingTool from '@/components/BreathingTool';
import PracticeQuiz from '@/components/PracticeQuiz';
import { content } from '@/content';
import {
  composeEnquiryText,
  buildChannelUrl,
  availableChannels,
  hasBookingChannel,
  type BookingDetails,
} from '@/lib/booking';
import { TIMEZONE_OPTIONS, localTimezone } from '@/lib/time';
import usePageMeta from '@/hooks/usePageMeta';

const inputCls =
  'w-full min-h-[46px] border border-forest/20 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/50 transition-colors duration-200 focus:border-forest focus:outline-none';

const labelCls = 'block text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep mb-2';

const EXPERIENCE_LEVELS = [
  'New to yoga or meditation',
  'Occasional practice',
  'Regular practitioner',
];

const STEPS = [
  { id: 1, label: 'Practice' },
  { id: 2, label: 'Schedule' },
  { id: 3, label: 'Details' },
  { id: 4, label: 'Review' },
];

export default function Book() {
  usePageMeta();
  const [params] = useSearchParams();
  const reduced = useReducedMotion();
  const channels = useMemo(availableChannels, []);
  const detectedTz = useMemo(localTimezone, []);

  const timezoneList = useMemo(() => {
    if (TIMEZONE_OPTIONS.some((t) => t.value === detectedTz)) return TIMEZONE_OPTIONS;
    return [
      { value: detectedTz, label: `Local (${detectedTz.replace(/_/g, ' ')})` },
      ...TIMEZONE_OPTIONS,
    ];
  }, [detectedTz]);

  const [step, setStep] = useState(1);
  const [practice, setPractice] = useState(
    params.get('practice') ?? content.practices[0]?.name ?? 'Yoga Asana',
  );
  const [format, setFormat] = useState<'Online' | 'In person'>('Online');
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState(params.get('time') ?? '07:00');
  const [timezone, setTimezone] = useState(detectedTz);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const p = params.get('practice');
    if (p && content.practices.some((item) => item.name === p)) {
      setPractice(p);
    }
    const exp = params.get('experience');
    if (exp) {
      setMessage((prev) => (prev ? prev : `Interested in: ${exp}.`));
      if (exp.toLowerCase().includes('rishikesh') || exp.toLowerCase().includes('immersion')) {
        setFormat('In person');
      }
    }
    const t = params.get('time');
    if (t) setTime(t);
  }, [params]);

  const details: BookingDetails = useMemo(
    () => ({
      practice,
      format,
      experienceLevel,
      date,
      time,
      timezone,
      name,
      email,
      message,
    }),
    [practice, format, experienceLevel, date, time, timezone, name, email, message],
  );

  const composedText = useMemo(() => composeEnquiryText(details), [details]);

  const validateAndNext = () => {
    setError(null);
    if (step === 2 && !date) {
      setError('Please select a preferred date (or any tentative date you have in mind).');
      return;
    }
    if (step === 3 && email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address, or leave it blank.');
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(composedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappRes = buildChannelUrl(details, 'whatsapp');
  const emailRes = buildChannelUrl(details, 'email');

  return (
    <>
      <PageHero
        eyebrow="Session Enquiry"
        title="Begin with a conversation."
        intro="Choose your practice, format and preferred timezone window. Every enquiry is reviewed personally by Vignesh — nothing is booked or charged automatically."
        image={content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          {/* Multi-Step Session Enquiry Builder */}
          <Reveal>
            <div className="border border-forest/15 bg-ivory-soft p-6 md:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest/10 pb-6">
                <SectionLabel>Enquiry Builder</SectionLabel>
                <p className="text-[11px] font-semibold uppercase tracking-widest2 tabular-nums text-sage-deep">
                  Step {step} of {STEPS.length}
                </p>
              </div>

              {/* Step Indicator */}
              <nav aria-label="Booking steps" className="mt-6 grid grid-cols-4 gap-2">
                {STEPS.map((s) => {
                  const active = step === s.id;
                  const done = step > s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setError(null);
                        if (s.id < step) setStep(s.id);
                      }}
                      disabled={s.id > step}
                      className={`border-b-2 pb-2.5 text-left transition-colors ${
                        active
                          ? 'border-forest text-forest'
                          : done
                            ? 'border-sage-deep text-charcoal-soft hover:text-forest'
                            : 'border-forest/15 text-charcoal-soft/50 cursor-not-allowed'
                      }`}
                    >
                      <span className="block text-[10px] font-semibold uppercase tracking-widest2 tabular-nums">
                        0{s.id}
                      </span>
                      <span className="mt-0.5 block text-xs font-medium">{s.label}</span>
                    </button>
                  );
                })}
              </nav>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: reduced ? 0.01 : 0.25, ease: LUXURY_EASE }}
                    className="mt-8 space-y-7"
                  >
                    <div>
                      <label htmlFor="practice" className={labelCls}>
                        Choose a Practice
                      </label>
                      <select
                        id="practice"
                        value={practice}
                        onChange={(e) => setPractice(e.target.value)}
                        className={inputCls}
                      >
                        {content.practices.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name} — {p.duration}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className={labelCls}>Session Format</span>
                      <div className="grid grid-cols-2 gap-3">
                        {(
                          [
                            { id: 'Online', desc: 'Live video · Anywhere' },
                            { id: 'In person', desc: 'Rishikesh, India' },
                          ] as const
                        ).map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setFormat(f.id)}
                            aria-pressed={format === f.id}
                            className={`min-h-[64px] border px-4 py-3 text-left transition-colors duration-200 ${
                              format === f.id
                                ? 'border-forest bg-forest text-ivory'
                                : 'border-forest/20 bg-ivory text-charcoal hover:border-forest'
                            }`}
                          >
                            <span className="block text-[11px] font-semibold uppercase tracking-widest2">
                              {f.id}
                            </span>
                            <span
                              className={`mt-1 block text-xs ${
                                format === f.id ? 'text-ivory/80' : 'text-charcoal-soft'
                              }`}
                            >
                              {f.desc}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className={labelCls}>Experience Level</span>
                      <div className="space-y-2">
                        {EXPERIENCE_LEVELS.map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setExperienceLevel(lvl)}
                            aria-pressed={experienceLevel === lvl}
                            className={`flex min-h-[46px] w-full items-center justify-between border px-4 py-3 text-left text-sm transition-colors ${
                              experienceLevel === lvl
                                ? 'border-forest bg-forest/5 font-medium text-forest'
                                : 'border-forest/15 bg-ivory text-charcoal-soft hover:border-forest/40'
                            }`}
                          >
                            <span>{lvl}</span>
                            {experienceLevel === lvl && <Check size={14} className="text-forest" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: reduced ? 0.01 : 0.25, ease: LUXURY_EASE }}
                    className="mt-8 space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="date" className={labelCls}>
                          Preferred Date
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
                          Preferred Time
                        </label>
                        <input
                          id="time"
                          type="time"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="tz" className={labelCls}>
                        Your Timezone
                      </label>
                      <select
                        id="tz"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className={inputCls}
                      >
                        {timezoneList.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                      <p className="mt-2 text-xs text-charcoal-soft">
                        Detected automatically from your device. Times will be aligned with Rishikesh
                        (IST, GMT+5:30).
                      </p>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: reduced ? 0.01 : 0.25, ease: LUXURY_EASE }}
                    className="mt-8 space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelCls}>
                          Your Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className={inputCls}
                          autoComplete="name"
                        />
                      </div>
                      <div>
                        <label htmlFor="reply-email" className={labelCls}>
                          Reply Email <span className="normal-case text-charcoal-soft/60">(optional)</span>
                        </label>
                        <input
                          id="reply-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className={inputCls}
                          autoComplete="email"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="msg" className={labelCls}>
                        Intentions, Injuries or Notes
                      </label>
                      <textarea
                        id="msg"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share what brings you to practice, any injuries or questions."
                        className={inputCls}
                      />
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: reduced ? 0.01 : 0.25, ease: LUXURY_EASE }}
                    className="mt-8 space-y-6"
                  >
                    <div className="border border-forest/15 bg-ivory p-5">
                      <p className="eyebrow text-sage-deep">Enquiry Summary</p>
                      <pre className="mt-3 whitespace-pre-wrap font-body text-sm leading-relaxed text-charcoal">
                        {composedText}
                      </pre>
                    </div>

                    {!hasBookingChannel() && (
                      <div className="border border-forest/15 bg-ivory p-4 text-xs leading-relaxed text-charcoal-soft">
                        Direct WhatsApp and email delivery channels are awaiting Vignesh’s verified
                        contact details in <code className="text-forest">src/content.ts</code>. You
                        can copy your formatted enquiry below and send it once published.
                      </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                      {channels.includes('whatsapp') && 'url' in whatsappRes && (
                        <ActionButton href={whatsappRes.url} external>
                          <MessageCircle size={14} /> Open in WhatsApp
                        </ActionButton>
                      )}
                      {channels.includes('email') && 'url' in emailRes && (
                        <ActionButton href={emailRes.url} external variant="outline">
                          <Mail size={14} /> Open Email Draft
                        </ActionButton>
                      )}
                      <button
                        type="button"
                        onClick={copySummary}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-forest/30 bg-ivory px-5 py-3 text-[11px] font-semibold uppercase tracking-widest2 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory whitespace-nowrap"
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? 'Copied Enquiry' : 'Copy Enquiry Text'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {error && (
                <p
                  role="alert"
                  className="mt-6 border border-clay/50 bg-clay/10 px-4 py-3 text-sm text-charcoal"
                >
                  {error}
                </p>
              )}

              {/* Wizard Navigation Footer */}
              <div className="mt-10 flex items-center justify-between border-t border-forest/10 pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep((s) => s - 1);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-charcoal-soft hover:text-forest"
                  >
                    <ArrowLeft size={13} /> Previous
                  </button>
                ) : (
                  <span className="text-xs text-charcoal-soft">
                    No automatic charge or reservation
                  </span>
                )}

                {step < 4 && (
                  <ActionButton onClick={validateAndNext}>
                    Continue <ArrowRight size={14} />
                  </ActionButton>
                )}
              </div>
            </div>
          </Reveal>

          {/* Side Column: Weekly Schedule + Breathwork */}
          <div className="space-y-10">
            <Reveal delay={100}>
              <div className="border border-forest/10 bg-ivory-deep p-8">
                <div className="flex items-center gap-3">
                  <Clock size={16} strokeWidth={1.5} className="text-sage-deep" aria-hidden="true" />
                  <h2 className="font-display text-2xl text-forest">Group Class Rhythm</h2>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-soft">
                  Originating in {content.schedule.timezoneLabel}. View all classes converted to
                  your city on the schedule grid.
                </p>
                <ul className="mt-6 divide-y divide-forest/10 border-t border-forest/10">
                  {content.schedule.classes
                    .filter((c) => c.active)
                    .slice(0, 4)
                    .map((c) => (
                      <li
                        key={c.id}
                        className="flex items-center justify-between gap-4 py-3 text-sm"
                      >
                        <span className="text-charcoal">{c.name}</span>
                        <span className="tabular-nums text-charcoal-soft">{c.time} IST</span>
                      </li>
                    ))}
                </ul>
                <div className="mt-6">
                  <ActionButton href="/#schedule" variant="outline" className="w-full">
                    Convert to Local Time <ArrowRight size={14} />
                  </ActionButton>
                </div>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="relative overflow-hidden bg-forest p-8 text-ivory grain">
                <div className="relative z-10">
                  <div className="flex items-center gap-3">
                    <Wind size={16} strokeWidth={1.5} className="text-sage-light" aria-hidden="true" />
                    <h2 className="font-display text-2xl">Pause for a Breath</h2>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ivory/75">
                    Settle into a slow breathing cadence before choosing your session.
                  </p>
                  <div className="mt-6">
                    <BreathingTool compact />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Practice Recommendation Quiz */}
      <section id="quiz" className="scroll-mt-20 border-t border-forest/10 bg-ivory-deep grain">
        <div className="mx-auto max-w-3xl px-6 py-24 md:py-32">
          <Reveal>
            <div className="text-center">
              <SectionLabel>Practice Discovery</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
                Not sure which practice suits you?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal-soft">
                Three quiet questions to clarify where to begin.
              </p>
            </div>
            <PracticeQuiz />
          </Reveal>
        </div>
      </section>
    </>
  );
}
