import { ArrowUpRight, Shield, Code2, TrendingUp } from 'lucide-react';
import { TRAINING_PROGRAMS } from '../data/content.js';
import { Carousel } from './Carousel.jsx';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

const TRACK_ICONS = {
  cybersecurity: Shield,
  'web-development': Code2,
  'digital-marketing': TrendingUp,
};

export function TrainingSection({ onSelectProgram }) {
  return (
    <section
      id="training"
      className="bg-white py-20 lg:py-28 border-b border-[#E5E7EB] overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <ScrollReveal animation="fade-left" delay={30}>
              <p className="text-xs font-medium text-[#2699A2] mb-3">
                Skill Development & Training
              </p>
            </ScrollReveal>

            <AnimatedHeading
              text="Practical training led by working engineers."
              className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0E27]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)' }}
            />

            <ScrollReveal animation="fade-left" delay={140}>
              <p className="mt-4 text-base leading-relaxed text-[#3A435E]">
                Swipe through our hands-on training tracks in Cybersecurity, Web Development, and
                Digital Marketing. Click any program to view its full syllabus.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal animation="fade-left" delay={200}>
            <p className="text-xs text-[#5A647E] shrink-0">
              Mentor-Led · Project-Based · Practical Labs
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal animation="zoom-in" delay={160} duration={900}>
          <Carousel
            items={TRAINING_PROGRAMS}
            label="Training programs slider"
            desktopSlides={2}
            tabletSlides={2}
            mobileSlides={1}
            intervalMs={4600}
            variant="light"
            renderItem={(program) => {
              const Icon = TRACK_ICONS[program.id] ?? Code2;
              return (
                <button
                  type="button"
                  onClick={() => onSelectProgram(program)}
                  className="group h-full w-full text-left flex flex-col justify-between p-7 lg:p-8 bg-[#EFF1FF]/55 border border-[#DCE1F0] hover:border-[#354B98]/60 hover:bg-white rounded-xl transition-all duration-200 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div
                        aria-hidden="true"
                        className="w-11 h-11 rounded-lg bg-brand-gradient text-white flex items-center justify-center shrink-0"
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#5A647E] group-hover:text-[#2699A2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-xs font-mono tabular-nums text-[#354B98] mb-2">
                      {program.number}. {program.format}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0A0E27]">
                      {program.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#3A435E]">
                      {program.shortDescription}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#D8DDF2] space-y-2">
                    <p className="text-xs font-medium text-[#0A0E27]">
                      {program.outcomes.join(' · ')}
                    </p>
                    <p className="text-xs text-[#5A647E]">{program.audience}</p>
                  </div>
                </button>
              );
            }}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
