import React, { useEffect, useRef, useState } from 'react';

interface TouchRipple {
  id: number;
  x: number;
  y: number;
}

const RIPPLE_DURATION_MS = 680;
const MAX_ACTIVE_RIPPLES = 8;

export default function GreenTouchEffect() {
  const [ripples, setRipples] = useState<TouchRipple[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const nextIdRef = useRef(0);
  const timersRef = useRef<Map<number, number>>(new Map());

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRipples([]);
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.clientX === 0 && event.clientY === 0) return;

      const id = ++nextIdRef.current;
      const newRipple: TouchRipple = {
        id,
        x: event.clientX,
        y: event.clientY,
      };

      setRipples((prev) => [...prev.slice(-(MAX_ACTIVE_RIPPLES - 1)), newRipple]);

      const timeoutId = window.setTimeout(() => {
        timersRef.current.delete(id);
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, RIPPLE_DURATION_MS);

      timersRef.current.set(id, timeoutId);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timersRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
      timersRef.current.clear();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || ripples.length === 0) return null;

  return (
    <div className="green-touch-layer" aria-hidden="true">
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="green-touch-ripple"
          style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
        >
          <span className="green-touch-glow" />
          <span className="green-touch-ring" />
        </span>
      ))}
    </div>
  );
}
