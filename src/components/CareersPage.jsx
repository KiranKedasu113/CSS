import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CAREER_FILTER_TABS,
  CAREER_PERKS,
  CAREER_VALUES,
  COMPANY,
  JOB_OPENINGS,
} from '../data/content.js';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

const GENERAL_ROLE = {
  id: 'general-application',
  number: '00',
  title: 'General Application',
  departmentLabel: 'Open Talent',
  type: 'Full-Time / Internship',
  location: 'Hyderabad · Hybrid / On-site',
  summary:
    'Do not see an exact role listed right now? Share your CV, skills, and the area where you want to contribute — we are always glad to meet driven engineers, designers, trainers, and growth specialists.',
  responsibilities: [],
  requirements: [],
};

export function CareersPage({ onBackHome, onApplyRole }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredRoles =
    activeFilter === 'all'
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((role) => role.department === activeFilter);

  return (
    <div className="bg-white overflow-x-clip">
      <section className="bg-[#010225] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Home
          </button>

          <div className="max-w-2xl">
            <p
              className="hero-fade-left text-xs font-medium tracking-[0.02em] text-[#C0F037] mb-4"
              style={{ '--anim-delay': '40ms' }}
            >
              Careers at {COMPANY.name}
            </p>
            <AnimatedHeading
              as="h1"
              text="Build your career with us."
              className="font-display font-bold tracking-[-0.025em] leading-[1.08] text-white"
              style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.6rem)' }}
            />
            <p
              className="hero-fade-left mt-6 text-base lg:text-lg leading-[1.68] text-[#CBD5E1]"
              style={{ '--anim-delay': '220ms' }}
            >
              Join a team of developers, designers, and technology specialists committed to
              crafting reliable, future-ready software and practical training programs that make a
              real difference.
            </p>

            <div
              className="hero-zoom-up mt-8 flex flex-wrap items-center gap-6"
              style={{ '--anim-delay': '340ms' }}
            >
              <a
                href="#open-positions"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
              >
                View Open Roles
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onApplyRole(GENERAL_ROLE)}
                className="text-sm font-medium text-white hover:text-[#7DD3FC] border-b border-white/30 hover:border-[#2699A2] pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Send Your CV
              </button>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CAREER_VALUES.map((value, idx) => (
              <ScrollReveal key={value.number} animation="zoom-in" delay={80 + idx * 80}>
                <span className="font-mono text-xs tabular-nums text-[#C0F037]">
                  {value.number}.
                </span>
                <h2 className="mt-2 font-display text-lg font-semibold text-white">
                  {value.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {value.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="open-positions" className="bg-[#EFF1FF] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <ScrollReveal animation="fade-left" delay={30}>
                <p className="text-xs font-medium text-[#354B98] mb-3">Open Positions</p>
              </ScrollReveal>
              <AnimatedHeading
                text="Find your next role in Hyderabad."
                className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0E27]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
              />
            </div>

            <ScrollReveal animation="fade-left" delay={140}>
              <div
                role="tablist"
                aria-label="Filter open roles by department"
                className="inline-flex items-center gap-1 p-1 bg-white/80 border border-[#D8DDF2] rounded-lg self-start lg:self-auto"
              >
                {CAREER_FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-brand-gradient text-white'
                          : 'text-[#3A435E] hover:text-[#0A0E27]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>

          <div className="space-y-5">
            {filteredRoles.map((role, idx) => (
              <ScrollReveal key={role.id} animation="zoom-in" delay={100 + idx * 100}>
                <div className="bg-white border border-[#DCE1F0] hover:border-[#354B98]/50 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors">
                  <div className="max-w-2xl">
                    <p className="text-xs font-mono tabular-nums text-[#354B98] mb-2">
                      {role.number}. {role.departmentLabel} · {role.type} · {role.location}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#0A0E27]">
                      {role.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#3A435E]">
                      {role.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onApplyRole(role)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer"
                  >
                    Apply Now
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <ScrollReveal animation="fade-left" delay={30}>
              <p className="text-xs font-medium text-[#2699A2] mb-3">Life at Codeo</p>
            </ScrollReveal>
            <AnimatedHeading
              text="Why work with us."
              className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0E27]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
            />
            <ScrollReveal animation="fade-left" delay={140}>
              <p className="mt-4 text-base leading-relaxed text-[#3A435E]">
                We invest in our people as much as our products — combining real client ownership
                with continuous technical mentorship.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-[#E5E7EB] pt-10">
            {CAREER_PERKS.map((perk, idx) => (
              <ScrollReveal key={perk.number} animation="zoom-in" delay={80 + idx * 70}>
                <span className="font-mono text-xs tabular-nums text-[#354B98]">
                  {perk.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0A0E27]">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A647E]">
                  {perk.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-gradient text-white py-14 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <AnimatedHeading
              text="Don’t see your exact role?"
              className="font-display font-bold tracking-[-0.02em] leading-[1.15] text-white"
              style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.2rem)' }}
            />
            <ScrollReveal animation="fade-left" delay={140}>
              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
                Send us your CV and let us know how you would like to contribute to our software
                engineering, digital marketing, or training teams.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal animation="zoom-in" delay={220}>
            <button
              type="button"
              onClick={() => onApplyRole(GENERAL_ROLE)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#010225] bg-[#C0F037] hover:bg-[#b0df2c] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer"
            >
              Submit General Application
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
