import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui';
import { LUXURY_EASE } from '@/lib/motion';
import { content } from '@/content';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section className="border-t border-forest/10 bg-ivory">
      <div className="mx-auto max-w-3xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="text-center">
            <SectionLabel>Common Questions</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
              Before you step onto the mat.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 divide-y divide-forest/10 border-y border-forest/10">
          {content.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex min-h-[64px] w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-forest-pale"
                  >
                    <span className="font-display text-xl font-medium text-forest md:text-2xl">
                      {f.question}
                    </span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={`shrink-0 text-sage-deep transition-transform duration-300 ease-soft ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: reduced ? 0.01 : 0.32, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-8 text-sm leading-relaxed text-charcoal-soft md:text-base">
                        {f.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
