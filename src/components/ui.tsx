import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'article' | 'li' | 'span';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-soft will-change-transform ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'light';

const variantClasses: Record<ButtonVariant, string> = {
  solid:
    'bg-forest text-ivory hover:bg-forest-deep border border-forest hover:border-forest-deep',
  outline: 'border border-forest text-forest hover:bg-forest hover:text-ivory',
  light: 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-forest',
  ghost: 'text-forest hover:text-forest-pale',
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
}: {
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}) {
  const cls = `inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[12px] font-semibold uppercase tracking-widest2 transition-all duration-300 ease-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
    variantClasses[variant]
  } ${disabled ? 'opacity-40 pointer-events-none' : ''} ${className}`;

  if (href) {
    if (external || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) {
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link to={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? 'button'} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}

export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow ${light ? 'text-sage-light' : 'text-sage-deep'}`}>{children}</p>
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
  return (
    <header className="relative flex min-h-[62vh] items-end overflow-hidden grain">
      <img
        src={image}
        alt=""
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/40 to-forest-deep/20" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-40 md:pb-24 md:pt-48">
        <Reveal>
          <p className="eyebrow text-sage-light">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-medium text-ivory md:text-7xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
              {intro}
            </p>
          )}
        </Reveal>
      </div>
    </header>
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
  return (
    <div className={`overflow-hidden bg-ivory-deep ${ratio} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-soft hover:scale-[1.03]"
      />
    </div>
  );
}
