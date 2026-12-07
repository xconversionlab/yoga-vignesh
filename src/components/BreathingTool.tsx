import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX, SlidersHorizontal } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale' | 'holdAfter' | 'complete';

interface BreathPreset {
  id: string;
  name: string;
  subtitle: string;
  inhale: number;
  hold: number;
  exhale: number;
  holdAfter: number;
}

const PRESETS: BreathPreset[] = [
  { id: 'calming', name: 'Calming Breath', subtitle: 'Extended exhale for rest', inhale: 4, hold: 2, exhale: 6, holdAfter: 0 },
  { id: 'box', name: 'Sama Vritti (Box)', subtitle: 'Even four-part rhythm', inhale: 4, hold: 4, exhale: 4, holdAfter: 4 },
  { id: 'energizing', name: 'Morning Clarity', subtitle: 'Longer inhalation for focus', inhale: 6, hold: 2, exhale: 4, holdAfter: 0 },
  { id: 'custom', name: 'Custom Ratio', subtitle: 'Set your own pace', inhale: 5, hold: 2, exhale: 7, holdAfter: 0 },
];

const SESSION_DURATIONS = [
  { label: '2 min', seconds: 120 },
  { label: '5 min', seconds: 300 },
  { label: '10 min', seconds: 600 },
  { label: 'Open', seconds: 0 },
];

function playSoftBell(freq = 432) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.25);
    osc.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    // AudioContext unavailable or blocked
  }
}

