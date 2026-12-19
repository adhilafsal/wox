import { Mail, MapPin, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { EnquiryStatusBanner } from '../components/forms/EnquiryStatusBanner';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  submitEnquiry,
  validateContactForm,
  type ContactFormValues,
  type EnquirySubmitResponse,
  type ValidationErrors,
} from '../lib/enquiryHandlers';

const initialValues: ContactFormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phoneNumber: '',
  enquiryType: '',
  message: '',
  website: '',
};

const enquiryTypes = [
  'General Enquiry',
  'Product Information',
  'Business & Trade Enquiry',
  'Private Label Solutions',
  'Distributor Partnership',
];

const socialPlaceholders = ['LinkedIn', 'Instagram', 'YouTube', 'Facebook'] as const;

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ValidationErrors<ContactFormValues>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmitResponse | null>(null);

  usePageMeta({
    title: 'Contact Us — WOX Lubricants',
    description:
      'Connect with WOX Lubricants for product, business, private-label, or distributor enquiries.',
    canonicalPath: '/contact',
  });

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (result) setResult(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setResult(null);
      return;
    }
    setIsSubmitting(true);
    const response = await submitEnquiry('contact', values);
    setIsSubmitting(false);
    setResult(response);
    if (response.status === 'submitted') setValues(initialValues);
  };

  const inputClass = (hasError?: string) =>
    `w-full bg-white border px-4 py-3 text-[0.94rem] text-[#16161D] placeholder:text-[#16161D]/40 focus:outline-none transition-colors ${
      hasError
        ? 'border-[#D91E2A] focus:border-[#D91E2A]'
        : 'border-[#16161D]/18 focus:border-[#43101F]'
    }`;

  return (
    <>
      <PageHero
        theme="carbon"
        eyebrow="Contact WOX Lubricants"
        lines={["LET'S CONNECT."]}
        description="Reach out with product, commercial, private-label, or partnership enquiries. Official contact channels will be published here once confirmed."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bg-[#F6F3F1] text-[#16161D] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Contact Placeholders & Business Enquiry Block */}
            <div className="lg:col-span-5 space-y-10">
              <Reveal className="space-y-7">
                <div className="flex items-start gap-4 border-t border-[#16161D]/14 pt-6">
                  <MapPin className="h-5 w-5 text-[#D91E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-descriptor text-[0.62rem] text-[#43101F] mb-1.5">
                      Locations (Placeholder)
                    </p>
                    <p className="font-bold text-[#16161D]">
                      UAE · Kerala &amp; Bengaluru, India
                    </p>
                    <p className="mt-1 text-[0.88rem] text-[#16161D]/65">
                      Official street addresses will be added here once confirmed.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-[#16161D]/14 pt-6">
                  <Mail className="h-5 w-5 text-[#D91E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-descriptor text-[0.62rem] text-[#43101F] mb-1.5">
                      Email (Placeholder)
                    </p>
                    <p className="font-bold text-[#16161D]">
                      Official email address pending
                    </p>
                    <p className="mt-1 text-[0.88rem] text-[#16161D]/65">
                      Editable in src/pages/ContactPage.tsx once finalized.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-[#16161D]/14 pt-6">
                  <Phone className="h-5 w-5 text-[#D91E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-descriptor text-[0.62rem] text-[#43101F] mb-1.5">
                      Phone (Placeholder)
                    </p>
                    <p className="font-bold text-[#16161D]">
                      Official phone number pending
                    </p>
                    <p className="mt-1 text-[0.88rem] text-[#16161D]/65">
                      No placeholder numbers invented.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#16161D]/14 pt-6">
                  <p className="font-descriptor text-[0.62rem] text-[#43101F] mb-3">
                    Social Channels (Placeholder)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {socialPlaceholders.map((platform) => (
                      <span
                        key={platform}
                        className="px-3.5 py-2 border border-[#16161D]/18 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#16161D]/55"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Business Enquiry Direct Callout */}
              <Reveal
                delay={0.12}
                className="bg-[#43101F] text-[#F6F3F1] p-8"
              >
                <p className="font-descriptor text-[0.64rem] text-[#E8B93A] mb-3">
                  Business Enquiries
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-white">
                  EXPLORING DISTRIBUTION?
                </h2>
                <p className="mt-3 text-[0.92rem] leading-[1.7] text-[#F6F3F1]/80">
                  Use our dedicated distributor partnership form to provide company and
                  territory details directly.
                </p>
                <div className="mt-6">
                  <Button to="/distributors" variant="primary" size="sm">
                    Distributor Page
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-white border border-[#16161D]/12 p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_-32px_rgba(22,22,29,0.22)]">
              <div className="border-b border-[#16161D]/12 pb-6 mb-8">
                <p className="font-descriptor text-[0.66rem] text-[#43101F] mb-2">
                  Send a Message
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#16161D]">
                  CONTACT FORM
                </h2>
                <p className="mt-2 text-[0.86rem] text-[#16161D]/62">
                  Client-side validation is active. Backend delivery is pending Phase 3
                  integration — no message is transmitted from this preview.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Spam-protection honeypot */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website ?? ''}
                    onChange={(e) => handleChange('website', e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Full Name <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      className={inputClass(errors.fullName)}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Company (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={values.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder="Company name"
                      className={inputClass()}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Email <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="name@company.com"
                      className={inputClass(errors.email)}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phoneNumber}
                      onChange={(e) => handleChange('phoneNumber', e.target.value)}
                      placeholder="Phone number"
                      className={inputClass(errors.phoneNumber)}
                      aria-invalid={Boolean(errors.phoneNumber)}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                  >
                    Enquiry Type <span className="text-[#D91E2A]">*</span>
                  </label>
                  <select
                    id="contact-type"
                    value={values.enquiryType}
                    onChange={(e) => handleChange('enquiryType', e.target.value)}
                    className={inputClass(errors.enquiryType)}
                    aria-invalid={Boolean(errors.enquiryType)}
                  >
                    <option value="">Select enquiry type</option>
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.enquiryType && (
                    <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">
                      {errors.enquiryType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                  >
                    Message <span className="text-[#D91E2A]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="How can we assist you?"
                    className={inputClass(errors.message)}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">{errors.message}</p>
                  )}
                </div>

                <EnquiryStatusBanner
                  hasValidationErrors={Object.keys(errors).length > 0}
                  isSubmitting={isSubmitting}
                  result={result}
                  subjectLabel="Message"
                />

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(initialValues);
                      setErrors({});
                      setResult(null);
                    }}
                    className="text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-[#16161D]/60 hover:text-[#16161D] transition-colors cursor-pointer"
                  >
                    Clear Form
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
