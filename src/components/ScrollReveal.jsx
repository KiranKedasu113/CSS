import { useEffect, useRef, useState } from 'react';

/**
 * ScrollReveal pops elements into view only when the user scrolls to them,
 * matching the fade-left / zoom-in / fade-up rhythm of livfonsitsolutions.com.
 */
export function ScrollReveal({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 850,
  className = '',
  as: Tag = 'div',
  threshold = 0.14,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const animClass =
    animation === 'zoom-in'
      ? 'reveal-zoom-in'
      : animation === 'fade-left'
      ? 'reveal-fade-left'
      : animation === 'fade-right'
      ? 'reveal-fade-right'
      : 'reveal-fade-up';

  return (
    <Tag
      ref={ref}
      className={`reveal-item ${animClass} ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{
        '--reveal-delay': `${delay}ms`,
        '--reveal-duration': `${duration}ms`,
      }}
    >
      {children}
    </Tag>
  );
}

/**
 * AnimatedHeading renders a word-by-word masked rise animation inspired by
 * text-anime-style-3 on livfonsitsolutions.com as the heading scrolls into view.
 */
export function AnimatedHeading({
  text,
  as: Tag = 'h2',
  className = '',
  style = {},
  staggerMs = 45,
  startDelayMs = 60,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Tag
      ref={ref}
      aria-label={text}
      className={`${isVisible ? 'is-visible' : ''} ${className}`}
      style={style}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <span className="split-word-mask">
            <span
              className="split-word-inner"
              style={{
                '--word-delay': `${startDelayMs + index * staggerMs}ms`,
              }}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
