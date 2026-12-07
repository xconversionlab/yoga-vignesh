import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock3, Moon, Sun, Wind } from 'lucide-react';
import { ActionButton, Reveal, SectionLabel } from '@/components/ui';
import { LUXURY_EASE } from '@/lib/motion';

const rituals = [
  { title: 'Find a quieter pace.', label: 'Breath', Icon: Wind, description: 'Make space for a few unhurried, comfortable breaths. Follow the rhythm only as long as it feels natural.', href: '/practices?studio=breathwork#studio', action: 'Enter the breathing studio', number: '01' },
  { title: 'Make room for stillness.', label: 'Stillness', Icon: Moon, description: 'Set aside a few minutes to sit comfortably, notice the present moment and return your attention when it wanders.', href: '/practices?studio=meditation#studio', action: 'Open the stillness timer', number: '02' },
  { title: 'Move with intention.', label: 'Movement', Icon: Sun, description: 'Explore the foundations of mindful movement and discover a practice suited to your experience and preferences.', href: '/practices#yoga', action: 'Explore mindful movement', number: '03' },
];

const indiaClock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

export default function DailyRitual() {
  const [selected, setSelected] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const reduced = useReducedMotion();
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(interval);
  }, []);
  const active = rituals[selected];
  return (
    <section id="ritual" className="relative isolate overflow-hidden bg-[#eae5d9] text-forest">
      <div aria-hidden="true" className="ritual-contours absolute inset-0 -z-10 opacity-50" />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[.9fr_1.1fr] md:items-center md:gap-16 md:py-28">
        <Reveal>
          <SectionLabel>Your daily ritual</SectionLabel>
          <h2 className="mt-4 font-display text-5xl md:text-6xl">A little space for yourself.</h2>
          <p className="mt-5 max-w-md text-charcoal-soft">Start wherever you are. Choose what you need today and find a gentle entry point into practice.</p>
          <div className="mt-9 inline-flex items-center gap-3 border-t border-forest/20 pt-5 text-sm">
            <Clock3 size={17} strokeWidth={1.5} />
            <span><span className="block text-[10px] uppercase tracking-widest2 text-charcoal-soft">Rishikesh now</span><time className="font-display text-2xl tabular-nums">{indiaClock.format(now)} IST</time></span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="border border-forest/20 bg-ivory/90 p-5 shadow-[0_24px_70px_-40px_#183c3266] sm:p-8">
            <div role="group" aria-label="Choose your daily ritual" className="grid grid-cols-3 gap-1 border-b border-forest/15 pb-4">
              {rituals.map((r, index) => (
                <button key={r.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className={`flex min-h-14 flex-col items-center justify-center gap-2 px-1 py-2 text-[10px] font-semibold uppercase tracking-widest transition-colors ${selected === index ? 'bg-forest text-ivory' : 'text-forest hover:bg-forest/10'}`}>
                  <r.Icon size={20} strokeWidth={1.5} />{r.label}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active.label} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 1 } : { opacity: 0, y: -5 }} transition={{ duration: reduced ? 0 : .3, ease: LUXURY_EASE }} className="pt-6">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-sage-deep">Ritual / {active.number}</span>
                  <active.Icon size={38} strokeWidth={1} className="text-sage-deep" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-3xl sm:text-4xl">{active.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-relaxed text-charcoal-soft">{active.description}</p>
                <ActionButton href={active.href} className="mt-5 w-full sm:w-auto">{active.action} <ArrowUpRight size={15} className="shrink-0" /></ActionButton>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