export default function BreathingTool({ compact = false }: { compact?: boolean }) {
  const reduced = useReducedMotion();
  const [presetId, setPresetId] = useState<string>('calming');
  const [customRatio, setCustomRatio] = useState({ inhale: 5, hold: 2, exhale: 7, holdAfter: 0 });
  const [showCustomControls, setShowCustomControls] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState<number>(120);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [phaseRemaining, setPhaseRemaining] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [cycles, setCycles] = useState(0);

  const phaseRef = useRef<Phase>('idle');
  const phaseRemRef = useRef<number>(0);

  const activePreset = useMemo(() => {
    if (presetId === 'custom') {
      return { ...PRESETS[3], ...customRatio };
    }
    return PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  }, [presetId, customRatio]);

  const nextPhaseAfter = useCallback(
    (current: Phase): { next: Phase; duration: number; incrementedCycle: boolean } => {
      if (current === 'inhale') {
        if (activePreset.hold > 0) return { next: 'hold', duration: activePreset.hold, incrementedCycle: false };
        return { next: 'exhale', duration: activePreset.exhale, incrementedCycle: false };
      }
      if (current === 'hold') {
        return { next: 'exhale', duration: activePreset.exhale, incrementedCycle: false };
      }
      if (current === 'exhale') {
        if (activePreset.holdAfter > 0) {
          return { next: 'holdAfter', duration: activePreset.holdAfter, incrementedCycle: false };
        }
        return { next: 'inhale', duration: activePreset.inhale, incrementedCycle: true };
      }
      return { next: 'inhale', duration: activePreset.inhale, incrementedCycle: true };
    },
    [activePreset],
  );

  const resetPractice = useCallback(() => {
    setRunning(false);
    setPhase('idle');
    phaseRef.current = 'idle';
    setPhaseRemaining(0);
    phaseRemRef.current = 0;
    setElapsedSeconds(0);
    setCycles(0);
  }, []);

  const startPractice = useCallback(() => {
    if (phaseRef.current === 'idle' || phaseRef.current === 'complete') {
      phaseRef.current = 'inhale';
      phaseRemRef.current = activePreset.inhale;
      setPhase('inhale');
      setPhaseRemaining(activePreset.inhale);
      setElapsedSeconds(0);
      setCycles(0);
      if (soundEnabled) playSoftBell(432);
    }
    setRunning(true);
  }, [activePreset.inhale, soundEnabled]);

  useEffect(() => {
    if (!running) return;

    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const nextElapsed = prev + 1;
        if (sessionSeconds > 0 && nextElapsed >= sessionSeconds) {
          setRunning(false);
          setPhase('complete');
          phaseRef.current = 'complete';
          setPhaseRemaining(0);
          phaseRemRef.current = 0;
          if (soundEnabled) playSoftBell(528);
          return sessionSeconds;
        }
        return nextElapsed;
      });

      if (phaseRemRef.current > 1) {
        phaseRemRef.current -= 1;
        setPhaseRemaining(phaseRemRef.current);
      } else {
        const { next, duration, incrementedCycle } = nextPhaseAfter(phaseRef.current);
        phaseRef.current = next;
        phaseRemRef.current = duration;
        setPhase(next);
        setPhaseRemaining(duration);
        if (incrementedCycle) setCycles((c) => c + 1);
        if (soundEnabled) {
          playSoftBell(next === 'inhale' ? 432 : next === 'exhale' ? 360 : 480);
        }
      }
    }, 1000);

    return () => window.clearInterval(id);
  }, [running, nextPhaseAfter, sessionSeconds, soundEnabled]);

  const selectPreset = (id: string) => {
    setPresetId(id);
    setShowCustomControls(id === 'custom');
    resetPractice();
  };

  const phaseLabel =
    phase === 'inhale'
      ? 'Breathe in'
      : phase === 'hold' || phase === 'holdAfter'
        ? 'Hold gently'
        : phase === 'exhale'
          ? 'Breathe out'
          : phase === 'complete'
            ? 'Stillness'
            : 'Ready';

  const targetScale =
    phase === 'inhale' || phase === 'hold'
      ? 1
      : 0.56;

  const phaseDuration =
    phase === 'inhale'
      ? activePreset.inhale
      : phase === 'exhale'
        ? activePreset.exhale
        : 0.6;

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center text-ivory">
      {/* Breathing Orb */}
      <div className={`relative flex items-center justify-center ${compact ? 'h-48 w-48' : 'h-56 w-56'}`}>
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-ivory/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full border border-ivory/10"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: running ? targetScale : 0.56 }}
          transition={{
            duration: reduced ? 0.01 : running ? phaseDuration : 0.8,
            ease: [0.37, 0, 0.63, 1],
          }}
          className="absolute inset-0 rounded-full bg-sage/25 backdrop-blur-[1px]"
        />
        <div className="relative z-10 text-center" aria-live="polite">
          <p className="font-display text-2xl font-medium text-ivory md:text-3xl">{phaseLabel}</p>
          {phase !== 'idle' && phase !== 'complete' && (
            <p className="mt-1 tabular-nums text-sm tracking-widest2 text-sage-light">
              {phaseRemaining}s
            </p>
          )}
          {phase === 'complete' && (
            <p className="mt-1 text-xs uppercase tracking-widest2 text-sage-light">
              Session complete
            </p>
          )}
        </div>
      </div>

      {/* Timer & Cycle Readout */}
      <div className="mt-5 flex items-center gap-4 text-[11px] uppercase tracking-widest2 text-ivory/75 tabular-nums">
        <span>
          {formatTimer(elapsedSeconds)}
          {sessionSeconds > 0 ? ` / ${formatTimer(sessionSeconds)}` : ''}
        </span>
        <span aria-hidden="true">·</span>
        <span>{cycles} {cycles === 1 ? 'cycle' : 'cycles'}</span>
      </div>

      {/* Primary Transport Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => (running ? setRunning(false) : startPractice())}
          className="inline-flex min-h-[44px] items-center gap-2 border border-ivory/75 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 text-ivory transition-colors duration-200 hover:bg-ivory hover:text-forest whitespace-nowrap"
          aria-label={running ? 'Pause breathing practice' : 'Start breathing practice'}
        >
          {running ? <Pause size={13} /> : <Play size={13} />}
          {running ? 'Pause' : phase === 'idle' || phase === 'complete' ? 'Begin' : 'Resume'}
        </button>

        <button
          type="button"
          onClick={resetPractice}
          className="inline-flex min-h-[44px] items-center gap-2 border border-ivory/30 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 text-ivory/80 transition-colors duration-200 hover:border-ivory/70 hover:text-ivory whitespace-nowrap"
          aria-label="Reset breathing practice"
        >
          <RotateCcw size={13} /> Reset
        </button>

        <button
          type="button"
          onClick={() => setSoundEnabled((s) => !s)}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute transition chime' : 'Enable soft transition chime'}
          className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 transition-colors duration-200 whitespace-nowrap ${
            soundEnabled
              ? 'border-sage-light bg-sage-light/15 text-ivory'
              : 'border-ivory/30 text-ivory/75 hover:border-ivory/70 hover:text-ivory'
          }`}
        >
          {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          Chime
        </button>
      </div>

      {/* Breathing Pattern Selector */}
      <div className="mt-7 w-full">
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          role="group"
          aria-label="Breathing pattern"
        >
          {PRESETS.map((p) => {
            const active = presetId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(p.id)}
                aria-pressed={active}
                className={`min-h-[42px] border px-3 py-2 text-[11px] uppercase tracking-widest2 transition-colors duration-200 whitespace-nowrap truncate ${
                  active
                    ? 'border-ivory bg-ivory text-forest font-semibold'
                    : 'border-ivory/25 text-ivory/80 hover:border-ivory/60 hover:text-ivory'
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        {/* Custom Timing Controls */}
        {showCustomControls && (
          <div className="mt-4 grid grid-cols-2 gap-3 border border-ivory/20 bg-forest-deep/40 p-4 sm:grid-cols-4">
            {(
              [
                { key: 'inhale', label: 'Inhale (s)', min: 2, max: 10 },
                { key: 'hold', label: 'Hold (s)', min: 0, max: 8 },
                { key: 'exhale', label: 'Exhale (s)', min: 2, max: 12 },
                { key: 'holdAfter', label: 'Rest (s)', min: 0, max: 6 },
              ] as const
            ).map((field) => (
              <div key={field.key}>
                <label
                  htmlFor={`breath-${field.key}`}
                  className="block text-[10px] uppercase tracking-widest2 text-sage-light"
                >
                  {field.label}
                </label>
                <div className="mt-1.5 flex items-center justify-between border border-ivory/25 px-2 py-1">
                  <button
                    type="button"
                    onClick={() => {
                      resetPractice();
                      setCustomRatio((r) => ({
                        ...r,
                        [field.key]: Math.max(field.min, r[field.key] - 1),
                      }));
                    }}
                    className="h-7 w-7 text-ivory/80 hover:text-ivory"
                    aria-label={`Decrease ${field.label}`}
                  >
                    -
                  </button>
                  <span id={`breath-${field.key}`} className="tabular-nums text-xs font-semibold">
                    {customRatio[field.key]}s
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      resetPractice();
                      setCustomRatio((r) => ({
                        ...r,
                        [field.key]: Math.min(field.max, r[field.key] + 1),
                      }));
                    }}
                    className="h-7 w-7 text-ivory/80 hover:text-ivory"
                    aria-label={`Increase ${field.label}`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Session Duration Selector */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/15 pt-4">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-ivory/75">
            <SlidersHorizontal size={12} aria-hidden="true" />
            <span>Duration</span>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Session duration">
            {SESSION_DURATIONS.map((d) => (
              <button
                key={d.label}
                type="button"
                onClick={() => {
                  setSessionSeconds(d.seconds);
                  resetPractice();
                }}
                aria-pressed={sessionSeconds === d.seconds}
                className={`min-h-[36px] border px-3 py-1 text-[11px] uppercase tracking-widest2 tabular-nums transition-colors ${
                  sessionSeconds === d.seconds
                    ? 'border-sage-light bg-sage-light text-forest font-semibold'
                    : 'border-ivory/25 text-ivory/75 hover:text-ivory'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-[11px] uppercase tracking-widest2 text-sage-light tabular-nums">
        {activePreset.inhale} in · {activePreset.hold} hold · {activePreset.exhale} out
        {activePreset.holdAfter > 0 ? ` · ${activePreset.holdAfter} rest` : ''}
      </p>
    </div>
  );
}
