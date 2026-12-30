import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { COMPANY, SERVICES, STAGE_PROFILES } from '../data/content.js';
import { ScrollReveal, AnimatedHeading } from './ScrollReveal.jsx';

export function ContactSection({
  preselectedStage,
  preselectedServices,
  preselectedNote,
  selectionVersion,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [stage, setStage] = useState(preselectedStage);
  const [selectedServices, setSelectedServices] = useState(preselectedServices);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    if (selectionVersion === 0) return;
    setStage(preselectedStage);
    if (preselectedServices.length > 0) {
      setSelectedServices(preselectedServices);
    }
    if (preselectedNote) {
      setMessage(preselectedNote);
    }
    setSubmitted(false);
  }, [preselectedStage, preselectedServices, preselectedNote, selectionVersion]);

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2400);
    } catch {
      setCopiedKey(null);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 15) {
      nextErrors.message =
        'Please share a brief description of your project (at least 15 characters).';
    }
    return nextErrors;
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

  const buildBriefText = () => {
    const stageLabel =
      STAGE_PROFILES.find((item) => item.id === stage)?.label ?? 'General Inquiry';
    return [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      company.trim() ? `Company: ${company.trim()}` : '',
      `Business Stage: ${stageLabel}`,
      selectedServices.length > 0
        ? `Services Interested In: ${selectedServices.join(', ')}`
        : '',
      '',
      'Project Details:',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry — ${company.trim() || name.trim()}`
    );
    return `mailto:${COMPANY.email}?subject=${subject}&body=${encodeURIComponent(
      buildBriefText()
    )}`;
  };

  const buildWhatsappHref = () => {
    return `${COMPANY.whatsappHref}?text=${encodeURIComponent(buildBriefText())}`;
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setSelectedServices([]);
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: ALL real contact channels from codeosoftsolutions.com */}
          <ScrollReveal animation="fade-left" delay={60} className="lg:col-span-5">
            <p className="text-xs font-medium text-[#354B98] mb-3">Get In Touch</p>
            <AnimatedHeading
              text="Let’s build something remarkable together."
              className="font-display font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0E27]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)' }}
            />
            <p className="mt-5 text-[15px] leading-[1.7] text-[#3A435E]">
              Reach out for project enquiries, collaborations, or a free initial consultation. We
              typically respond within a few hours.
            </p>

            <div className="mt-9 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5A647E] mb-1">Email Address</p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm sm:text-base font-medium text-[#0A0E27] hover:text-[#354B98] transition-colors break-all"
                  >
                    {COMPANY.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', COMPANY.email)}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#3A435E] hover:text-[#0A0E27] bg-[#EFF1FF] hover:bg-[#DFE4FA] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2699A2]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#5A647E] mb-1">Phone & WhatsApp</p>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-medium text-[#0A0E27] hover:text-[#2699A2] transition-colors tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', COMPANY.phoneDisplay)}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#3A435E] hover:text-[#0A0E27] bg-[#EFF1FF] hover:bg-[#DFE4FA] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2699A2]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4">
                <p className="text-xs font-medium text-[#5A647E] mb-1">Instagram</p>
                <a
                  href={COMPANY.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#0A0E27] hover:text-[#354B98] transition-colors"
                >
                  {COMPANY.instagramHandle}
                  <ExternalLink className="w-3.5 h-3.5 text-[#5A647E]" aria-hidden="true" />
                </a>
              </div>

              <div className="py-4">
                <p className="text-xs font-medium text-[#5A647E] mb-1">Office Address</p>
                <p className="text-sm leading-relaxed text-[#0A0E27]">{COMPANY.address}</p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="font-display font-bold text-lg text-[#0A0E27] tabular-nums">98%</p>
                <p className="text-xs text-[#5A647E]">Satisfaction</p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-[#0A0E27] tabular-nums">97%</p>
                <p className="text-xs text-[#5A647E]">On-Time</p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-[#0A0E27] tabular-nums">100%</p>
                <p className="text-xs text-[#5A647E]">Success Rate</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Validated project inquiry form */}
          <ScrollReveal animation="zoom-in" delay={180} duration={900} className="lg:col-span-7">
            <div className="bg-[#EFF1FF]/60 border border-[#DCE1F0] rounded-xl p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-4 space-y-6">
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#2699A2]">
                    <Check className="w-5 h-5" aria-hidden="true" />
                    Inquiry brief ready to send
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0A0E27]">
                      Thank you, {name.trim()}.
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#3A435E]">
                      Your project brief is formatted and ready. Choose your preferred channel
                      below to send it straight to our team.
                    </p>
                  </div>

                  <div className="bg-white border border-[#DCE1F0] rounded-lg p-5 space-y-2.5 text-sm">
                    <div className="flex flex-wrap gap-x-2">
                      <span className="text-[#5A647E]">Contact:</span>
                      <span className="text-[#0A0E27] font-medium">
                        {email.trim()}
                        {phone.trim() ? ` · ${phone.trim()}` : ''}
                      </span>
                    </div>
                    {company.trim() && (
                      <div className="flex flex-wrap gap-x-2">
                        <span className="text-[#5A647E]">Organization:</span>
                        <span className="text-[#0A0E27] font-medium">{company.trim()}</span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-x-2">
                      <span className="text-[#5A647E]">Business Stage:</span>
                      <span className="text-[#0A0E27] font-medium">
                        {STAGE_PROFILES.find((s) => s.id === stage)?.label}
                      </span>
                    </div>
                    {selectedServices.length > 0 && (
                      <div className="flex flex-wrap gap-x-2">
                        <span className="text-[#5A647E]">Services:</span>
                        <span className="text-[#0A0E27] font-medium">
                          {selectedServices.join(' · ')}
                        </span>
                      </div>
                    )}
                    <p className="pt-2 border-t border-[#E5E7EB] text-[#3A435E] leading-relaxed">
                      {message.trim()}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Send via Email
                    </a>
                    <a
                      href={buildWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#0A0E27] bg-white border border-[#CBD5E1] hover:border-[#2699A2] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4 text-[#2699A2]" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-3 text-sm font-medium text-[#5A647E] hover:text-[#0A0E27] transition-colors cursor-pointer"
                    >
                      Edit / New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-[#0A0E27] mb-1.5"
                      >
                        Full Name <span className="text-[#354B98]">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your full name"
                        className={`w-full px-3.5 py-2.5 text-sm text-[#0A0E27] bg-white border rounded-lg transition-colors placeholder:text-[#94A3B8] ${
                          errors.name
                            ? 'border-red-500'
                            : 'border-[#CBD5E1] focus:border-[#354B98]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-[#0A0E27] mb-1.5"
                      >
                        Email Address <span className="text-[#354B98]">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        className={`w-full px-3.5 py-2.5 text-sm text-[#0A0E27] bg-white border rounded-lg transition-colors placeholder:text-[#94A3B8] ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-[#CBD5E1] focus:border-[#354B98]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-sm font-medium text-[#0A0E27] mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="w-full px-3.5 py-2.5 text-sm text-[#0A0E27] bg-white border border-[#CBD5E1] focus:border-[#354B98] rounded-lg transition-colors placeholder:text-[#94A3B8]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-sm font-medium text-[#0A0E27] mb-1.5"
                      >
                        Company or Organization
                      </label>
                      <input
                        id="inquiry-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-3.5 py-2.5 text-sm text-[#0A0E27] bg-white border border-[#CBD5E1] focus:border-[#354B98] rounded-lg transition-colors placeholder:text-[#94A3B8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-stage"
                      className="block text-sm font-medium text-[#0A0E27] mb-1.5"
                    >
                      Business Stage
                    </label>
                    <select
                      id="inquiry-stage"
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0A0E27] bg-white border border-[#CBD5E1] focus:border-[#354B98] rounded-lg transition-colors"
                    >
                      {STAGE_PROFILES.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#0A0E27] mb-2">
                      Services Interested In
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((service) => {
                        const isSelected = selectedServices.includes(service.title);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.title)}
                            aria-pressed={isSelected}
                            className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                              isSelected
                                ? 'bg-brand-gradient border-transparent text-white'
                                : 'bg-white border-[#D8DDF2] text-[#3A435E] hover:border-[#354B98]/50 hover:text-[#0A0E27]'
                            }`}
                          >
                            {service.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-medium text-[#0A0E27] mb-1.5"
                    >
                      Project Details <span className="text-[#354B98]">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Briefly describe your goals, timeline, or the software you want to build."
                      className={`w-full px-3.5 py-2.5 text-sm text-[#0A0E27] bg-white border rounded-lg transition-colors placeholder:text-[#94A3B8] resize-y ${
                        errors.message
                          ? 'border-red-500'
                          : 'border-[#CBD5E1] focus:border-[#354B98]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Prepare Project Inquiry
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#5A647E]">
                      Free initial consultation · No spam
                    </span>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
