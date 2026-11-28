import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Stagger delay in milliseconds: 0, 80, 160, or 240. */
  delay?: number;
}

const OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.1,
  rootMargin: '0px 0px -30px 0px',
};

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const canAnimate = (): boolean =>
  typeof window !== 'undefined' &&
  typeof IntersectionObserver !== 'undefined' &&
  !prefersReducedMotion();

export default function ScrollReveal({
  children,
  className = '',
  style,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(canAnimate);
  const [isVisible, setIsVisible] = useState(() => !canAnimate());

  // Keep reduced-motion preference in sync without stopping observation otherwise.
  useEffect(() => {
    const mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : undefined;

    const syncPreference = () => {
      const shouldAnimate =
        typeof window !== 'undefined' &&
        typeof IntersectionObserver !== 'undefined' &&
        !mediaQuery?.matches;
      setAnimate(shouldAnimate);
      setIsVisible(!shouldAnimate);
    };

    mediaQuery?.addEventListener?.('change', syncPreference);
    return () => mediaQuery?.removeEventListener?.('change', syncPreference);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!animate) {
      setIsVisible(true);
      return;
    }

    setIsVisible(false);

    // The element stays observed so it fades in again whenever it re-enters
    // the viewport from either direction.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        setIsVisible(entry.isIntersecting);
      }
    }, OBSERVER_OPTIONS);

    observer.observe(el);

    return () => observer.disconnect();
  }, [animate]);

  const stateClass = isVisible ? 'scroll-reveal-revealed' : 'scroll-reveal-pending';
  const mergedStyle: React.CSSProperties | undefined =
    animate && delay > 0 ? { ...style, transitionDelay: `${delay}ms` } : style;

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
