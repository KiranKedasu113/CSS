import { ABOUT_HIGHLIGHTS, FOUNDERS, MEDIA, PURPOSE } from '../data/content.js';
import { SafeImage } from './SafeImage.jsx';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <ScrollReveal animation="zoom-in" duration={900}>
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#EFF1FF]">
                <SafeImage
                  src={MEDIA.whyChooseTeam}
                  alt="Codeo Soft Solutions team collaborating over software architecture blueprints"
                  fallbackTitle="Codeo Soft Solutions Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={140} className="border-t border-[#E5E7EB] pt-6">
              <p className="text-xs font-medium text-[#354B98] mb-4">Led by Our Founder</p>
              <div className="space-y-4">
                {FOUNDERS.map((founder) => (
                  <div key={founder.name} className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-lg bg-brand-gradient text-white font-display font-semibold text-sm flex items-center justify-center shrink-0"
                    >
                      {founder.initials}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-base text-[#0A0E27]">
                        {founder.name}
                      </p>
                      <p className="text-xs font-medium text-[#2699A2] mb-1">{founder.role}</p>
                      <p className="text-xs leading-relaxed text-[#5A647E]">{founder.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <ScrollReveal animation="fade-left" delay={40}>
                <p className="text-xs font-medium text-[#354B98] mb-3">
                  About Codeo Soft Solutions
                </p>
              </ScrollReveal>

              <AnimatedHeading
                text="A passion for creating smart, scalable digital ecosystems."
                className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0E27]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)' }}
              />

              <ScrollReveal animation="fade-left" delay={160}>
                <p className="mt-5 text-[15px] leading-[1.7] text-[#3A435E]">
                  Founded in Hyderabad on the belief that dependable technology should be
                  accessible to every business, Codeo Soft Solutions specializes in transforming
                  ideas into secure, high-performance software applications that streamline
                  operations and drive long-term growth.
                </p>
              </ScrollReveal>

              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#E5E7EB] pt-8">
                {ABOUT_HIGHLIGHTS.map((item, idx) => (
                  <ScrollReveal key={item.number} animation="zoom-in" delay={120 + idx * 80}>
                    <span className="font-mono text-xs tabular-nums text-[#2699A2]">
                      {item.number}.
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-[#0A0E27]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5A647E]">
                      {item.description}
                    </p>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-8">
              <ScrollReveal animation="fade-left" delay={200}>
                <h3 className="font-display text-sm font-semibold text-[#354B98] mb-2">
                  Our Mission
                </h3>
                <p className="text-sm leading-relaxed text-[#3A435E]">{PURPOSE.mission}</p>
              </ScrollReveal>
              <ScrollReveal animation="fade-left" delay={300}>
                <h3 className="font-display text-sm font-semibold text-[#2699A2] mb-2">
                  Our Vision
                </h3>
                <p className="text-sm leading-relaxed text-[#3A435E]">{PURPOSE.vision}</p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
