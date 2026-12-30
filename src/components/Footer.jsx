import { COMPANY, SERVICES } from '../data/content.js';

export function Footer({ onNavigateSection, onOpenCareers, onSelectServiceById }) {
  return (
    <footer className="bg-[#010225] text-[#CBD5E1] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigateSection('top')}
              className="font-display text-xl font-bold tracking-tight text-white cursor-pointer"
            >
              {COMPANY.name}
            </button>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] max-w-sm">
              {COMPANY.tagline}. Delivering custom software, web & mobile apps, cloud solutions,
              IT consulting, and hands-on technology training from Hyderabad, India.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#94A3B8] max-w-sm">
              {COMPANY.address}
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-display text-sm font-semibold text-white mb-4">Company</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('training')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Training
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('clients')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Clients & Partners
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCareers}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-display text-sm font-semibold text-white mb-4">Services</p>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceById(service.id)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-display text-sm font-semibold text-white mb-4">Connect</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {COMPANY.phoneDisplay} (WhatsApp)
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY.websiteDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <p>© {COMPANY.year} {COMPANY.name}. All rights reserved.</p>
          <p>Hyderabad, Telangana, India</p>
        </div>
      </div>
    </footer>
  );
}
