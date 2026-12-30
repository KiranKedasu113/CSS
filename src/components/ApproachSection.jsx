import { ArrowRight, Check } from 'lucide-react';
import { APPROACH_STEPS, STAGE_PROFILES } from '../data/content.js';
import { Carousel } from './Carousel.jsx';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

export function ApproachSection({ activeStage, onStageChange, onDiscussStage }) {
  const currentProfile =
    STAGE_PROFILES.find((profile) => profile.id === activeStage) ?? STAGE_PROFILES[0];

  return (
    <section id="approach" className="bg-[#010225] text-white py-20 lg:py-28 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <ScrollReveal animation="fade-left" delay={30}>
            <p className="text-xs font-medium tracking-[0.02em] text-[#C0F037] mb-3">
              Our Approach
            </p>
          </ScrollReveal>

          <AnimatedHeading
            text="A clear, transparent process for every project we build."
            className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-white"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)' }}
          />

          <ScrollReveal animation="fade-left" delay={140}>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#CBD5E1] tracking-[0.01em]">
              From listening deeply to business objectives before writing code to supporting your
              systems well beyond launch, slide through every step of how we deliver.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal animation="zoom-in" delay={160} duration={900}>
          <Carousel
            items={APPROACH_STEPS}
            label="Five-step project approach slider"
            desktopSlides={3}
            tabletSlides={2}
            mobileSlides={1}
            intervalMs={4800}
            variant="dark"
            renderItem={(step) => (
              <div className="h-full bg-[#0A0E38] border border-white/12 hover:border-[#2699A2]/70 rounded-xl p-7 flex flex-col justify-between transition-colors">
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#C0F037]">
                    Step {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white tracking-[-0.01em] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] tracking-[0.01em]">
                    {step.description}
                  </p>
                </div>
                <div
                  className="mt-6 h-[2px] w-12 bg-brand-gradient rounded-full"
                  aria-hidden="true"
                />
              </div>
            )}
          />
        </ScrollReveal>

        <div className="mt-20 pt-16 border-t border-white/12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-xl">
              <ScrollReveal animation="fade-left" delay={40}>
                <p className="text-xs font-medium text-[#7DD3FC] mb-2">Engagement Fit</p>
              </ScrollReveal>
              <AnimatedHeading
                as="h3"
                text="Tailored to your stage of business."
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
              />
            </div>

            <ScrollReveal animation="fade-left" delay={140}>
              <div
                role="tablist"
                aria-label="Select business stage"
                className="inline-flex items-center gap-1 p-1 bg-white/8 border border-white/12 rounded-lg self-start lg:self-auto"
              >
                {STAGE_PROFILES.map((stage) => {
                  const isSelected = stage.id === activeStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => onStageChange(stage.id)}
                      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-brand-gradient text-white'
                          : 'text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal animation="zoom-in" delay={160} duration={900}>
            <div
              key={currentProfile.id}
              className="hero-zoom-up bg-[#0A0E38] border border-white/12 rounded-xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              style={{ '--anim-delay': '0ms' }}
            >
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[#94A3B8] mb-2">
                  For {currentProfile.label}
                </p>
                <h4 className="font-display text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-white max-w-xl">
                  {currentProfile.headline}
                </h4>
                <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#CBD5E1] max-w-xl">
                  {currentProfile.summary}
                </p>

                <div className="mt-7 pt-6 border-t border-white/10">
                  <p className="text-xs font-medium text-[#94A3B8] mb-2">Recommended Services</p>
                  <p className="text-sm font-medium text-white leading-relaxed">
                    {currentProfile.recommendedServices.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between lg:border-l lg:border-white/10 lg:pl-10">
                <div>
                  <p className="text-xs font-medium text-[#94A3B8] mb-4">Delivery Focus</p>
                  <ul className="space-y-3">
                    {currentProfile.deliveryFocus.map((focus) => (
                      <li key={focus} className="flex items-start gap-3 text-sm text-[#E2E8F0]">
                        <Check
                          className="w-4 h-4 text-[#C0F037] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{focus}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 pt-5 border-t border-white/10 text-xs text-[#94A3B8]">
                    Cadence: <span className="text-white font-medium">{currentProfile.cadence}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onDiscussStage(currentProfile.id, currentProfile.recommendedServices)
                  }
                  className="mt-7 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all duration-150 self-start cursor-pointer"
                >
                  Plan Your {currentProfile.label.replace(/s$/, '')} Project
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
