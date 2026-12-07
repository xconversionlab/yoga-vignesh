import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { content } from '@/content';
import { LUXURY_EASE } from '@/lib/motion';

const NAV = [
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
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => { if (media.matches) setOpen(false); };
    media.addEventListener('change', closeOnDesktop);
    return () => media.removeEventListener('change', closeOnDesktop);
  }, [open]);

  const showMobileStickyCta = scrolled && !open && location.pathname !== '/book';

  return (
    <div className="flex min-h-screen flex-col">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-forest focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest2 focus:text-ivory"
      >
        Skip to content
      </a>

      {/* Strict 3-zone Top Bar Contract */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-soft ${
          solid
            ? 'border-b border-forest/10 bg-ivory/95 backdrop-blur-md'
            : 'bg-gradient-to-b from-forest-deep/55 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:h-20">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 font-display text-2xl font-medium tracking-wide transition-colors duration-300 ${
              solid ? 'text-forest' : 'text-ivory'
            }`}
          >
            Vignesh
          </Link>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative whitespace-nowrap shrink-0 py-1.5 text-[11px] font-semibold uppercase tracking-widest2 transition-colors duration-200 ${
                    solid
                      ? isActive
                        ? 'text-forest'
                        : 'text-charcoal-soft hover:text-forest'
                      : isActive
                        ? 'text-ivory'
                        : 'text-ivory/80 hover:text-ivory'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: reduced ? 0.01 : 0.35, ease: LUXURY_EASE }}
                        className={`absolute inset-x-0 -bottom-0.5 h-px ${
                          solid ? 'bg-forest' : 'bg-ivory'
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/book"
              className={`hidden lg:inline-flex items-center justify-center whitespace-nowrap shrink-0 border px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 transition-all duration-200 ${
                solid
                  ? 'border-forest bg-forest text-ivory hover:bg-forest-deep'
                  : 'border-ivory/75 text-ivory hover:bg-ivory hover:text-forest'
              }`}
            >
              Book a Session
            </Link>

            <button
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${
                solid ? 'text-forest' : 'text-ivory'
              }`}
              id="mobile-menu-toggle"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
        <motion.div aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-sage-deep" style={{ scaleX: reduced ? scrollYProgress : readingProgress }} />
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.3, ease: LUXURY_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-forest px-6 pb-10 pt-24 text-ivory lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {[
                { to: '/', label: 'Home' },
                ...NAV,
              ].map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduced ? 0.01 : 0.4,
                    delay: reduced ? 0 : i * 0.045,
                    ease: LUXURY_EASE,
                  }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `flex min-h-[54px] items-center justify-between border-b border-ivory/15 font-display text-3xl transition-colors ${
                        isActive ? 'italic text-sage-light' : 'text-ivory'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={16} className="opacity-50" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-5 pt-6">
              <Link
                to="/book"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-ivory px-6 py-3.5 text-[11px] font-semibold uppercase tracking-widest2 text-forest"
              >
                Book a Session <ArrowRight size={14} />
              </Link>
              <p className="text-center text-[11px] uppercase tracking-widest2 text-ivory/70">
                {content.instructor.role} · {content.contact.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content with fluid route transitions */}
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.28, ease: LUXURY_EASE }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bespoke Editorial Footer */}
      <footer className="relative overflow-hidden bg-forest-deep text-ivory grain">
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <p className="font-display text-4xl font-medium">Vignesh</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/75">
                {content.site.tagline}
              </p>
              <p className="mt-6 text-[11px] uppercase tracking-widest2 text-sage-light">
                {content.instructor.role}
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <p className="eyebrow text-sage-light">Explore</p>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link to="/" className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                    Home
                  </Link>
                </li>
                {NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-ivory/75 transition-colors hover:text-ivory"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="eyebrow text-sage-light">Practices</p>
              <ul className="mt-5 space-y-3">
                {content.practices.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/practices#${p.id}`}
                      className="text-sm text-ivory/75 transition-colors hover:text-ivory"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-sage-light">Sanctuary</p>
              <ul className="mt-5 space-y-3 text-sm text-ivory/75">
                <li>{content.contact.location}</li>
                <li>Online Worldwide</li>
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
              <div className="mt-6">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 border-b border-sage-light/60 pb-1 text-[11px] font-semibold uppercase tracking-widest2 text-ivory transition-colors hover:border-ivory"
                >
                  Begin an Enquiry <ArrowRight size={12} />
                </Link>
              </div>
              <SocialLinks />
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/65 md:flex-row md:items-center">
            <p>© {new Date().getFullYear()} Vignesh Yoga & Wellness. All rights reserved.</p>
            <p className="text-[11px] uppercase tracking-widest2">
              Rishikesh · Uttarakhand · India
            </p>
          </div>
        </div>
      </footer>

      {/* Slim scrolled mobile booking CTA (kept strictly within 15% mobile sticky cap) */}
      <AnimatePresence>
        {showMobileStickyCta && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { y: 64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { y: 64, opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.25, ease: LUXURY_EASE }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/15 bg-ivory/95 px-4 py-2.5 backdrop-blur-md lg:hidden"
          >
            <Link
              to="/book"
              className="flex min-h-[44px] items-center justify-center gap-2 bg-forest px-5 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 text-ivory"
            >
              Book a Session <ArrowRight size={13} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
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
    <ul className="mt-6 flex flex-wrap gap-5">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href as string}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] uppercase tracking-widest2 text-ivory/70 transition-colors hover:text-ivory"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
