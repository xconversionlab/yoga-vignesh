import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

const PRESETS = [
  { name: 'Box Breathing', inhale: 4, hold: 4, exhale: 4, holdAfter: 4 },
  { name: 'Calming Breath', inhale: 4, hold: 2, exhale: 6, holdAfter: 0 },
  { name: 'Energizing Breath', inhale: 6, hold: 2, exhale: 4, holdAfter: 0 },
];

export default function BreathingTool() {
  const [presetIndex, setPresetIndex] = useState(1);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'holdAfter' | 'idle'>('idle');
  const [remaining, setRemaining] = useState(0);
  const timerRef = useRef<number | null>(null);

  const preset = PRESETS[presetIndex];

  const clear = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (!running) {
      clear();
      setPhase('idle');
      setRemaining(0);
    }
    return clear;
  }, [running]);

  useEffect(() => {
    // Restart cycle when preset changes mid-run
    if (running) start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetIndex]);

  const start = () => {
    clear();
    setRunning(true);
    setPhase('inhale');
    setRemaining(preset.inhale);
    tick(preset.inhale, 'hold');
  };

  const tick = (seconds: number, next: 'hold' | 'exhale' | 'holdAfter' | 'inhale') => {
    timerRef.current = window.setInterval(() => {
      setRemaining((r) => {
        if (r > 1) return r - 1;
        // Phase complete
        window.setTimeout(() => {
          if (next === 'hold') {
            if (preset.hold > 0) {
              setPhase('hold');
              setRemaining(preset.hold);
              tick(preset.hold, 'exhale');
            } else {
              setPhase('exhale');
              setRemaining(preset.exhale);
              tick(preset.exhale, preset.holdAfter > 0 ? 'holdAfter' : 'inhale');
            }
          } else if (next === 'exhale') {
            setPhase('exhale');
            setRemaining(preset.exhale);
            tick(preset.exhale, preset.holdAfter > 0 ? 'holdAfter' : 'inhale');
          } else if (next === 'holdAfter') {
            setPhase('holdAfter');
            setRemaining(preset.holdAfter);
            tick(preset.holdAfter, 'inhale');
          } else {
            setPhase('inhale');
            setRemaining(preset.inhale);
            tick(preset.inhale, 'hold');
          }
        }, 0);
        return 0;
      });
    }, 1000);
  };

  const phaseLabel =
    phase === 'inhale'
      ? 'Breathe in'
      : phase === 'hold' || phase === 'holdAfter'
        ? 'Hold'
        : phase === 'exhale'
          ? 'Breathe out'
          : 'Ready';

  const scale =
    phase === 'inhale'
      ? 1
      : phase === 'exhale'
        ? 0.55
        : phase === 'idle'
          ? 0.55
          : phase === 'hold'
            ? 1
            : 0.55;

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-48 w-48 items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-ivory/20"
        />
        <div
          aria-hidden="true"
          className="absolute h-full w-full rounded-full bg-sage/30 transition-transform ease-soft"
          style={{
            transform: `scale(${running ? scale : 0.55})`,
            transitionDuration: `${running ? (phase === 'inhale' ? preset.inhale : phase === 'exhale' ? preset.exhale : 1) : 1}s`,
          }}
        />
        <div className="relative z-10 text-center">
          <p className="font-display text-2xl text-ivory">{phaseLabel}</p>
          {running && remaining > 0 && (
            <p className="mt-1 text-sm text-ivory/60">{remaining}</p>
          )}
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <button
          onClick={() => (running ? setRunning(false) : start())}
          className="inline-flex items-center gap-2 border border-ivory/60 px-6 py-3 text-[11px] font-semibold uppercase tracking-widest2 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-forest"
          aria-label={running ? 'Pause breathing guide' : 'Start breathing guide'}
        >
          {running ? <Pause size={13} /> : <Play size={13} />}
          {running ? 'Pause' : phase === 'idle' ? 'Begin' : 'Resume'}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            window.setTimeout(() => setRunning(true), 0);
          }}
          className="inline-flex items-center gap-2 border border-ivory/30 px-4 py-3 text-[11px] font-semibold uppercase tracking-widest2 text-ivory/70 transition-colors duration-300 hover:text-ivory"
          aria-label="Restart breathing guide"
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Breathing pattern">
        {PRESETS.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setPresetIndex(i)}
            aria-pressed={presetIndex === i}
            className={`border px-4 py-2 text-[11px] uppercase tracking-widest2 transition-colors duration-300 ${
              presetIndex === i
                ? 'border-ivory bg-ivory text-forest'
                : 'border-ivory/30 text-ivory/70 hover:text-ivory'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[11px] uppercase tracking-widest2 text-ivory/50">
        {preset.inhale} in · {preset.hold} hold · {preset.exhale} out
        {preset.holdAfter > 0 ? ` · ${preset.holdAfter} rest` : ''}
      </p>
    </div>
  );
}
