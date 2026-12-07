import { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Reveal, SectionLabel, ActionButton, PageHero } from '@/components/ui';
import Schedule from '@/components/Schedule';
import { content } from '@/content';
import { composeContactText, whatsappUrl, mailtoUrl, availableChannels } from '@/lib/booking';
import usePageMeta from '@/hooks/usePageMeta';

const inputCls =
  'w-full border border-forest/20 bg-ivory-soft px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal-soft/40 transition-colors duration-300 focus:border-forest focus:outline-none';

export default function Contact() {
  usePageMeta();
  const channels = useMemo(availableChannels, []);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  if (!channels.length) {
    return (
      <>
        <PageHero eyebrow="Contact" title="Say namaste." image={content.hero.image} />
        <section className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
          <p className="mx-auto max-w-xl text-charcoal-soft">
            Contact details are not published yet. Please check back soon.
          </p>
        </section>
      </>
    );
  }

  const send = (channel: 'whatsapp' | 'email') => {
    setError(null);
    if (!message.trim()) {
      setError('Please write a short message first.');
      return;
    }
    const text = composeContactText(name, email, message);
    const url =
      channel === 'whatsapp'
        ? whatsappUrl(text)
        : mailtoUrl(text, 'Website enquiry');
    if (!url) {
      setError('That channel is not configured yet.');
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Say namaste."
        intro="Questions about practice, scheduling or anything else — messages reach Vignesh directly."
        image={content.hero.image}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(channels[0]);
              }}
              className="border border-forest/10 bg-ivory-soft p-8 md:p-12"
            >
              <SectionLabel>Enquiry</SectionLabel>
              <div className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep mb-2"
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
                    className="block text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep mb-2"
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
                    className="block text-[11px] font-semibold uppercase tracking-widest2 text-sage-deep mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={inputCls}
                    placeholder="How can I help?"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-6 border-l-2 border-clay bg-clay/10 px-4 py-3 text-sm">
                  {error}
                </p>
              )}
              {sent && (
                <p className="mt-6 flex items-center gap-2 border-l-2 border-sage bg-sage/10 px-4 py-3 text-sm text-charcoal">
                  <Check size={14} className="text-forest" /> Your message is ready in{' '}
                  {channels[0] === 'email' ? 'your email app' : 'WhatsApp'} — press send there to
                  deliver it.
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-4">
                {channels.includes('whatsapp') && (
                  <ActionButton type="submit">
                    <MessageCircle size={14} /> Send via WhatsApp
                  </ActionButton>
                )}
                {channels.includes('email') && (
                  <ActionButton
                    type="button"
                    variant="outline"
                    onClick={() => send('email')}
                  >
                    <Mail size={14} /> Send via Email
                  </ActionButton>
                )}
              </div>
            </form>
          </Reveal>

          <div className="space-y-10">
            <Reveal delay={120}>
              <div className="border border-forest/10 bg-ivory-deep p-8 md:p-10">
                <SectionLabel>Details</SectionLabel>
                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.5} />
                    <div>
                      <p className="text-charcoal">{content.contact.location}</p>
                      {content.contact.locationNote && (
                        <p className="mt-1 text-xs text-charcoal-soft">{content.contact.locationNote}</p>
                      )}
                    </div>
                  </li>
                  {content.contact.email && (
                    <li className="flex items-start gap-3">
                      <Mail size={16} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.5} />
                      <a
                        href={`mailto:${content.contact.email}`}
                        className="text-charcoal transition-colors hover:text-forest-pale"
                      >
                        {content.contact.email}
                      </a>
                    </li>
                  )}
                  {content.contact.phoneDisplay && content.contact.phoneDisplay && (
                    <li className="flex items-start gap-3">
                      <Phone size={16} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.5} />
                      <span className="text-charcoal">{content.contact.phoneDisplay}</span>
                    </li>
                  )}
                </ul>
                <SocialRow />
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative overflow-hidden bg-forest p-8 text-ivory grain md:p-10">
                <SectionLabel light>Ready to practice?</SectionLabel>
                <h2 className="mt-4 font-display text-3xl">
                  Book a session, online or in Rishikesh.
                </h2>
                <div className="mt-8">
                  <ActionButton variant="light" href="/book">
                    Book a Session <ArrowRight size={14} />
                  </ActionButton>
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
              className="text-[12px] uppercase tracking-widest2 text-charcoal-soft transition-colors hover:text-forest"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
