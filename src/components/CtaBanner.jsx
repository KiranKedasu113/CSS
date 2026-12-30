import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/content.js';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

export function CtaBanner({ onStartProject }) {
  return (
    <section className="bg-brand-gradient text-white py-14 lg:py-16 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <AnimatedHeading
            text="Ready to transform your business with scalable software?"
            className="font-display font-bold tracking-[-0.02em] leading-[1.15] text-white"
            style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)' }}
          />
          <ScrollReveal animation="fade-left" delay={140}>
            <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
              Talk directly with our Hyderabad engineering team — initial project consultations
              are always free.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal
          animation="zoom-in"
          delay={220}
          className="flex flex-wrap items-center gap-4 shrink-0"
        >
          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#010225] bg-[#C0F037] hover:bg-[#b0df2c] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Project
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/40 hover:border-white hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
