import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, Pause, Play } from 'lucide-react';

export interface CarouselSlide {
  id: number;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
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
  const [isUserPaused, setIsUserPaused] = useState(false);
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
    isUserPaused ||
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
      className="py-12 sm:py-16 border-b border-gray-200 bg-[#f6f7f5]"
    >
      <div className="wrap">
        <div
          className="outline-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleCarouselKeyDown}
        >
          {/* Section Header & Playback Controls */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div className="min-w-0">
              <h2
                id={headingId}
                className="sh !mb-1 text-[clamp(26px,3.6vw,36px)] text-gray-900"
              >
                Campus &amp; Academic Highlights
              </h2>
              <p className="m-0 text-[15px] text-gray-600 max-w-[60ch]">
                Illustrated views of campus, programmes and student life at H.M. College, Manjeri.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span
                className="text-sm font-semibold text-gray-700 tabular-nums"
                aria-hidden="true"
              >
                {activeIndex + 1} / {slides.length}
              </span>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsUserPaused((prev) => !prev)}
                  aria-pressed={isUserPaused}
                  aria-label={isUserPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
                  className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[38px] px-3.5 py-2 rounded-full border border-gray-300 bg-white text-gray-900 text-xs font-semibold hover:border-gray-900 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isUserPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#12503f]" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#12503f]" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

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

          {/* Main Carousel Viewport */}
          <div
            className="relative rounded-2xl overflow-hidden bg-slate-900 border border-gray-200 shadow-[0_8px_28px_rgba(17,24,39,0.08)]"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Previous / Next Controls overlaid cleanly on the slide frame */}
            <button
              type="button"
              onClick={() => goToPrev()}
              aria-label="Previous slide"
              aria-controls={trackId}
              className="absolute left-2.5 sm:left-4 top-[34%] sm:top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 text-gray-900 border-2 border-gray-900/90 shadow-md grid place-items-center cursor-pointer hover:bg-[#12503f] hover:text-white hover:border-[#12503f] transition-colors duration-200"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goToNext()}
              aria-label="Next slide"
              aria-controls={trackId}
              className="absolute right-2.5 sm:right-4 top-[34%] sm:top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 text-gray-900 border-2 border-gray-900/90 shadow-md grid place-items-center cursor-pointer hover:bg-[#12503f] hover:text-white hover:border-[#12503f] transition-colors duration-200"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Sliding Track */}
            <div
              id={trackId}
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                const isBroken = Boolean(failedImages[slide.id]);

                return (
                  <div
                    key={slide.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Slide ${idx + 1} of ${slides.length}: ${slide.title}`}
                    aria-hidden={!isActive}
                    className="w-full shrink-0 relative bg-slate-50"
                  >
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => onOpenLightbox(slide)}
                      aria-label={`Enlarge image: ${slide.title}`}
                      className="group block w-full text-left cursor-zoom-in border-0 p-0 bg-transparent focus-visible:outline-offset-[-4px]"
                    >
                      <div className="relative w-full aspect-[16/9] max-h-[620px] bg-slate-50 overflow-hidden">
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
                            className="w-full h-full object-contain bg-[#f8fafc] block transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          />
                        )}
                      </div>

                      {/* Responsive Caption: stacked below image on small phones, overlaid with scrim on sm+ */}
                      <div className="sm:absolute sm:inset-x-0 sm:bottom-0 px-4 py-3.5 sm:px-6 sm:pt-14 sm:pb-5 bg-gray-900 sm:bg-transparent sm:bg-gradient-to-t sm:from-gray-950/90 sm:via-gray-950/55 sm:to-transparent text-white flex items-end justify-between gap-4">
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
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold shrink-0 whitespace-nowrap group-hover:bg-white/30 transition-colors">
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

          {/* Slide Indicators (Dots / Pills with Roving Tabindex) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1" role="tablist" aria-label="Slide indicators">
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

          {/* Responsive Thumbnail Strip */}
          <div
            className="mt-2 grid grid-cols-5 gap-2 sm:gap-3"
            aria-label="Slide thumbnails"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Select slide ${idx + 1}: ${slide.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  title={slide.title}
                  className={`relative aspect-video rounded-lg sm:rounded-xl overflow-hidden bg-slate-50 cursor-pointer p-0 transition-all duration-200 motion-reduce:transition-none ${
                    isActive
                      ? 'border-2 sm:border-[3px] border-[#e0502d] shadow-[0_4px_12px_rgba(224,80,45,0.22)]'
                      : 'border border-gray-200 opacity-80 hover:opacity-100 hover:border-gray-400'
                  }`}
                >
                  {failedImages[slide.id] ? (
                    <div className="w-full h-full flex items-center justify-center bg-emerald-50 text-[#12503f] text-[10px] font-semibold px-1 text-center">
                      {idx + 1}
                    </div>
                  ) : (
                    <img
                      src={slide.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => handleImageError(slide.id)}
                      className="w-full h-full object-cover block"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
