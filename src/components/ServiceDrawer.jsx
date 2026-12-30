import { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { SafeImage } from './SafeImage.jsx';

export function ServiceDrawer({ service, onClose, onRequestService }) {
  useEffect(() => {
    if (!service) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-drawer-title"
    >
      <button
        type="button"
        aria-label="Close service details"
        onClick={onClose}
        className="fixed inset-0 bg-[#010225]/55 backdrop-blur-[2px] cursor-pointer"
      />

      <aside className="relative z-10 w-full max-w-lg bg-white h-full overflow-y-auto border-l border-[#E5E7EB] flex flex-col justify-between shadow-xl">
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-5 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
            <span className="text-xs font-mono tabular-nums text-[#354B98]">
              {service.number}. {service.categoryLabel}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#3A435E] hover:text-[#0A0E27] hover:bg-[#EFF1FF] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {service.image && (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFF1FF] border-b border-[#E5E7EB]">
              <SafeImage
                src={service.image}
                alt={service.imageAlt ?? service.title}
                fallbackTitle={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="px-6 py-8 space-y-8">
            <div>
              <h2
                id="service-drawer-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0E27]"
              >
                {service.title}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#3A435E]">{service.overview}</p>
            </div>

            <div className="pt-6 border-t border-[#E5E7EB]">
              <h3 className="text-sm font-semibold text-[#0A0E27] mb-4">Typical Deliverables</h3>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#3A435E]">
                    <Check
                      className="w-4 h-4 text-[#2699A2] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#E5E7EB]">
              <h3 className="text-sm font-semibold text-[#0A0E27] mb-2">Core Capabilities</h3>
              <p className="text-sm leading-relaxed text-[#5A647E]">
                {service.capabilities.join(' · ')}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E5E7EB]">
              <h3 className="text-sm font-semibold text-[#0A0E27] mb-2">Best Suited For</h3>
              <p className="text-sm leading-relaxed text-[#3A435E]">{service.idealFor}</p>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 p-6 bg-[#EFF1FF] border-t border-[#DCE1F0]">
          <button
            type="button"
            onClick={() => onRequestService(service.title)}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all duration-150 cursor-pointer"
          >
            Inquire About {service.title}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  );
}
