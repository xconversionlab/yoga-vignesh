import { useMemo, useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Reveal, SectionLabel, ActionButton, PageHero } from '@/components/ui';
import { content } from '@/content';
import { composeContactText, whatsappUrl, mailtoUrl, availableChannels } from '@/lib/booking';
import usePageMeta from '@/hooks/usePageMeta';

const inputCls =
  'w-full min-h-[46px] border border-forest/20 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/50 transition-colors duration-200 focus:border-forest focus:outline-none';

export default function Contact() {
  usePageMeta();
  const channels = useMemo(availableChannels, []);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const composed = useMemo(() => composeContactText(name, email, message), [name, email, message]);
  const waHref = useMemo(() => whatsappUrl(composed), [composed]);
  const mailHref = useMemo(() => mailtoUrl(composed, 'Website enquiry'), [composed]);

  const validateBeforeCopy = async () => {
    setError(null);
    if (!message.trim()) {
      setError('Please write a short message first.');
      return;
    }
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Write directly."
        intro="Questions about private tuition, online schedules, workshops or visiting Rishikesh — messages reach Vignesh personally."
        image={content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="border border-forest/15 bg-ivory-soft p-8 md:p-12">
              <SectionLabel>Compose a Note</SectionLabel>
              <div className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="c-name"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep"
                  >
                    Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputCls}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-email"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep"
                  >
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputCls}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-msg"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep"
                  >
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={inputCls}
                    placeholder="How can I support your practice?"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-6 border border-clay/50 bg-clay/10 px-4 py-3 text-sm text-charcoal"
                >
                  {error}
                </p>
              )}

              {channels.length === 0 && (
                <p className="mt-6 border border-forest/15 bg-ivory px-4 py-3 text-xs leading-relaxed text-charcoal-soft">
                  Direct email and WhatsApp addresses have not been published in{' '}
                  <code className="text-forest">src/content.ts</code> yet. You can compose and copy
                  your message below.
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                {waHref && message.trim() && (
                  <ActionButton href={waHref} external>
                    <MessageCircle size={14} /> Open in WhatsApp
                  </ActionButton>
                )}
                {mailHref && message.trim() && (
                  <ActionButton href={mailHref} external variant="outline">
                    <Mail size={14} /> Open Email Draft
                  </ActionButton>
                )}
                <button
                  type="button"
                  onClick={validateBeforeCopy}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-forest bg-forest px-6 py-3 text-[11px] font-semibold uppercase tracking-widest2 text-ivory transition-colors hover:bg-forest-deep whitespace-nowrap"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Message Copied' : 'Copy Message'}
                </button>
              </div>
            </div>
          </Reveal>

          <div className="space-y-10">
            <Reveal delay={100}>
              <div className="border border-forest/10 bg-ivory-deep p-8 md:p-10">
                <SectionLabel>Practice Location</SectionLabel>
                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.5} />
                    <div>
                      <p className="font-medium text-charcoal">{content.contact.location}</p>
                      {content.contact.locationNote && (
                        <p className="mt-1 text-xs leading-relaxed text-charcoal-soft">
                          {content.contact.locationNote}
                        </p>
                      )}
                    </div>
                  </li>
                  {content.contact.email && (
                    <li className="flex items-start gap-3">
                      <Mail size={16} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.5} />
                      <a
                        href={`mailto:${content.contact.email}`}
                        className="text-charcoal transition-colors hover:text-forest"
                      >
                        {content.contact.email}
                      </a>
                    </li>
                  )}
                  {content.contact.phoneDisplay && (
                    <li className="flex items-start gap-3">
                      <Phone size={16} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.5} />
                      <span className="tabular-nums text-charcoal">
                        {content.contact.phoneDisplay}
                      </span>
                    </li>
                  )}
                </ul>
                <SocialRow />
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="relative overflow-hidden bg-forest p-8 text-ivory grain md:p-10">
                <div className="relative z-10">
                  <SectionLabel light>Ready to Begin?</SectionLabel>
                  <h2 className="mt-4 font-display text-3xl">
                    Book a session, live online or in Rishikesh.
                  </h2>
                  <div className="mt-8">
                    <ActionButton variant="light" href="/book">
                      Open Enquiry Builder <ArrowRight size={14} />
                    </ActionButton>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function SocialRow() {
  const s = content.contact.social;
  const links = [
    { label: 'Instagram', href: s.instagram },
    { label: 'YouTube', href: s.youtube },
    { label: 'Facebook', href: s.facebook },
    { label: 'Spotify', href: s.spotify },
  ].filter((l) => l.href);
  if (!links.length) return null;
  return (
    <div className="mt-8 border-t border-forest/10 pt-6">
      <p className="eyebrow text-sage-deep">Elsewhere</p>
      <ul className="mt-4 flex flex-wrap gap-5">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href as string}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-semibold uppercase tracking-widest2 text-charcoal-soft transition-colors hover:text-forest"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
