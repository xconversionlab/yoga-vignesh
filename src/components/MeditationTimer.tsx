import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { content } from '@/content';

const DURATIONS = [
  { label: '5 min', seconds: 300 },
  { label: '10 min', seconds: 600 },
  { label: '15 min', seconds: 900 },
  { label: '20 min', seconds: 1200 },
];

function playHarmonicBowl() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [220, 440, 660];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.08 : 0.03, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.45);
    });
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 2600);
  } catch {
    // AudioContext unavailable
  }
}

export default function MeditationTimer() {
  const [selectedSeconds, setSelectedSeconds] = useState(600);
  const [remaining, setRemaining] = useState(600);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [chime, setChime] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setCompleted(true);
          if (chime) playHarmonicBowl();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, chime]);

  const selectDuration = (sec: number) => {
    setRunning(false);
    setCompleted(false);
    setSelectedSeconds(sec);
    setRemaining(sec);
  };

  const toggleRun = () => {
    if (completed) {
      setRemaining(selectedSeconds);
      setCompleted(false);
    }
    if (!running && chime && remaining === selectedSeconds) {
      playHarmonicBowl();
    }
    setRunning((r) => !r);
  };

  const reset = () => {
    setRunning(false);
    setCompleted(false);
    setRemaining(selectedSeconds);
  };

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  return (
    <div className="flex flex-col items-center text-ivory">
      <div className="relative flex h-56 w-56 flex-col items-center justify-center rounded-full border border-ivory/25 bg-forest-deep/30">
        <p className="text-[10px] font-semibold uppercase tracking-widest2 text-sage-light">
          {completed ? 'Complete' : running ? 'Sitting in stillness' : 'Silent sit'}
        </p>
        <p
          aria-live="polite"
          className="mt-2 font-display text-5xl font-medium tabular-nums text-ivory"
        >
          {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={toggleRun}
          className="inline-flex min-h-[44px] items-center gap-2 border border-ivory/75 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 text-ivory transition-colors hover:bg-ivory hover:text-forest whitespace-nowrap"
        >
          {running ? <Pause size={13} /> : <Play size={13} />}
          {running ? 'Pause' : completed ? 'Sit Again' : remaining < selectedSeconds ? 'Resume' : 'Begin Sit'}
        </button>

        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center gap-2 border border-ivory/30 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 text-ivory/80 transition-colors hover:border-ivory/70 hover:text-ivory whitespace-nowrap"
        >
          <RotateCcw size={13} /> Reset
        </button>

        <button
          type="button"
          onClick={() => setChime((c) => !c)}
          aria-pressed={chime}
          className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 transition-colors whitespace-nowrap ${
            chime
              ? 'border-sage-light bg-sage-light/15 text-ivory'
              : 'border-ivory/30 text-ivory/75 hover:border-ivory/70 hover:text-ivory'
          }`}
        >
          {chime ? <Volume2 size={13} /> : <VolumeX size={13} />}
          Opening Bell
        </button>
      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Meditation duration">
        {DURATIONS.map((d) => (
          <button
            key={d.label}
            type="button"
            onClick={() => selectDuration(d.seconds)}
            aria-pressed={selectedSeconds === d.seconds}
            className={`min-h-[40px] border px-4 py-2 text-[11px] uppercase tracking-widest2 tabular-nums transition-colors ${
              selectedSeconds === d.seconds
                ? 'border-ivory bg-ivory text-forest font-semibold'
                : 'border-ivory/25 text-ivory/80 hover:border-ivory/60 hover:text-ivory'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Legitimate recorded audio tracks appear here automatically when added to content.guidedAudio */}
      {content.guidedAudio.length > 0 && (
        <div className="mt-8 w-full border-t border-ivory/15 pt-6">
          <p className="eyebrow text-sage-light">Recorded Guidance</p>
          <ul className="mt-4 space-y-3">
            {content.guidedAudio.map((track) => {
              const isPlaying = playingTrackId === track.id;
              return (
                <li
                  key={track.id}
                  className="flex items-center justify-between gap-4 border border-ivory/15 p-4"
                >
                  <div>
                    <p className="font-display text-xl text-ivory">{track.title}</p>
                    <p className="mt-0.5 text-xs text-ivory/70">
                      {track.duration} · {track.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!audioRef.current) return;
                      if (isPlaying) {
                        audioRef.current.pause();
                        setPlayingTrackId(null);
                      } else {
                        audioRef.current.src = track.src;
                        audioRef.current.play().catch(() => {});
                        setPlayingTrackId(track.id);
                      }
                    }}
                    className="min-h-[40px] border border-ivory/40 px-4 py-2 text-[11px] uppercase tracking-widest2 text-ivory hover:bg-ivory hover:text-forest"
                  >
                    {isPlaying ? 'Pause' : 'Listen'}
                  </button>
                </li>
              );
            })}
          </ul>
          <audio
            ref={audioRef}
            onEnded={() => setPlayingTrackId(null)}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
}
