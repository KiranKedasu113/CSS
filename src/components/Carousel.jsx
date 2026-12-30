import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Carousel({
  items,
  renderItem,
  label = 'Content slider',
  autoPlay = true,
  intervalMs = 4500,
  desktopSlides = 3,
  tabletSlides = 2,
  mobileSlides = 1,
  variant = 'light',
  className = '',
  gapClass = 'gap-6',
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(desktopSlides);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef(null);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(media.matches);
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  // Responsive visible slide count
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(mobileSlides);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(tabletSlides);
      } else {
        setSlidesPerView(desktopSlides);
      }
    };
    updateSlides();
    window.addEventListener('resize', updateSlides);
    return () => window.removeEventListener('resize', updateSlides);
  }, [desktopSlides, tabletSlides, mobileSlides]);

  const effectivePerView = Math.min(slidesPerView, Math.max(items.length, 1));
  const maxIndex = Math.max(0, items.length - effectivePerView);

  // Reset or clamp index when items change (e.g. via filter tabs)
  useEffect(() => {
    setCurrentIndex((prev) => (prev > maxIndex ? 0 : prev));
  }, [maxIndex, items.length]);

  const goNext = useCallback(() => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Smooth auto-play paused on hover/focus or reduced motion
  useEffect(() => {
    if (!autoPlay || isPaused || prefersReducedMotion || maxIndex === 0) return;
    const timer = window.setInterval(goNext, intervalMs);
    return () => window.clearInterval(timer);
  }, [autoPlay, isPaused, prefersReducedMotion, maxIndex, intervalMs, goNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (delta > 45) {
        goPrev();
      } else if (delta < -45) {
        goNext();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const isDark = variant === 'dark';
  const totalPages = maxIndex + 1;

  // Percentage step per slide item
  const slideWidthPct = 100 / effectivePerView;
  const translatePct = currentIndex * slideWidthPct;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={`relative ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      }}
    >
      {/* Viewport */}
      <div
        className="overflow-hidden -mx-3"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transform: `translate3d(-${translatePct}%, 0, 0)`,
          }}
        >
          {items.map((item, idx) => (
            <div
              key={item.id ?? idx}
              style={{ flex: `0 0 ${slideWidthPct}%`, maxWidth: `${slideWidthPct}%` }}
              className={`px-3 ${gapClass ? '' : ''}`}
            >
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>

      {/* Controls: Prev/Next + pagination dots */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label={`${label} slides`}>
            {Array.from({ length: totalPages }).map((_, dotIdx) => {
              const isActive = dotIdx === currentIndex;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${dotIdx + 1} of ${totalPages}`}
                  onClick={() => setCurrentIndex(dotIdx)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'w-7 bg-[#C0F037]'
                        : 'w-7 bg-brand-gradient'
                      : isDark
                      ? 'w-2 bg-white/30 hover:bg-white/60'
                      : 'w-2 bg-[#CBD5E1] hover:bg-[#354B98]/60'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-mono tabular-nums mr-2 hidden sm:inline ${
                isDark ? 'text-[#94A3B8]' : 'text-[#5A647E]'
              }`}
            >
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(totalPages).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/20 text-white hover:bg-white/10 hover:border-[#2699A2]'
                  : 'border-[#D8DDF2] bg-white text-[#0A0E27] hover:border-[#354B98] hover:text-[#354B98]'
              }`}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/20 text-white hover:bg-white/10 hover:border-[#2699A2]'
                  : 'border-[#D8DDF2] bg-white text-[#0A0E27] hover:border-[#354B98] hover:text-[#354B98]'
              }`}
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
