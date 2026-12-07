import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui';
import { content } from '@/content';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-3xl px-6 py-24 md:py-32">
      <Reveal>
        <div className="text-center">
          <SectionLabel>Questions</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-medium text-forest md:text-5xl">
            Before you ask.
          </h2>
        </div>
      </Reveal>
      <div className="mt-14">
        {content.faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.question} delay={i * 60} className="border-b border-forest/10">
              <h3>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-forest-pale"
                >
                  <span className="font-display text-xl text-forest md:text-2xl">{f.question}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.5}
                    className={`shrink-0 text-sage-deep transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </h3>
              <div
                id={`faq-panel-${i}`}
                role="region"
                hidden={!isOpen}
                className="pb-6 text-sm leading-relaxed text-charcoal-soft"
              >
                {f.answer}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
