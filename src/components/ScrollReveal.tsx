import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delayMs?: number;
}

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
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealState, setRevealState] = useState<'visible' | 'pending' | 'revealed'>(() =>
    supportsRevealAnimation() ? 'pending' : 'visible'
  );

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || revealState !== 'pending') return;

    if (!supportsRevealAnimation()) {
      setRevealState('visible');
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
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
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.94) {
            setRevealState('revealed');
            observer.unobserve(el);
            break;
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -24px 0px',
      }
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
    delayMs > 0 && revealState !== 'visible'
      ? { ...style, transitionDelay: `${delayMs}ms` }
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
