import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react';
import type { EnquirySubmitResponse } from '../../lib/enquiryHandlers';

interface EnquiryStatusBannerProps {
  hasValidationErrors: boolean;
  isSubmitting: boolean;
  result: EnquirySubmitResponse | null;
  subjectLabel?: string;
}

export function EnquiryStatusBanner({
  hasValidationErrors,
  isSubmitting,
  result,
  subjectLabel = 'Enquiry',
}: EnquiryStatusBannerProps) {
  if (isSubmitting) {
    return (
      <div
        role="status"
        className="flex items-center gap-3 border-l-4 border-[#1B4FA8] bg-[#1B4FA8]/8 px-4 py-3.5 text-[0.88rem] text-[#16161D]"
      >
        <Loader2 className="h-4 w-4 animate-spin text-[#1B4FA8] shrink-0" />
        <span>Submitting {subjectLabel.toLowerCase()}...</span>
      </div>
    );
  }

  if (hasValidationErrors) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 border-l-4 border-[#D91E2A] bg-[#D91E2A]/8 px-4 py-3.5 text-[0.88rem] text-[#43101F]"
      >
        <AlertCircle className="h-4 w-4 text-[#D91E2A] shrink-0 mt-0.5" />
        <span>Please review the highlighted fields above before continuing.</span>
      </div>
    );
  }

  if (!result) return null;

  if (result.status === 'submitted') {
    return (
      <div
        role="status"
        className="flex items-start gap-3 border-l-4 border-emerald-700 bg-emerald-50 px-5 py-4 text-[0.88rem] text-[#16161D]"
      >
        <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-emerald-900">{subjectLabel} submitted successfully</p>
          <p className="mt-1 text-[#16161D]/76">
            Thank you. Our team has received your enquiry
            {result.reference ? ` (Reference: ${result.reference})` : ''}.
          </p>
        </div>
      </div>
    );
  }

  if (result.status === 'error') {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 border-l-4 border-[#D91E2A] bg-[#D91E2A]/10 px-5 py-4 text-[0.88rem] text-[#43101F]"
      >
        <AlertCircle className="h-5 w-5 text-[#D91E2A] shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Submission failed</p>
          <p className="mt-1 leading-[1.6]">{result.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="flex items-start gap-3 border-l-4 border-[#E8B93A] bg-[#EDE7E2] px-5 py-4 text-[0.88rem] text-[#16161D]"
    >
      <Info className="h-5 w-5 text-[#43101F] shrink-0 mt-0.5" />
      <div>
        <p className="font-bold text-[#43101F]">
          {subjectLabel} validated — submission endpoint not configured
        </p>
        <p className="mt-1.5 text-[#16161D]/76 leading-[1.65]">
          All required fields passed client-side validation. No message was transmitted
          because <code className="px-1.5 py-0.5 bg-white text-[0.8rem]">VITE_ENQUIRY_API_ENDPOINT</code>{' '}
          is not configured yet. Connect an email, CRM, or Supabase endpoint in production
          to activate live delivery.
        </p>
      </div>
    </div>
  );
}
