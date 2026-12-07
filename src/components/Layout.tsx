import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { content } from '@/content';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/practices', label: 'Practices' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const dark = location.pathname === '/';
  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="flex min-h-screen flex-col">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-soft ${
          solid
            ? 'bg-ivory/95 shadow-[0_1px_0_rgba(24,60,50,0.08)] backdrop-blur'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <Link
            to="/"
            className={`font-display text-2xl font-medium tracking-wide transition-colors duration-300 ${
              solid ? 'text-forest' : 'text-ivory'
            }`}
          >
            Vignesh
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-[12px] font-semibold uppercase tracking-widest2 transition-colors duration-300 ${
                    solid
                      ? isActive
                        ? 'text-forest'
                        : 'text-charcoal-soft hover:text-forest'
                      : isActive
                        ? 'text-ivory'
                        : 'text-ivory/70 hover:text-ivory'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/book"
              className={`inline-flex items-center gap-2 border px-6 py-2.5 text-[12px] font-semibold uppercase tracking-widest2 transition-all duration-300 ${
                solid
                  ? 'border-forest bg-forest text-ivory hover:bg-forest-deep'
                  : 'border-ivory/70 text-ivory hover:bg-ivory hover:text-forest'
              }`}
            >
              Book a Session
            </Link>
          </nav>

          <button
            className={`lg:hidden ${solid ? 'text-forest' : 'text-ivory'}`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-forest transition-all duration-500 ease-soft lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-center px-8 pt-16">
          {NAV.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
              className={({ isActive }) =>
                `border-b border-ivory/10 py-5 font-display text-4xl text-ivory transition-all duration-500 ${
                  isActive ? 'italic text-sage-light' : ''
                } ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/book"
            className="mt-10 inline-flex items-center justify-center gap-2 bg-ivory px-6 py-4 text-[12px] font-semibold uppercase tracking-widest2 text-forest"
          >
            Book a Session <ArrowRight size={14} />
          </Link>
          <p className="mt-8 text-center text-xs uppercase tracking-widest2 text-ivory/50">
            {content.instructor.role}
          </p>
        </div>
      </div>

      <main className="flex-1">{children}</main>

      <footer className="relative overflow-hidden bg-forest-deep text-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="font-display text-4xl">Vignesh</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">
                {content.site.tagline}
              </p>
            </div>
            <nav aria-label="Footer">
              <p className="eyebrow text-sage-light">Explore</p>
              <ul className="mt-5 space-y-3">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-ivory/70 transition-colors hover:text-ivory"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/book"
                    className="text-sm text-ivory/70 transition-colors hover:text-ivory"
                  >
                    Book a Session
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <p className="eyebrow text-sage-light">Reach</p>
              <ul className="mt-5 space-y-3 text-sm text-ivory/70">
                <li>{content.contact.location}</li>
                {content.contact.email && (
                  <li>
                    <a
                      href={`mailto:${content.contact.email}`}
                      className="transition-colors hover:text-ivory"
                    >
                      {content.contact.email}
                    </a>
                  </li>
                )}
                {content.contact.phoneDisplay && <li>{content.contact.phoneDisplay}</li>}
              </ul>
              <SocialLinks />
            </div>
          </div>
          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/40 md:flex-row md:items-center">
            <p>© {new Date().getFullYear()} Vignesh Yoga & Wellness. All rights reserved.</p>
            <p className="tracking-widest2 uppercase text-[10px]">
              Rishikesh · Uttarakhand · India
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky mobile booking CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-ivory/95 p-3 backdrop-blur lg:hidden">
        <Link
          to="/book"
          className="flex items-center justify-center gap-2 bg-forest px-6 py-3.5 text-[12px] font-semibold uppercase tracking-widest2 text-ivory"
        >
          Book a Session <ArrowRight size={14} />
        </Link>
      </div>
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </div>
  );
}

function SocialLinks() {
  const s = content.contact.social;
  const links = [
    { label: 'Instagram', href: s.instagram },
    { label: 'YouTube', href: s.youtube },
    { label: 'Facebook', href: s.facebook },
    { label: 'Spotify', href: s.spotify },
  ].filter((l) => l.href);
  if (!links.length) return null;
  return (
    <ul className="mt-6 flex gap-5">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href as string}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest2 text-ivory/60 transition-colors hover:text-ivory"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
