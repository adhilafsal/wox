import { useState, type FormEvent } from 'react';
import { EnquiryStatusBanner } from '../components/forms/EnquiryStatusBanner';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  submitEnquiry,
  validateDistributorForm,
  type DistributorFormValues,
  type EnquirySubmitResponse,
  type ValidationErrors,
} from '../lib/enquiryHandlers';

const initialValues: DistributorFormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phoneNumber: '',
  country: '',
  state: '',
  city: '',
  businessType: '',
  message: '',
  website: '',
};

const businessTypes = [
  'Authorized Distributor',
  'Wholesaler / Dealer',
  'Retail Chain / Store',
  'Automotive Workshop Network',
  'Private-Label Partner',
  'Industrial Buyer',
  'Other',
];

const opportunities = [
  {
    index: '01',
    title: 'Clear Product Identity',
    text: 'Distinct Maroon (X1) and Ride Blue (X2) brand systems designed for instant visibility.',
  },
  {
    index: '02',
    title: 'Growing Footprint',
    text: 'Build alongside an operation connecting the UAE, Kerala, and Bengaluru.',
  },
  {
    index: '03',
    title: 'Partnership Approach',
    text: 'Collaborative long-term trade relationships focused on steady mutual growth.',
  },
];

export function DistributorPage() {
  const [values, setValues] = useState<DistributorFormValues>(initialValues);
  const [errors, setErrors] = useState<ValidationErrors<DistributorFormValues>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmitResponse | null>(null);

  usePageMeta({
    title: 'Become a Distributor — WOX Lubricants',
    description:
      'Grow with WOX Lubricants. Explore distributor opportunities and submit a business partnership enquiry.',
    canonicalPath: '/distributors',
  });

  const handleChange = (field: keyof DistributorFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (result) setResult(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateDistributorForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setResult(null);
      return;
    }

    setIsSubmitting(true);
    const response = await submitEnquiry('distributor', values);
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
        theme="maroon"
        eyebrow="Distributor Network"
        lines={['GROW WITH WOX.']}
        description="Become part of the WOX network and explore opportunities to grow together across regional and international markets."
        imageKey="bizDistribution"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Become a Distributor' }]}
      />

      {/* Opportunities & Form */}
      <section className="bg-[#F6F3F1] text-[#16161D] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Partnership Overview */}
            <div className="lg:col-span-4 space-y-10">
              <Reveal>
                <p className="font-descriptor text-[0.68rem] text-[#D91E2A] mb-3">
                  Distributor Opportunities
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[0.96] text-[#16161D]">
                  BUILT FOR LONG-TERM PARTNERS.
                </h2>
                <p className="mt-5 text-[0.96rem] leading-[1.76] text-[#16161D]/74">
                  WOX Lubricants welcomes enquiries from distributors, wholesalers,
                  workshops, and businesses interested in building a dependable
                  lubrication supply partnership.
                </p>
              </Reveal>

              <div className="divide-y divide-[#16161D]/14 border-t border-b border-[#16161D]/14">
                {opportunities.map((item) => (
                  <div key={item.index} className="py-6">
                    <span className="font-descriptor text-[0.64rem] text-[#D91E2A]">
                      {item.index}
                    </span>
                    <h3 className="mt-2 font-bold text-[1.05rem] text-[#43101F]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.9rem] leading-[1.68] text-[#16161D]/72">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Validated 9-Field Enquiry Form */}
            <div className="lg:col-span-8 bg-white border border-[#16161D]/12 p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_-32px_rgba(22,22,29,0.22)]">
              <div className="border-b border-[#16161D]/12 pb-6 mb-8">
                <p className="font-descriptor text-[0.66rem] text-[#43101F] mb-2">
                  Partnership Enquiry Form
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#16161D]">
                  TELL US ABOUT YOUR BUSINESS
                </h2>
                <p className="mt-2 text-[0.86rem] text-[#16161D]/62">
                  All fields marked with <span className="text-[#D91E2A]">*</span> are
                  required. Client-side validation is active; backend email delivery will
                  be connected in the next deployment phase.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Spam-protection honeypot */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="dist-website">Leave this field empty</label>
                  <input
                    id="dist-website"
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
                      htmlFor="dist-fullName"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Full Name <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="dist-fullName"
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
                      htmlFor="dist-companyName"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Company Name <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="dist-companyName"
                      type="text"
                      value={values.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder="Registered company or business name"
                      className={inputClass(errors.companyName)}
                      aria-invalid={Boolean(errors.companyName)}
                    />
                    {errors.companyName && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="dist-email"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Email <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="dist-email"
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
                      htmlFor="dist-phone"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Phone Number <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="dist-phone"
                      type="tel"
                      value={values.phoneNumber}
                      onChange={(e) => handleChange('phoneNumber', e.target.value)}
                      placeholder="Include country code"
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label
                      htmlFor="dist-country"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Country <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="dist-country"
                      type="text"
                      value={values.country}
                      onChange={(e) => handleChange('country', e.target.value)}
                      placeholder="Country"
                      className={inputClass(errors.country)}
                      aria-invalid={Boolean(errors.country)}
                    />
                    {errors.country && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">{errors.country}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dist-state"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      State <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="dist-state"
                      type="text"
                      value={values.state}
                      onChange={(e) => handleChange('state', e.target.value)}
                      placeholder="State / Region"
                      className={inputClass(errors.state)}
                      aria-invalid={Boolean(errors.state)}
                    />
                    {errors.state && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">{errors.state}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dist-city"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      City <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="dist-city"
                      type="text"
                      value={values.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      placeholder="City"
                      className={inputClass(errors.city)}
                      aria-invalid={Boolean(errors.city)}
                    />
                    {errors.city && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">{errors.city}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dist-businessType"
                    className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                  >
                    Business Type <span className="text-[#D91E2A]">*</span>
                  </label>
                  <select
                    id="dist-businessType"
                    value={values.businessType}
                    onChange={(e) => handleChange('businessType', e.target.value)}
                    className={inputClass(errors.businessType)}
                    aria-invalid={Boolean(errors.businessType)}
                  >
                    <option value="">Select your business type</option>
                    {businessTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.businessType && (
                    <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">
                      {errors.businessType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="dist-message"
                    className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                  >
                    Message <span className="text-[#D91E2A]">*</span>
                  </label>
                  <textarea
                    id="dist-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share details about your territory, current operations, and partnership interest..."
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
                  subjectLabel="Distributor enquiry"
                />

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Submit Distributor Enquiry'}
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
