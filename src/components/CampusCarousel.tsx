import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';

export interface SceneLabel {
  text: string;
  positionClass: string;
}

export interface AnnouncementItem {
  label: string;
  text: string;
  onClick: () => void;
}

export interface CarouselSlide {
  id: number;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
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
  announcements?: AnnouncementItem[];
}

export default function CampusCarousel({
  slides,
  activeIndex,
  onChangeIndex,
  onOpenLightbox,
  isLightboxOpen = false,
  autoplayIntervalMs = 4500,
  announcements = [],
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

  const goToSlide = (targetIndex: number) => {
    const normalized = ((targetIndex % slides.length) + slides.length) % slides.length;
    setAnnounceManually(true);
    onChangeIndex(normalized);
  };

  const goToPrev = () => {
    goToSlide(activeIndex - 1);
  };

  const goToNext = () => {
    goToSlide(activeIndex + 1);
  };

  const handleCarouselKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        goToPrev();
        break;
      case 'ArrowRight':
        event.preventDefault();
        goToNext();
        break;
      case 'Home':
        event.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        event.preventDefault();
        goToSlide(slides.length - 1);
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
      className="w-full bg-[#f6f7f5]"
    >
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
          {/* Single-line live scrolling announcement strip below navigation bar (inside the image) */}
          {announcements.length > 0 && (
            <div
              role="region"
              aria-label="Live announcements"
              className="announcement-ticker absolute inset-x-0 top-0 z-20 h-10 bg-white/90 backdrop-blur-sm border-b border-black/10 overflow-hidden flex items-stretch"
            >
              <div
                className="shrink-0 bg-[#12503f] text-white px-4 sm:px-5 flex items-center text-[13px] sm:text-sm font-bold tracking-wide whitespace-nowrap z-10 select-none"
                style={{ fontFamily: '"Bricolage Grotesque", Figtree, sans-serif' }}
              >
                Announcement
              </div>
              <div className="flex-1 min-w-0 overflow-hidden flex items-center">
                <div className="announcement-ticker-track">
                  {[0, 1].map((copyIdx) => {
                    const isClone = copyIdx === 1;
                    return (
                      <div
                        key={copyIdx}
                        aria-hidden={isClone}
                        className={`flex items-center shrink-0 ${isClone ? 'announcement-ticker-clone' : ''}`}
                      >
                        {announcements.map((item, idx) => (
                          <React.Fragment key={`${copyIdx}-${item.label}-${idx}`}>
                            <button
                              type="button"
                              tabIndex={isClone ? -1 : 0}
                              onClick={item.onClick}
                              className="inline-flex items-center gap-2 text-black text-[13px] sm:text-sm font-medium leading-none whitespace-nowrap bg-transparent border-0 px-4 py-2 cursor-pointer hover:underline focus-visible:underline"
                            >
                              <span className="font-bold text-black shrink-0">{item.label}:</span>
                              <span className="text-black">{item.text}</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0 text-black" aria-hidden="true" />
                            </button>
                            <span className="text-black/45 text-sm select-none px-2" aria-hidden="true">
                              |
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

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
                      className={`relative w-full h-[clamp(260px,54vw,380px)] sm:h-[clamp(440px,calc(100svh-116px),780px)] overflow-hidden ${
                        slide.frameClassName ?? 'bg-[#dcebe4]'
                      }`}
                    >
                      {isBroken ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-6 text-center bg-white text-[#12503f]">
                          <ImageOff className="w-10 h-10 opacity-70" aria-hidden="true" />
                        </div>
                      ) : (
                        <>
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            referrerPolicy="no-referrer"
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            onError={() => handleImageError(slide.id)}
                            className={`hero-slide-image w-full h-full ${fitClass} block transition-transform duration-500 ease-out group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                            style={{ objectPosition: slide.imagePosition ?? (slide.imageFit === 'contain' ? 'center' : 'center 45%') }}
                          />
                          <div className="hero-image-bottom-glow" aria-hidden="true" />
                        </>
                      )}

                      {/* Subtle integrated scene labels inside the illustration */}
                      {slide.sceneLabels && slide.sceneLabels.length > 0 && (
                        <div className="pointer-events-none absolute top-10 inset-x-0 bottom-0" aria-hidden="true">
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

                    {/* Intentionally no visible caption: keep the hero image clear. */}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="hero-copy-overlay pointer-events-none absolute inset-0 z-10 flex items-end">
            <div className="hero-copy-inner">
              <span className="hero-copy-eyebrow">H.M. College of Science &amp; Technology · Manjeri</span>
              <h1 id={headingId}>
                <span className="hero-word">A</span>{' '}
                <span className="hero-word">better</span>{' '}
                <span className="hero-word">place</span>{' '}
                <span className="hero-word">to</span>{' '}
                <span className="hero-word">learn,</span><br className="hidden sm:block" />{' '}
                <span className="hero-word">grow,</span>{' '}
                <span className="hero-word">and</span>{' '}
                <span className="hero-word">succeed.</span>
              </h1>
              <p>Build knowledge, discover your strengths, and prepare for what’s next.</p>
            </div>
          </div>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                className="carousel-nav-btn carousel-nav-prev"
                aria-label="Previous slide"
                onClick={goToPrev}
              >
                <ChevronLeft
                  className="carousel-nav-icon"
                  aria-hidden="true"
                  stroke="#ffffff"
                  strokeWidth={2.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </button>
              <button
                type="button"
                className="carousel-nav-btn carousel-nav-next"
                aria-label="Next slide"
                onClick={goToNext}
              >
                <ChevronRight
                  className="carousel-nav-icon"
                  aria-hidden="true"
                  stroke="#ffffff"
                  strokeWidth={2.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
