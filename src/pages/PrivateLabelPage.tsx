import { Info } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { EnquiryStatusBanner } from '../components/forms/EnquiryStatusBanner';
import { Button } from '../components/ui/Button';
import { MediaFrame } from '../components/ui/MediaFrame';
import { PageHero } from '../components/ui/PageHero';
import { ImageReveal, Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { privateLabelSteps } from '../data/companyPagesData';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  submitEnquiry,
  validatePrivateLabelForm,
  type EnquirySubmitResponse,
  type PrivateLabelFormValues,
  type ValidationErrors,
} from '../lib/enquiryHandlers';

const initialForm: PrivateLabelFormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phoneNumber: '',
  targetCategory: '',
  packagingInterest: '',
  message: '',
  website: '',
};

const categories = [
  'Motorcycle Lubricants',
  'Automotive Lubricants',
  'Industrial Lubricants',
  'Multiple Categories',
];

const packagingOptions = [
  'Standard Container Range',
  'Customized Container & Labelling',
  'Exploring Packaging Options',
];

export function PrivateLabelPage() {
  const [values, setValues] = useState<PrivateLabelFormValues>(initialForm);
  const [errors, setErrors] = useState<ValidationErrors<PrivateLabelFormValues>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmitResponse | null>(null);

  usePageMeta({
    title: 'Private Label Solutions — WOX Lubricants',
    description:
      'Your brand, our lubrication expertise. Explore private-label manufacturing, customized packaging solutions, and business supply partnerships with WOX Lubricants.',
    canonicalPath: '/private-label',
  });

  const handleChange = (field: keyof PrivateLabelFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (result) setResult(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validatePrivateLabelForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setResult(null);
      return;
    }

    setIsSubmitting(true);
    const response = await submitEnquiry('private_label', values);
    setIsSubmitting(false);
    setResult(response);
    if (response.status === 'submitted') setValues(initialForm);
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
        eyebrow="Private Label Solutions"
        lines={['YOUR BRAND.', 'OUR LUBRICATION EXPERTISE.']}
        description="Build or expand your own lubricant brand through private-label manufacturing, customized packaging, and collaborative supply partnerships."
        imageKey="bizPrivateLabel"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/applications' },
          { label: 'Private Label Solutions' },
        ]}
      >
        <div className="flex flex-wrap gap-3.5">
          <Button href="#private-label-enquiry" variant="primary" size="lg">
            Start a Private-Label Enquiry
          </Button>
          <Button to="/distributors" variant="ghostLight" size="lg" showArrow={false}>
            Distributor Opportunities
          </Button>
        </div>
      </PageHero>

      {/* Illustrative Packaging Distinction Notice */}
      <div className="bg-[#EDE7E2] text-[#16161D] border-b border-[#16161D]/10">
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 px-5 sm:px-8 lg:px-12 py-3.5 text-[0.82rem] text-[#16161D]/78">
          <Info className="h-4 w-4 text-[#43101F] shrink-0" aria-hidden="true" />
          <span>
            Container visuals shown on this page are illustrative sample packaging mockups —
            distinct from official WOX branded retail products. No pricing, MOQ, or capacity
            commitments are listed online.
          </span>
        </div>
      </div>

      {/* Private-Label Introduction & Custom Branding */}
      <section className="bg-[#F6F3F1] text-[#16161D] py-24 sm:py-28 lg:py-36">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                theme="light"
                accentColor="maroon"
                eyebrow="Private-Label Manufacturing"
                lines={['LAUNCH UNDER', 'YOUR OWN BRAND.']}
              />
              <Reveal delay={0.1} className="mt-7 space-y-5 text-[1rem] leading-[1.8] text-[#16161D]/76 max-w-xl">
                <p>
                  WOX supports businesses seeking to introduce or expand lubricant
                  products under their own brand identity — combining practical
                  manufacturing capabilities with clear partnership communication.
                </p>
                <p>
                  From initial product alignment to branding coordination, each
                  engagement is structured around your business requirements and market
                  goals.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -right-3 h-3 w-2/5 bg-[#D91E2A]"
                />
                <MediaFrame
                  assetKey="bizPrivateLabel"
                  aspectClass="aspect-[4/3]"
                  className="shadow-[0_32px_70px_-30px_rgba(22,22,29,0.4)]"
                />
              </ImageReveal>
            </div>
          </div>

          {/* Customized Packaging Solutions — Reversed */}
          <div className="mt-28 lg:mt-36 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 lg:order-1">
              <ImageReveal className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-3 -left-3 h-3 w-2/5 bg-[#1B4FA8]"
                />
                <MediaFrame
                  assetKey="bizPackaging"
                  aspectClass="aspect-[4/3]"
                  className="shadow-[0_32px_70px_-30px_rgba(22,22,29,0.4)]"
                />
                <span className="inline-block mt-3 font-descriptor text-[0.6rem] text-[#16161D]/55">
                  Illustrative sample packaging — not official WOX retail SKUs.
                </span>
              </ImageReveal>
            </div>

            <div className="lg:col-span-5 lg:order-2">
              <SectionHeader
                theme="light"
                accentColor="red"
                eyebrow="Custom Branding & Packaging"
                lines={['CUSTOMIZED PACKAGING', 'SOLUTIONS.']}
              />
              <Reveal delay={0.1} className="mt-7 space-y-4 text-[0.98rem] leading-[1.8] text-[#16161D]/75">
                <p>
                  Packaging can be customized according to your business requirements —
                  helping your brand stand apart clearly on retail shelves and inside
                  commercial supply chains.
                </p>
                <p>
                  Container silhouettes, colour direction, and label positioning are
                  reviewed directly during the partnership consultation stage.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Business Partnership Process */}
      <section className="bg-[#16161D] text-[#F6F3F1] py-24 sm:py-28 lg:py-36">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeader
            theme="dark"
            accentColor="gold"
            eyebrow="Business Partnerships"
            lines={['HOW WE BUILD', 'TOGETHER.']}
            description="A straightforward four-stage approach for businesses exploring lubricant supply and private-label branding partnerships."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 border-t border-[#F6F3F1]/14 pt-12">
            {privateLabelSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08} className="flex flex-col">
                <span className="font-display text-5xl text-[#D91E2A] leading-none">
                  {item.step}
                </span>
                <h3 className="mt-5 text-[1.05rem] font-bold uppercase tracking-[0.05em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.92rem] leading-[1.72] text-[#F6F3F1]/70">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Private-Label Enquiry Form */}
      <section
        id="private-label-enquiry"
        className="bg-[#F6F3F1] text-[#16161D] py-24 sm:py-28 lg:py-32 scroll-mt-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                theme="light"
                accentColor="maroon"
                eyebrow="Private-Label Enquiry"
                lines={['DISCUSS YOUR', 'BRAND PROJECT.']}
                description="Share your target product category and packaging direction. Pricing, MOQs, and timelines are discussed directly during consultation."
              />
            </div>

            <div className="lg:col-span-7 bg-white border border-[#16161D]/12 p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_-32px_rgba(22,22,29,0.22)]">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Spam-protection honeypot */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="pl-website">Leave this field empty</label>
                  <input
                    id="pl-website"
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
                      htmlFor="pl-fullName"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Full Name <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="pl-fullName"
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
                      htmlFor="pl-companyName"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Company / Brand Name <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="pl-companyName"
                      type="text"
                      value={values.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder="Company or planned brand name"
                      className={inputClass(errors.companyName)}
                      aria-invalid={Boolean(errors.companyName)}
                    />
                    {errors.companyName && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">{errors.companyName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="pl-email"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Email <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="pl-email"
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
                      htmlFor="pl-phone"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Phone Number <span className="text-[#D91E2A]">*</span>
                    </label>
                    <input
                      id="pl-phone"
                      type="tel"
                      value={values.phoneNumber}
                      onChange={(e) => handleChange('phoneNumber', e.target.value)}
                      placeholder="Include country code"
                      className={inputClass(errors.phoneNumber)}
                      aria-invalid={Boolean(errors.phoneNumber)}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">{errors.phoneNumber}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="pl-category"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Target Category <span className="text-[#D91E2A]">*</span>
                    </label>
                    <select
                      id="pl-category"
                      value={values.targetCategory}
                      onChange={(e) => handleChange('targetCategory', e.target.value)}
                      className={inputClass(errors.targetCategory)}
                      aria-invalid={Boolean(errors.targetCategory)}
                    >
                      <option value="">Select category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    {errors.targetCategory && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">
                        {errors.targetCategory}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pl-packaging"
                      className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                    >
                      Packaging Direction <span className="text-[#D91E2A]">*</span>
                    </label>
                    <select
                      id="pl-packaging"
                      value={values.packagingInterest}
                      onChange={(e) => handleChange('packagingInterest', e.target.value)}
                      className={inputClass(errors.packagingInterest)}
                      aria-invalid={Boolean(errors.packagingInterest)}
                    >
                      <option value="">Select packaging direction</option>
                      {packagingOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.packagingInterest && (
                      <p className="mt-1.5 text-[0.78rem] text-[#D91E2A]">
                        {errors.packagingInterest}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pl-message"
                    className="block font-descriptor text-[0.62rem] text-[#16161D]/72 mb-2"
                  >
                    Project Details <span className="text-[#D91E2A]">*</span>
                  </label>
                  <textarea
                    id="pl-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Outline your target market, desired product lines, and branding objectives..."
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
                  subjectLabel="Private-label enquiry"
                />

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Submit Private-Label Enquiry'}
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(initialForm);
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
