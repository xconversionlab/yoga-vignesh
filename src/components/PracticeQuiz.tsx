import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { ActionButton } from '@/components/ui';
import { LUXURY_EASE } from '@/lib/motion';
import { content } from '@/content';

type QuizState =
  | { phase: 'idle' }
  | { phase: 'question'; index: number; history: Record<string, number>[] }
  | { phase: 'result'; scores: Record<string, number> };

export default function PracticeQuiz() {
  const [state, setState] = useState<QuizState>({ phase: 'idle' });
  const reduced = useReducedMotion();
  const questions = content.quiz;

  const chooseOption = (weight: Record<string, number>) => {
    if (state.phase !== 'question') return;
    const prevScores = state.history[state.history.length - 1] ?? {};
    const nextScores = { ...prevScores };
    for (const [k, v] of Object.entries(weight)) {
      nextScores[k] = (nextScores[k] ?? 0) + v;
    }

    const nextIndex = state.index + 1;
    if (nextIndex >= questions.length) {
      setState({ phase: 'result', scores: nextScores });
    } else {
      setState({
        phase: 'question',
        index: nextIndex,
        history: [...state.history, nextScores],
      });
    }
  };

  const goBack = () => {
    if (state.phase !== 'question') return;
    if (state.index === 0) {
      setState({ phase: 'idle' });
    } else {
      setState({
        phase: 'question',
        index: state.index - 1,
        history: state.history.slice(0, -1),
      });
    }
  };

  const winnerId = (() => {
    if (state.phase !== 'result') return null;
    const sorted = Object.entries(state.scores).sort((a, b) => b[1] - a[1]);
    return sorted[0]?.[0] ?? content.practices[0]?.id ?? null;
  })();

  const recommended = content.practices.find((p) => p.id === winnerId) ?? content.practices[0];

  return (
    <div className="mt-10">
      <AnimatePresence mode="wait">
        {state.phase === 'idle' && (
          <motion.div
            key="quiz-idle"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0.01 : 0.35, ease: LUXURY_EASE }}
            className="text-center"
          >
            <ActionButton
              onClick={() => setState({ phase: 'question', index: 0, history: [{}] })}
            >
              Begin Discovery <ArrowRight size={14} />
            </ActionButton>
          </motion.div>
        )}

        {state.phase === 'question' && (
          <motion.div
            key={`quiz-q-${state.index}`}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduced ? 0.01 : 0.35, ease: LUXURY_EASE }}
            className="mx-auto max-w-xl"
          >
            <div className="flex items-center justify-center gap-2" aria-hidden="true">
              {questions.map((_, i) => (
                <span
                  key={i}
                  className={`h-0.5 w-12 transition-colors duration-300 ${
                    i <= state.index ? 'bg-forest' : 'bg-forest/20'
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-widest2 tabular-nums text-sage-deep">
              Question {state.index + 1} of {questions.length}
            </p>
            <h3 className="mt-5 text-center font-display text-3xl text-forest md:text-4xl">
              {questions[state.index].question}
            </h3>
            <div className="mt-8 space-y-3">
              {questions[state.index].options.map((o) => (
                <button
                  key={o.label}
                  type="button"
                  onClick={() => chooseOption(o.weight)}
                  className="group flex min-h-[60px] w-full items-center justify-between gap-4 border border-forest/15 bg-ivory-soft px-6 py-4 text-left transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-ivory"
                >
                  <div>
                    <p className="text-sm font-medium text-charcoal group-hover:text-ivory">
                      {o.label}
                    </p>
                    <p className="mt-0.5 text-xs text-charcoal-soft group-hover:text-ivory/80">
                      {o.note}
                    </p>
                  </div>
                  <ArrowRight
                    size={14}
                    className="shrink-0 opacity-40 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={goBack}
                className="inline-flex min-h-[40px] items-center gap-2 px-3 py-2 text-[11px] font-semibold uppercase tracking-widest2 text-charcoal-soft hover:text-forest"
              >
                <ArrowLeft size={12} /> Back
              </button>
            </div>
          </motion.div>
        )}

        {state.phase === 'result' && recommended && (
          <motion.div
            key="quiz-result"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.4, ease: LUXURY_EASE }}
            className="mx-auto max-w-2xl border border-forest/15 bg-ivory-soft p-8 text-center md:p-12"
          >
            <p className="eyebrow text-sage-deep">Recommended Starting Point</p>
            <h3 className="mt-3 font-display text-4xl text-forest md:text-5xl">
              {recommended.name}
            </h3>
            <p className="mt-2 text-[11px] uppercase tracking-widest2 text-charcoal-soft">
              {recommended.sanskrit} · {recommended.duration} · {recommended.level}
            </p>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-charcoal-soft md:text-base">
              {recommended.description}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ActionButton href={`/book?practice=${encodeURIComponent(recommended.name)}`}>
                Enquire about {recommended.name} <ArrowRight size={14} />
              </ActionButton>
              <ActionButton href={`/practices#${recommended.id}`} variant="outline">
                Read Practice Details
              </ActionButton>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setState({ phase: 'idle' })}
                className="inline-flex min-h-[40px] items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-charcoal-soft hover:text-forest"
              >
                <RotateCcw size={12} /> Retake Questions
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
