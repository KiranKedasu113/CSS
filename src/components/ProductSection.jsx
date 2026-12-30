import { ArrowRight } from 'lucide-react';
import { FLAGSHIP_PRODUCT } from '../data/content.js';
import { SafeImage } from './SafeImage.jsx';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

export function ProductSection({ onRequestDemo }) {
  return (
    <section id="product" className="bg-white py-20 lg:py-28 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <ScrollReveal animation="fade-left" delay={30}>
              <p className="text-xs font-medium text-[#2699A2] mb-3">
                {FLAGSHIP_PRODUCT.eyebrow} · {FLAGSHIP_PRODUCT.name}
              </p>
            </ScrollReveal>

            <AnimatedHeading
              text={FLAGSHIP_PRODUCT.headline}
              className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0E27]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)' }}
            />

            <ScrollReveal animation="fade-left" delay={150}>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#3A435E] max-w-xl">
                {FLAGSHIP_PRODUCT.description}
              </p>
            </ScrollReveal>

            <div className="mt-8 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {FLAGSHIP_PRODUCT.features.map((feature, idx) => (
                <ScrollReveal
                  key={feature.number}
                  animation="fade-left"
                  delay={180 + idx * 80}
                  className="py-5 flex items-start gap-4"
                >
                  <span className="font-mono text-xs tabular-nums text-[#354B98] pt-1 shrink-0">
                    {feature.number}.
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0A0E27]">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5A647E]">
                      {feature.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal animation="zoom-in" delay={340}>
              <button
                type="button"
                onClick={onRequestDemo}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all duration-150 cursor-pointer"
              >
                Request Platform Walkthrough
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal animation="zoom-in" delay={120} duration={950}>
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#EFF1FF]">
                <SafeImage
                  src={FLAGSHIP_PRODUCT.image}
                  alt={FLAGSHIP_PRODUCT.imageAlt}
                  fallbackTitle={FLAGSHIP_PRODUCT.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#E5E7EB] pt-6">
              {FLAGSHIP_PRODUCT.metrics.map((metric, idx) => (
                <ScrollReveal key={metric.label} animation="zoom-in" delay={200 + idx * 70}>
                  <p className="font-display font-bold text-2xl tabular-nums text-brand-gradient">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#5A647E]">{metric.label}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
