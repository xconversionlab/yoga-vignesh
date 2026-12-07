import { useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { Check, Share2 } from 'lucide-react';
import { LUXURY_EASE } from '@/lib/motion';

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduced ? 0.01 : 0.75,
        delay: reduced ? 0 : delay / 1000,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MaskedHeading({
  children,
  className = '',
  delay = 0,
  as: Tag = 'h1',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const reduced = useReducedMotion();
  const MotionTag = Tag === 'h1' ? motion.h1 : Tag === 'h2' ? motion.h2 : motion.h3;

  return (
    <div className="overflow-hidden">
      <MotionTag
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: '18%' }}
        whileInView={{ opacity: 1, y: '0%' }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: reduced ? 0.01 : 0.85,
          delay: reduced ? 0 : delay / 1000,
          ease: LUXURY_EASE,
        }}
        className={className}
      >
        {children}
      </MotionTag>
    </div>
  );
}

type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'light';

const variantClasses: Record<ButtonVariant, string> = {
  solid:
    'bg-forest text-ivory hover:bg-forest-deep border border-forest hover:border-forest-deep',
  outline:
    'border border-forest/80 text-forest hover:bg-forest hover:text-ivory hover:border-forest',
  light:
    'border border-ivory/75 text-ivory hover:bg-ivory hover:text-forest hover:border-ivory',
  ghost: 'text-forest hover:text-forest-pale border border-transparent',
};

export function ActionButton({
  variant = 'solid',
  href,
  onClick,
  external,
  children,
  className = '',
  type,
  disabled,
  magnetic = true,
  ariaLabel,
}: {
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  magnetic?: boolean;
  ariaLabel?: string;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const canMagnetize =
    magnetic &&
    !reduced &&
    !disabled &&
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canMagnetize) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    x.set(Math.max(-8, Math.min(8, offsetX)));
    y.set(Math.max(-6, Math.min(6, offsetY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const cls = `inline-flex items-center justify-center gap-2.5 max-w-full min-w-0 px-5 sm:px-7 py-3.5 min-h-[44px] text-[11px] font-semibold uppercase tracking-widest2 transition-colors duration-200 ease-soft ${
    variantClasses[variant]
  } ${disabled ? 'opacity-40 pointer-events-none' : ''} ${className}`;

  const inner = (
    <motion.span
      style={canMagnetize ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex max-w-full items-center justify-center gap-2.5 text-center"
    >
      {children}
    </motion.span>
  );

  if (href) {
    if (external || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) {
      return (
        <a
          href={href}
          className={cls}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link to={href} className={cls} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type ?? 'button'}
      onClick={onClick}
      className={cls}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}

export function SectionLabel({
  children,
  light = false,
  className = '',
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p className={`eyebrow ${light ? 'text-sage-light' : 'text-sage-deep'} ${className}`}>
      {children}
    </p>
  );
}

export function ImageFallback({ label }: { label?: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-forest to-forest-deep p-6 text-center text-ivory/80">
      <svg
        viewBox="0 0 64 36"
        className="h-8 w-14 text-sage-light/60"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 32 L20 10 L30 22 L42 6 L60 32"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
      {label && (
        <p className="mt-3 max-w-xs font-display text-lg text-ivory/75">{label}</p>
      )}
    </div>
  );
}

export function ImageBlock({
  src,
  alt = '',
  className = '',
  ratio = 'aspect-[4/5]',
  eager = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  ratio?: string;
  eager?: boolean;
}) {
  const [errored, setErrored] = useState(false);
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0.85, clipPath: 'inset(3% 0 3% 0)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0% 0)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0.01 : 0.85, ease: LUXURY_EASE }}
      className={`image-editorial group relative overflow-hidden bg-stone ${ratio} ${className}`}
    >
      {errored ? (
        <ImageFallback label={alt} />
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          className="h-full w-full object-cover transition-transform duration-[1100ms] ease-soft group-hover:scale-[1.035]"
        />
      )}
    </motion.div>
  );
}

export function ParallaxFrame({
  src,
  alt = '',
  ratio = 'aspect-[16/9]',
  className = '',
}: {
  src: string;
  alt?: string;
  ratio?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [errored, setErrored] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-5%', '5%']);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-stone ${ratio} ${className}`}>
      {errored ? (
        <ImageFallback label={alt} />
      ) : (
        <motion.img
          style={{ y }}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          className="h-[112%] w-full -translate-y-[6%] object-cover"
        />
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
}) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [errored, setErrored] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '14%']);

  return (
    <header
      ref={heroRef}
      className="relative flex min-h-[60vh] items-end overflow-hidden bg-forest-deep grain md:min-h-[68vh]"
    >
      {errored ? (
        <div className="absolute inset-0">
          <ImageFallback />
        </div>
      ) : (
        <motion.img
          style={{ y: imageY }}
          src={image}
          alt=""
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          className="absolute inset-0 h-[112%] w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/92 via-forest-deep/50 to-forest-deep/25" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-36 md:pb-24 md:pt-48">
        <Reveal y={14}>
          <p className="eyebrow text-sage-light">{eyebrow}</p>
        </Reveal>
        <MaskedHeading delay={80} className="mt-4 max-w-3xl font-display text-5xl font-medium text-ivory md:text-7xl">
          {title}
        </MaskedHeading>
        {intro && (
          <Reveal delay={180} y={14}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}

export function ShareLinkButton({
  url,
  label = 'Share link',
  className = '',
}: {
  url: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const fullUrl =
      url.startsWith('http') || typeof window === 'undefined'
        ? url
        : `${window.location.origin}${url}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard permission is unavailable
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`inline-flex min-h-[40px] items-center gap-2 border border-forest/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-ivory whitespace-nowrap shrink-0 ${className}`}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check size={13} aria-hidden="true" />
          Link copied
        </>
      ) : (
        <>
          <Share2 size={13} aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  );
}
