import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Stagger delay in milliseconds: 0, 80, 160, or 240. */
  delay?: number;
}

const OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px',
};

const supportsRevealAnimation = (): boolean => {
  if (typeof window === 'undefined') return false;
  if (typeof IntersectionObserver === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  return true;
};

export default function ScrollReveal({
  children,
  className = '',
  style,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealState, setRevealState] = useState<'visible' | 'pending' | 'revealed'>(() =>
    supportsRevealAnimation() ? 'pending' : 'visible'
  );

  // Reveal immediately when the element is already inside the viewport on load.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || revealState !== 'pending') return;

    if (!supportsRevealAnimation()) {
      setRevealState('visible');
      return;
    }

    if (el.getBoundingClientRect().top <= window.innerHeight - 40) {
      setRevealState('revealed');
    }
  }, [revealState]);

  useEffect(() => {
    const el = ref.current;
    if (!el || revealState !== 'pending') return;

    if (!supportsRevealAnimation()) {
      setRevealState('visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealState('revealed');
            observer.unobserve(el);
            break;
          }
        }
      },
      OBSERVER_OPTIONS
    );

    observer.observe(el);

    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => {
      if (mediaQuery?.matches) {
        setRevealState('visible');
        observer.disconnect();
      }
    };
    mediaQuery?.addEventListener?.('change', handleMotionChange);

    return () => {
      observer.disconnect();
      mediaQuery?.removeEventListener?.('change', handleMotionChange);
    };
  }, [revealState]);

  const stateClass =
    revealState === 'pending'
      ? 'scroll-reveal-pending'
      : revealState === 'revealed'
        ? 'scroll-reveal-revealed'
        : '';

  const mergedStyle: React.CSSProperties | undefined =
    delay > 0 && revealState !== 'visible'
      ? { ...style, transitionDelay: `${delay}ms` }
      : style;

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${stateClass} ${className}`.trim()}
      style={mergedStyle}
    >
      {children}
    </div>
  );
}
