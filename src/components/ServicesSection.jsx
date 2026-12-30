import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, SERVICE_FILTERS } from '../data/content.js';
import { SafeImage } from './SafeImage.jsx';
import { Carousel } from './Carousel.jsx';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

export function ServicesSection({ onSelectService }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="bg-[#EFF1FF] py-20 lg:py-28 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <ScrollReveal animation="fade-left" delay={30}>
              <p className="text-xs font-medium text-[#354B98] mb-3">Our Services</p>
            </ScrollReveal>

            <AnimatedHeading
              text="Expert IT services built for every stage of growth."
              className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0E27]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)' }}
            />

            <ScrollReveal animation="fade-left" delay={140}>
              <p className="mt-4 text-base leading-relaxed text-[#3A435E]">
                Swipe or use the arrows to browse all service disciplines. Select any card to view
                deliverables and capabilities.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal animation="fade-left" delay={200}>
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/80 border border-[#D8DDF2] rounded-lg self-start lg:self-auto"
            >
              {SERVICE_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-brand-gradient text-white'
                        : 'text-[#3A435E] hover:text-[#0A0E27]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal animation="zoom-in" delay={160} duration={900}>
          <Carousel
            key={activeFilter}
            items={filteredServices}
            label="Codeo Soft Solutions services"
            desktopSlides={filteredServices.length >= 3 ? 3 : filteredServices.length}
            tabletSlides={Math.min(2, filteredServices.length)}
            mobileSlides={1}
            intervalMs={4200}
            variant="light"
            renderItem={(service) => (
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="group h-full w-full text-left flex flex-col justify-between bg-white border border-[#DCE1F0] hover:border-[#354B98]/60 rounded-xl overflow-hidden transition-colors duration-200 cursor-pointer"
              >
                <div>
                  {service.image ? (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E9F8] border-b border-[#DCE1F0]">
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/10] w-full bg-[#010225] border-b border-[#DCE1F0] p-6 flex flex-col justify-between">
                      <span className="font-mono text-xs tabular-nums text-[#C0F037]">
                        {service.number}. {service.categoryLabel}
                      </span>
                      <p className="font-display text-xl font-bold text-white leading-snug">
                        {service.title}
                      </p>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <span className="text-xs font-mono tabular-nums text-[#354B98]">
                        {service.number}. {service.categoryLabel}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#5A647E] group-hover:text-[#2699A2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#0A0E27] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#3A435E] line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <p className="mx-6 mb-6 pt-4 border-t border-[#E5E7EB] text-xs text-[#5A647E]">
                  {service.capabilities.slice(0, 3).join(' · ')}
                </p>
              </button>
            )}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
