import { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANY, HERO_METRICS, MEDIA } from '../data/content.js';
import { SafeImage } from './SafeImage.jsx';

const HERO_SLIDES = [
  {
    id: 'digital-future',
    eyebrow: COMPANY.subtitle,
    headline: 'Building the Digital Future Together.',
    description:
      'Codeo Soft Solutions empowers startups, small businesses, and enterprises with innovative, reliable, and scalable technology — crafted with precision, delivered with purpose.',
    primaryLabel: 'Start a Project',
    primaryAction: 'contact',
    secondaryLabel: 'View Clients & Work',
    secondaryTarget: 'clients',
    image: MEDIA.heroMidnight,
  },
  {
    id: 'smart-platform',
    eyebrow: 'Flagship Product · Codeo Smart Platform',
    headline: 'Collaborate, Track, and Scale on One Unified Platform.',
    description:
      'Real-time team collaboration, smart project tracking, and scalable architecture engineered to grow smoothly from a 5-person startup to an enterprise operation.',
    primaryLabel: 'Explore Platform',
    primaryAction: 'product',
    secondaryLabel: 'Our Services',
    secondaryTarget: 'services',
    image: MEDIA.platformShowcase,
  },
  {
    id: 'training-programs',
    eyebrow: 'Mentor-Led Skill Development',
    headline: 'Launch Your Career in Tech & Digital Growth.',
    description:
      'Hands-on training programs in Cybersecurity, Web Development, and Digital Marketing — taught by active engineers and strategists working on real production systems.',
    primaryLabel: 'Explore Training',
    primaryAction: 'training',
    secondaryLabel: 'View Careers',
    secondaryTarget: 'careers',
    image: MEDIA.heroStudio,
  },
];

export function HeroSection({ onNavigateSection, onOpenCareers }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(media.matches);
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(goNext, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (delta > 45) goPrev();
      if (delta < -45) goNext();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const handleSecondaryClick = (target) => {
    if (target === 'careers') {
      onOpenCareers();
    } else {
      onNavigateSection(target);
    }
  };

  const currentSlide = HERO_SLIDES[activeIndex];
  const headlineWords = currentSlide.headline.split(' ');

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      className="relative bg-[#010225] text-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Crossfading background photography */}
      <div className="absolute inset-0 pointer-events-none">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <SafeImage
              src={slide.image}
              alt=""
              loading={idx === 0 ? 'eager' : 'lazy'}
              fallbackTitle={COMPANY.name}
              className="w-full h-full object-cover object-right opacity-85"
            />
          </div>
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#010225] via-[#010225]/90 to-[#010225]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#010225] via-transparent to-[#010225]/40"
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8 pt-16 pb-14 lg:pt-24 lg:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 min-h-[300px] sm:min-h-[330px]">
          <div className="max-w-2xl" key={currentSlide.id}>
            <p
              className="hero-fade-left text-xs font-medium tracking-[0.02em] text-[#C0F037] mb-5"
              style={{ '--anim-delay': '40ms' }}
            >
              {currentSlide.eyebrow}
            </p>

            <h1
              aria-label={currentSlide.headline}
              className="font-display font-bold tracking-[-0.025em] leading-[1.08] text-white"
              style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.8rem)' }}
            >
              {headlineWords.map((word, idx) => (
                <span key={`${word}-${idx}`} aria-hidden="true">
                  <span className="split-word-mask">
                    <span
                      className="hero-word-rise"
                      style={{ '--word-delay': `${90 + idx * 55}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                  {idx < headlineWords.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>

            <p
              className="hero-fade-left mt-6 text-base lg:text-lg leading-[1.68] text-[#CBD5E1] tracking-[0.01em] max-w-xl"
              style={{ '--anim-delay': '260ms' }}
            >
              {currentSlide.description}
            </p>

            <div
              className="hero-zoom-up mt-9 flex flex-wrap items-center gap-6"
              style={{ '--anim-delay': '380ms' }}
            >
              <button
                type="button"
                onClick={() => onNavigateSection(currentSlide.primaryAction)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {currentSlide.primaryLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleSecondaryClick(currentSlide.secondaryTarget)}
                className="text-sm font-medium text-white hover:text-[#7DD3FC] border-b border-white/30 hover:border-[#2699A2] pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {currentSlide.secondaryLabel}
              </button>
            </div>
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex items-center justify-between lg:justify-end gap-5 shrink-0">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive ? 'w-8 bg-[#C0F037]' : 'w-2 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous hero slide"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/25 text-white hover:bg-white/10 hover:border-[#2699A2] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next hero slide"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/25 text-white hover:bg-white/10 hover:border-[#2699A2] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Verified metrics strip */}
        <div
          key={`metrics-${activeIndex}`}
          className="hero-zoom-up mt-14 lg:mt-16 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-8"
          style={{ '--anim-delay': '460ms' }}
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-display font-bold text-3xl lg:text-4xl text-white tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#E2E8F0]">{metric.label}</p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
