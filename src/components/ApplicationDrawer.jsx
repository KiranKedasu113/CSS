import { useEffect, useState } from 'react';
import { X, Check, Mail, MessageCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/content.js';

export function ApplicationDrawer({ role, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!role) return;

    setErrors({});
    setSubmitted(false);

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
  }, [role, onClose]);

  if (!role) return null;

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) next.phone = 'Please enter your phone or WhatsApp number.';
    if (!note.trim() || note.trim().length < 15) {
      next.note = 'Please briefly introduce yourself (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const buildApplicationText = () => {
    return [
      `Application for: ${role.title}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      portfolio.trim() ? `Portfolio / LinkedIn / Resume Link: ${portfolio.trim()}` : '',
      '',
      'Introduction:',
      note.trim(),
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Job Application: ${role.title} — ${name.trim()}`);
    return `mailto:${COMPANY.email}?subject=${subject}&body=${encodeURIComponent(
      buildApplicationText()
    )}`;
  };

  const buildWhatsappHref = () => {
    return `${COMPANY.whatsappHref}?text=${encodeURIComponent(buildApplicationText())}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-drawer-title"
    >
      <button
        type="button"
        aria-label="Close application form"
        onClick={onClose}
        className="fixed inset-0 bg-[#010225]/55 backdrop-blur-[2px] cursor-pointer"
      />

      <aside className="relative z-10 w-full max-w-xl bg-white h-full overflow-y-auto border-l border-[#E5E7EB] flex flex-col shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-5 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
          <span className="text-xs font-mono tabular-nums text-[#354B98]">
            {role.departmentLabel} · {role.type}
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

        <div className="px-6 py-8 space-y-7 flex-1">
          <div>
            <h2
              id="application-drawer-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0E27]"
            >
              {role.title}
            </h2>
            <p className="mt-1 text-xs text-[#5A647E]">{role.location}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#3A435E]">{role.summary}</p>
          </div>

          {role.responsibilities?.length > 0 && (
            <div className="pt-5 border-t border-[#E5E7EB]">
              <h3 className="text-sm font-semibold text-[#0A0E27] mb-3">Key Responsibilities</h3>
              <ul className="space-y-2.5">
                {role.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#3A435E]">
                    <Check
                      className="w-4 h-4 text-[#2699A2] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {role.requirements?.length > 0 && (
            <div className="pt-5 border-t border-[#E5E7EB]">
              <h3 className="text-sm font-semibold text-[#0A0E27] mb-3">What We Look For</h3>
              <ul className="space-y-2.5">
                {role.requirements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#3A435E]">
                    <Check
                      className="w-4 h-4 text-[#354B98] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-6 border-t border-[#E5E7EB]">
            <h3 className="font-display text-lg font-bold text-[#0A0E27] mb-4">
              Apply for this role
            </h3>

            {submitted ? (
              <div className="bg-[#EFF1FF]/70 border border-[#DCE1F0] rounded-xl p-5 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#2699A2]">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  Application ready to send
                </div>
                <p className="text-sm text-[#3A435E] leading-relaxed">
                  Send your formatted application to{' '}
                  <span className="font-medium text-[#0A0E27]">{COMPANY.email}</span> or message
                  our team directly on WhatsApp. Remember to attach your resume PDF when emailing.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Send via Email
                  </a>
                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0A0E27] bg-white border border-[#CBD5E1] hover:border-[#2699A2] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#2699A2]" aria-hidden="true" />
                    Send via WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="app-name"
                    className="block text-sm font-medium text-[#0A0E27] mb-1"
                  >
                    Full Name <span className="text-[#354B98]">*</span>
                  </label>
                  <input
                    id="app-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] focus:border-[#354B98] rounded-lg"
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="app-email"
                      className="block text-sm font-medium text-[#0A0E27] mb-1"
                    >
                      Email <span className="text-[#354B98]">*</span>
                    </label>
                    <input
                      id="app-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="you@email.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] focus:border-[#354B98] rounded-lg"
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="app-phone"
                      className="block text-sm font-medium text-[#0A0E27] mb-1"
                    >
                      Phone / WhatsApp <span className="text-[#354B98]">*</span>
                    </label>
                    <input
                      id="app-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 ..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] focus:border-[#354B98] rounded-lg"
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="app-portfolio"
                    className="block text-sm font-medium text-[#0A0E27] mb-1"
                  >
                    Resume / LinkedIn / Portfolio Link
                  </label>
                  <input
                    id="app-portfolio"
                    type="url"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] focus:border-[#354B98] rounded-lg"
                  />
                </div>

                <div>
                  <label
                    htmlFor="app-note"
                    className="block text-sm font-medium text-[#0A0E27] mb-1"
                  >
                    Brief Introduction <span className="text-[#354B98]">*</span>
                  </label>
                  <textarea
                    id="app-note"
                    rows={3}
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value);
                      if (errors.note) setErrors((p) => ({ ...p, note: undefined }));
                    }}
                    placeholder="Share your experience, key skills, and why you would like to join Codeo Soft Solutions."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] focus:border-[#354B98] rounded-lg resize-y"
                  />
                  {errors.note && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.note}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all cursor-pointer"
                >
                  Prepare Application
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
