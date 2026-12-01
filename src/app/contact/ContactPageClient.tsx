'use client';

import {FormEvent, useEffect, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  Phone,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WhatsAppIcon from '../../components/WhatsAppIcon';
import {BUSINESS_INFO} from '../../data/businessInfo';

interface FormErrors {
  name?: string;
  contact?: string;
}

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = trimmed.replace(/[\s\-()+]/g, '');
  const phonePattern = /^\d{8,15}$/;
  return emailPattern.test(trimmed) || phonePattern.test(digitsOnly);
}

function ContactPageContent({
  initialScope,
  initialSector,
  initialNote,
}: {
  initialScope?: string;
  initialSector?: string;
  initialNote?: string;
}) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [suburb, setSuburb] = useState('');
  const [sector, setSector] = useState<'Domestic' | 'Commercial'>('Domestic');
  const [scope, setScope] = useState<
    'Interior' | 'Exterior' | 'Interior & Exterior'
  >('Interior & Exterior');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionFailed, setSubmissionFailed] = useState(false);

  useEffect(() => {
    if (
      initialScope === 'Interior' ||
      initialScope === 'Exterior' ||
      initialScope === 'Interior & Exterior'
    ) {
      setScope(initialScope);
    }
    if (initialSector === 'Domestic' || initialSector === 'Commercial') {
      setSector(initialSector);
    }
    if (initialNote) {
      setNotes((prev) => {
        if (!prev.trim()) return initialNote;
        if (prev.includes(initialNote)) return prev;
        return `${initialNote}\n${prev}`;
      });
    }
  }, [initialScope, initialSector, initialNote]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmissionFailed(false);
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!isValidContact(contact)) {
      nextErrors.contact =
        'Enter a valid Australian phone number (at least 8 digits) or email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('contact', contact.trim());
    formData.append('suburb', suburb.trim() || 'Not specified');
    formData.append('property_type', sector);
    formData.append('painting_scope', scope);
    formData.append(
      'project_notes',
      notes.trim() || 'No additional notes provided.'
    );
    formData.append('_subject', `Free Quote Request — ${sector} ${scope}`);
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim())) {
      formData.append('_replyto', contact.trim());
    }

    try {
      const response = await fetch('https://formspree.io/f/mjywqzev', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        setSubmissionFailed(true);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmissionFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Free Quote Request — ${sector} ${scope} (${name.trim()})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Contact: ${contact.trim()}`,
        `Suburb / Location: ${suburb.trim() || 'Not specified'}`,
        `Property Type: ${sector}`,
        `Scope: ${scope}`,
        '',
        'Project Details:',
        notes.trim() || 'No additional notes provided.',
      ].join('\n')
    );
    return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = () => {
    const text = encodeURIComponent(
      [
        `Hi Jafi Painters Group, I'd like a Free Quote:`,
        `Name: ${name.trim()}`,
        `Contact: ${contact.trim()}`,
        `Suburb: ${suburb.trim() || 'Not specified'}`,
        `Property Type: ${sector}`,
        `Scope: ${scope}`,
        notes.trim() ? `Notes: ${notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `https://wa.me/61400840986?text=${text}`;
  };

  return (
    <main className="flex-1">
      <section className="bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
          <p className="text-xs font-semibold text-[#E69F00] mb-2">
            Contact &amp; Free Quote
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-2xl">
            Request Your Free On-Site Painting Quote
          </h1>
          <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl">
            Call or message us on WhatsApp Business at{' '}
            <span className="font-mono text-white">
              {BUSINESS_INFO.phones[0].display}
            </span>
            , or configure your project scope below to prepare a quote request
            for {BUSINESS_INFO.legalName}.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F5F7] text-[#141820] py-14 lg:py-20">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Business Card Contact Directory */}
          <div className="lg:col-span-5 bg-[#141820] text-white rounded-xl p-6 sm:p-8 border border-white/10">
            <p className="text-xs font-semibold tracking-wide text-[#E69F00] mb-2">
              Direct Business Contact
            </p>
            <h2 className="font-display text-2xl font-semibold text-white">
              {BUSINESS_INFO.legalName}
            </h2>
            <p className="mt-2 text-sm text-[#B8C2D1]">
              {BUSINESS_INFO.tagline} · {BUSINESS_INFO.country}
            </p>

            <div className="mt-7 border-t border-white/12 divide-y divide-white/12">
              {BUSINESS_INFO.phones.map((phone) => (
                <div key={phone.display} className="py-4">
                  <p className="text-xs text-[#8E9BB0]">Direct Phone Call</p>
                  <a
                    href={phone.href}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-base font-medium tabular-nums text-white hover:text-[#E69F00] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E69F00] shrink-0" />
                    <span>{phone.display}</span>
                  </a>
                </div>
              ))}

              <div className="py-4">
                <p className="text-xs text-[#8E9BB0]">WhatsApp Business</p>
                <a
                  href={BUSINESS_INFO.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 font-mono text-base font-medium tabular-nums text-white hover:text-[#E69F00] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>{BUSINESS_INFO.whatsapp.display}</span>
                </a>
                <p className="mt-1 text-xs text-[#8E9BB0]">
                  Tap to chat directly on WhatsApp Business
                </p>
              </div>

              <div className="py-4">
                <p className="text-xs text-[#8E9BB0]">Email</p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-white hover:text-[#E69F00] transition-colors truncate max-w-full"
                >
                  <Mail className="w-4 h-4 text-[#E69F00] shrink-0" />
                  <span className="truncate">{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Scope Builder & Free Quote Form */}
          <div className="lg:col-span-7 bg-white border border-[#141820]/10 rounded-xl p-6 sm:p-8">
            <div className="border-b border-[#141820]/10 pb-5 mb-6">
              <p className="text-xs font-semibold text-[#1B3B6F]">
                Free Quote Builder
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#141820] mt-1">
                Configure your painting requirements
              </h2>
            </div>

            {submitted ? (
              <div className="py-4 space-y-5" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1B3B6F] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-lg font-semibold text-[#141820]">
                      Quote request sent successfully
                    </p>
                    <p className="text-sm text-[#141820]/75 mt-1">
                      Thank you, {name}. Your request has been submitted. Jafi
                      Painters Group can follow up at {contact}. You can also
                      call{' '}
                      <a
                        href={BUSINESS_INFO.phones[0].href}
                        className="font-mono font-medium underline underline-offset-4"
                      >
                        {BUSINESS_INFO.phones[0].display}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <div className="bg-[#F4F5F7] border border-[#141820]/10 rounded-lg p-4 text-sm text-[#141820]/85 space-y-1.5">
                  <p>
                    <span className="text-[#141820]/55">Sector:</span> {sector}
                  </p>
                  <p>
                    <span className="text-[#141820]/55">Scope:</span> {scope}
                  </p>
                  <p>
                    <span className="text-[#141820]/55">Contact:</span> {contact}
                  </p>
                  {suburb.trim() && (
                    <p>
                      <span className="text-[#141820]/55">Suburb:</span> {suburb}
                    </p>
                  )}
                  {notes.trim() && (
                    <p className="pt-1.5 border-t border-[#141820]/10 whitespace-pre-line">
                      {notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmissionFailed(false);
                    }}
                    className="px-4 py-3 text-sm font-medium text-[#141820] border border-[#141820]/15 rounded-lg hover:border-[#1B3B6F] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-busy={isSubmitting}
                className="space-y-5"
              >
                {submissionFailed && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-[#C92A22]/25 bg-[#C92A22]/5 p-3 text-sm text-[#9F211B]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      This form is unavailable right now. Please contact us
                      directly by{' '}
                      <a
                        href={buildMailtoHref()}
                        className="font-semibold underline underline-offset-2"
                      >
                        email
                      </a>{' '}
                      or{' '}
                      <a
                        href={buildWhatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline underline-offset-2"
                      >
                        WhatsApp
                      </a>
                      .
                    </span>
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#141820] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({...prev, name: undefined}));
                        }
                      }}
                      placeholder="e.g. Sarah Mitchell"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-3 text-sm bg-[#F8F9FA] border rounded-lg text-[#141820] placeholder:text-[#141820]/40 focus:outline-none focus:bg-white transition-colors ${
                        errors.name
                          ? 'border-[#C92A22]'
                          : 'border-[#141820]/15 focus:border-[#1B3B6F]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C92A22]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-contact"
                      className="block text-sm font-medium text-[#141820] mb-1.5"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="quote-contact"
                      name="contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) {
                          setErrors((prev) => ({...prev, contact: undefined}));
                        }
                      }}
                      placeholder="04xx xxx xxx or email"
                      aria-invalid={Boolean(errors.contact)}
                      className={`w-full px-3.5 py-3 text-sm bg-[#F8F9FA] border rounded-lg text-[#141820] placeholder:text-[#141820]/40 focus:outline-none focus:bg-white transition-colors ${
                        errors.contact
                          ? 'border-[#C92A22]'
                          : 'border-[#141820]/15 focus:border-[#1B3B6F]'
                      }`}
                    />
                    {errors.contact && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C92A22]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.contact}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <span className="block text-sm font-medium text-[#141820] mb-1.5">
                      Property Type
                    </span>
                    <div className="grid grid-cols-2 gap-1 p-1 bg-[#E4E7EC] border border-[#141820]/10 rounded-lg">
                      {(['Domestic', 'Commercial'] as const).map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSector(item)}
                          className={`py-2.5 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            sector === item
                              ? 'bg-[#1B3B6F] text-white'
                              : 'text-[#141820]/70 hover:text-[#141820]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#141820] mb-1.5">
                      Painting Scope
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#E4E7EC] border border-[#141820]/10 rounded-lg">
                      {(
                        [
                          {value: 'Interior', label: 'Interior'},
                          {value: 'Exterior', label: 'Exterior'},
                          {value: 'Interior & Exterior', label: 'Both'},
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setScope(item.value)}
                          className={`py-2.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            scope === item.value
                              ? 'bg-[#1B3B6F] text-white'
                              : 'text-[#141820]/70 hover:text-[#141820]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-suburb"
                    className="block text-sm font-medium text-[#141820] mb-1.5"
                  >
                    Suburb / Postcode{' '}
                    <span className="text-[#141820]/45 font-normal">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="quote-suburb"
                    name="suburb"
                    type="text"
                    value={suburb}
                    onChange={(e) => setSuburb(e.target.value)}
                    placeholder="e.g. Preston VIC 3072"
                    className="w-full px-3.5 py-3 text-sm bg-[#F8F9FA] border border-[#141820]/15 rounded-lg text-[#141820] placeholder:text-[#141820]/40 focus:outline-none focus:bg-white focus:border-[#1B3B6F] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-sm font-medium text-[#141820] mb-1.5"
                  >
                    Project Notes{' '}
                    <span className="text-[#141820]/45 font-normal">
                      (Rooms, surfaces, preferred timing)
                    </span>
                  </label>
                  <textarea
                    id="quote-notes"
                    name="project_notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. 3-bedroom house interior repaint, walls and ceilings, looking to start next month."
                    className="w-full px-3.5 py-3 text-sm bg-[#F8F9FA] border border-[#141820]/15 rounded-lg text-[#141820] placeholder:text-[#141820]/40 focus:outline-none focus:bg-white focus:border-[#1B3B6F] transition-colors resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#141820]/60">
                    Free on-site measure &amp; written quote with zero obligation.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3.5 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] disabled:cursor-wait disabled:opacity-65 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSubmitting
                      ? 'Sending Request…'
                      : 'Send Free Quote Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactPageClient({
  initialScope,
  initialSector,
  initialNote,
}: {
  initialScope?: string;
  initialSector?: string;
  initialNote?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <ContactPageContent
        initialScope={initialScope}
        initialSector={initialSector}
        initialNote={initialNote}
      />
      <Footer />
    </div>
  );
}
