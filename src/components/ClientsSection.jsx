import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLIENTS, CLIENT_FILTERS, CLIENT_STATS } from '../data/content.js';
import { Carousel } from './Carousel.jsx';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

export function ClientsSection({ onSelectClient }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredClients =
    activeFilter === 'all'
      ? CLIENTS
      : CLIENTS.filter((client) => client.type === activeFilter);

  return (
    <section id="clients" className="bg-[#EFF1FF] py-20 lg:py-28 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <ScrollReveal animation="fade-left" delay={30}>
              <p className="text-xs font-medium text-[#354B98] mb-3">
                Clients & Strategic Partners
              </p>
            </ScrollReveal>

            <AnimatedHeading
              text="Trusted partnerships across industries and communities."
              className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0E27]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)' }}
            />

            <ScrollReveal animation="fade-left" delay={140}>
              <p className="mt-4 text-base leading-relaxed text-[#3A435E]">
                Browse our active clients and MOU partners in the slider below. Click any card to
                inspect full project details and focus areas.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal animation="fade-left" delay={200}>
            <div
              role="tablist"
              aria-label="Filter clients and partners"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/80 border border-[#D8DDF2] rounded-lg self-start lg:self-auto"
            >
              {CLIENT_FILTERS.map((filter) => {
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

        {/* Client overview stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-b border-[#D8DDF2] py-6 mb-10">
          {CLIENT_STATS.map((stat, idx) => (
            <ScrollReveal key={stat.label} animation="zoom-in" delay={80 + idx * 70}>
              <p className="font-display font-bold text-2xl sm:text-3xl tabular-nums text-[#0A0E27]">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-[#5A647E]">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>

        {/* Dynamic Clients & Partners Carousel */}
        <ScrollReveal animation="zoom-in" delay={180} duration={900}>
        <Carousel
          key={activeFilter}
          items={filteredClients}
          label="Clients and partners slider"
          desktopSlides={filteredClients.length >= 3 ? 3 : filteredClients.length}
          tabletSlides={Math.min(2, filteredClients.length)}
          mobileSlides={1}
          intervalMs={3800}
          variant="light"
          renderItem={(client) => (
            <button
              type="button"
              onClick={() => onSelectClient(client)}
              className={`group h-full w-full text-left flex flex-col justify-between p-7 rounded-xl border transition-colors duration-200 cursor-pointer ${
                client.featured
                  ? 'bg-[#010225] border-[#1E2554] hover:border-[#2699A2] text-white'
                  : 'bg-white border-[#DCE1F0] hover:border-[#354B98]/60 text-[#0A0E27]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    aria-hidden="true"
                    className={`w-11 h-11 rounded-lg font-display font-bold text-xs flex items-center justify-center shrink-0 ${
                      client.featured
                        ? 'bg-brand-gradient text-white'
                        : client.type === 'mou'
                        ? 'bg-[#010225] text-[#C0F037]'
                        : 'bg-[#EFF1FF] text-[#354B98]'
                    }`}
                  >
                    {client.initials}
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0 ${
                      client.featured
                        ? 'text-[#C0F037]'
                        : 'text-[#5A647E] group-hover:text-[#2699A2]'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <p
                  className={`text-xs font-mono tabular-nums mb-1.5 ${
                    client.featured ? 'text-[#C0F037]' : 'text-[#354B98]'
                  }`}
                >
                  {client.number}. {client.featured ? 'Featured Client' : client.typeLabel}
                </p>

                <h3
                  className={`font-display text-xl font-bold leading-snug ${
                    client.featured ? 'text-white' : 'text-[#0A0E27]'
                  }`}
                >
                  {client.fullName}
                </h3>

                {client.lead && (
                  <p className={`mt-1 text-xs ${client.featured ? 'text-[#94A3B8]' : 'text-[#2699A2]'}`}>
                    Lead: {client.lead}
                  </p>
                )}

                <p
                  className={`mt-3 text-sm leading-relaxed line-clamp-3 ${
                    client.featured ? 'text-[#CBD5E1]' : 'text-[#3A435E]'
                  }`}
                >
                  {client.summary}
                </p>
              </div>

              <p
                className={`mt-6 pt-4 border-t text-xs ${
                  client.featured
                    ? 'border-white/12 text-[#94A3B8]'
                    : 'border-[#E5E7EB] text-[#5A647E]'
                }`}
              >
                {client.sector} · {client.services[0]}
              </p>
            </button>
          )}
        />
        </ScrollReveal>
      </div>
    </section>
  );
}
