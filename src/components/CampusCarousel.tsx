import React, { useEffect, useId, useRef, useState } from 'react';
import { ImageOff, Maximize2 } from 'lucide-react';

export interface SceneLabel {
  text: string;
  positionClass: string;
}

export interface CarouselSlide {
  id: number;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
  imageFit?: 'cover' | 'contain';
  frameClassName?: string;
  sceneLabels?: SceneLabel[];
}

interface CampusCarouselProps {
  slides: CarouselSlide[];
  activeIndex: number;
  onChangeIndex: (index: number | ((prev: number) => number)) => void;
  onOpenLightbox: (slide: CarouselSlide) => void;
  isLightboxOpen?: boolean;
  autoplayIntervalMs?: number;
}

export default function CampusCarousel({
  slides,
  activeIndex,
  onChangeIndex,
  onOpenLightbox,
  isLightboxOpen = false,
  autoplayIntervalMs = 4500,
}: CampusCarouselProps) {
  const headingId = useId();
  const trackId = useId();

  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [announceManually, setAnnounceManually] = useState(false);

  const indicatorRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // Respect user's reduced-motion preference dynamically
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

  // Pause autoplay when browser tab is backgrounded
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      setIsDocumentHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const isAutoplayPaused =
    slides.length <= 1 ||
    isHovered ||
    isFocusedWithin ||
    isLightboxOpen ||
    isDocumentHidden ||
    prefersReducedMotion;

  // Rotate slides automatically every 4.5s unless paused
  useEffect(() => {
    if (isAutoplayPaused) return;
    const timer = window.setInterval(() => {
      setAnnounceManually(false);
      onChangeIndex((prev) => (prev + 1) % slides.length);
    }, autoplayIntervalMs);
    return () => window.clearInterval(timer);
  }, [isAutoplayPaused, activeIndex, slides.length, autoplayIntervalMs, onChangeIndex]);

  const goToSlide = (targetIndex: number, focusIndicator = false) => {
    const normalized = ((targetIndex % slides.length) + slides.length) % slides.length;
    setAnnounceManually(true);
    onChangeIndex(normalized);
    if (focusIndicator) {
      indicatorRefs.current[normalized]?.focus();
    }
  };

  const goToPrev = (focusIndicator = false) => {
    goToSlide(activeIndex - 1, focusIndicator);
  };

  const goToNext = (focusIndicator = false) => {
    goToSlide(activeIndex + 1, focusIndicator);
  };

  const handleCarouselKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const isOnIndicator = indicatorRefs.current.some((el) => el === document.activeElement);

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        goToPrev(isOnIndicator);
        break;
      case 'ArrowRight':
        event.preventDefault();
        goToNext(isOnIndicator);
        break;
      case 'Home':
        event.preventDefault();
        goToSlide(0, isOnIndicator);
        break;
      case 'End':
        event.preventDefault();
        goToSlide(slides.length - 1, isOnIndicator);
        break;
      default:
        break;
    }
  };

  const handleFocus = () => {
    setIsFocusedWithin(true);
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocusedWithin(false);
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Only trigger swipe if horizontal intent clearly exceeds vertical scroll
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const handleImageError = (slideId: number) => {
    setFailedImages((prev) => ({ ...prev, [slideId]: true }));
  };

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <section
      id="gallery"
      aria-roledescription="carousel"
      aria-labelledby={headingId}
      className="w-full border-b border-gray-200 bg-[#f6f7f5]"
    >
      <h1 id={headingId} className="sr-only">
        H.M. College of Science and Technology, Manjeri — Campus &amp; Academic Highlights
      </h1>

      <div
        className="outline-none w-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleCarouselKeyDown}
      >
        {/* Screen-reader live region: polite only on manual navigation or when paused */}
        <div
          className="sr-only"
          aria-live={announceManually || isAutoplayPaused ? 'polite' : 'off'}
          aria-atomic="true"
        >
          {activeSlide
            ? `Slide ${activeIndex + 1} of ${slides.length}: ${activeSlide.title}. ${activeSlide.subtitle}`
            : ''}
        </div>

        {/* Full-Width Hero Illustration Viewport */}
        <div
          className="relative w-full overflow-hidden bg-[#dcebe4]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Sliding Track */}
          <div
            id={trackId}
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const isBroken = Boolean(failedImages[slide.id]);
              const fitClass = slide.imageFit === 'contain' ? 'object-contain' : 'object-cover';

              return (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${idx + 1} of ${slides.length}: ${slide.title}`}
                  aria-hidden={!isActive}
                  className="w-full shrink-0 relative"
                >
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onOpenLightbox(slide)}
                    aria-label={`Enlarge image: ${slide.title}`}
                    className="group block w-full text-left cursor-zoom-in border-0 p-0 bg-transparent focus-visible:outline-offset-[-4px]"
                  >
                    <div
                      className={`relative w-full h-[clamp(260px,54vw,380px)] sm:h-[clamp(440px,calc(100svh-164px),740px)] overflow-hidden ${
                        slide.frameClassName ?? 'bg-[#dcebe4]'
                      }`}
                    >
                      {isBroken ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-6 text-center bg-gradient-to-br from-[#eef5f0] to-[#dce9e0] text-[#12503f]">
                          <ImageOff className="w-10 h-10 opacity-70" aria-hidden="true" />
                          <p className="m-0 font-bold text-base">{slide.title}</p>
                          <p className="m-0 text-sm text-gray-600 max-w-md">{slide.subtitle}</p>
                        </div>
                      ) : (
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          referrerPolicy="no-referrer"
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          onError={() => handleImageError(slide.id)}
                          className={`w-full h-full ${fitClass} object-center block transition-transform duration-500 ease-out group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                        />
                      )}

                      {/* Subtle integrated scene labels inside the illustration */}
                      {slide.sceneLabels && slide.sceneLabels.length > 0 && (
                        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                          {slide.sceneLabels.map((label) => (
                            <span
                              key={label.text}
                              className={`absolute select-none inline-block px-2.5 py-1 rounded-md bg-[#faf9f6]/88 backdrop-blur-[2px] border border-[#12503f]/15 text-[#0d3d31] text-[11px] sm:text-[13px] font-semibold tracking-[0.02em] shadow-[0_2px_8px_rgba(13,61,49,0.08)] whitespace-nowrap ${label.positionClass}`}
                              style={{ fontFamily: '"Bricolage Grotesque", Figtree, sans-serif' }}
                            >
                              {label.text}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Responsive Caption: stacked below image on small phones, overlaid with scrim on sm+ */}
                    <div className="sm:absolute sm:inset-x-0 sm:bottom-0 px-4 py-3 sm:px-8 sm:pt-10 sm:pb-4 bg-gray-900 sm:bg-transparent sm:bg-gradient-to-t sm:from-gray-950/85 sm:via-gray-950/45 sm:to-transparent text-white flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <strong
                          className="block text-base sm:text-lg font-bold text-white leading-snug"
                          style={{ fontFamily: '"Bricolage Grotesque", Figtree, sans-serif' }}
                        >
                          {slide.title}
                        </strong>
                        <span className="block text-xs sm:text-sm text-gray-200 mt-0.5 line-clamp-2">
                          {slide.subtitle}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 backdrop-blur-sm text-white text-xs font-semibold shrink-0 whitespace-nowrap group-hover:bg-white/30 transition-colors">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Enlarge</span>
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="py-1.5 flex flex-wrap items-center justify-center gap-1" role="tablist" aria-label="Slide indicators">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                ref={(el) => {
                  indicatorRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={trackId}
                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => goToSlide(idx)}
                className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center bg-transparent border-0 p-1.5 cursor-pointer rounded-full"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    isActive
                      ? 'w-8 bg-[#e0502d]'
                      : 'w-2.5 bg-gray-300 hover:bg-gray-500'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
