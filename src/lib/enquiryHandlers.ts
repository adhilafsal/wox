/**
 * Unified Enquiry Validation & Backend Service Abstraction
 * ---------------------------------------------------------------------------
 * Ready for future REST API, Email worker, CRM, or Supabase Edge Function.
 *
 * Configure `VITE_ENQUIRY_API_ENDPOINT` in `.env` to enable live submissions.
 * When unset, submissions transparently return `status: 'unconfigured'` and
 * NEVER display fake delivery confirmations.
 */

export type EnquiryKind = 'distributor' | 'private_label' | 'contact';

export interface DistributorFormValues {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  country: string;
  state: string;
  city: string;
  businessType: string;
  message: string;
  /** Hidden spam-protection honeypot field — must stay empty. */
  website?: string;
}

export interface PrivateLabelFormValues {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  targetCategory: string;
  packagingInterest: string;
  message: string;
  website?: string;
}

export interface ContactFormValues {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  enquiryType: string;
  message: string;
  website?: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export type EnquirySubmitResponse =
  | { status: 'submitted'; reference?: string }
  | { status: 'unconfigured'; preparedAt: string }
  | { status: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s\-()]{6,20}$/;

export function validateDistributorForm(
  values: DistributorFormValues,
): ValidationErrors<DistributorFormValues> {
  const errors: ValidationErrors<DistributorFormValues> = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!values.companyName.trim()) errors.companyName = 'Please enter your company name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!values.phoneNumber.trim()) errors.phoneNumber = 'Please enter a contact phone number.';
  else if (!PHONE_PATTERN.test(values.phoneNumber.trim()))
    errors.phoneNumber = 'Please enter a valid phone number.';
  if (!values.country.trim()) errors.country = 'Please specify your country.';
  if (!values.state.trim()) errors.state = 'Please specify your state or region.';
  if (!values.city.trim()) errors.city = 'Please specify your city.';
  if (!values.businessType.trim()) errors.businessType = 'Please select your business type.';
  if (!values.message.trim()) errors.message = 'Please share a brief overview of your enquiry.';
  else if (values.message.trim().length < 15)
    errors.message = 'Please provide at least 15 characters.';
  return errors;
}

export function validatePrivateLabelForm(
  values: PrivateLabelFormValues,
): ValidationErrors<PrivateLabelFormValues> {
  const errors: ValidationErrors<PrivateLabelFormValues> = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!values.companyName.trim()) errors.companyName = 'Please enter your company name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!values.phoneNumber.trim()) errors.phoneNumber = 'Please enter a contact phone number.';
  else if (!PHONE_PATTERN.test(values.phoneNumber.trim()))
    errors.phoneNumber = 'Please enter a valid phone number.';
  if (!values.targetCategory.trim()) errors.targetCategory = 'Please select a target category.';
  if (!values.packagingInterest.trim())
    errors.packagingInterest = 'Please choose a packaging direction.';
  if (!values.message.trim()) errors.message = 'Please describe your brand requirements.';
  else if (values.message.trim().length < 15)
    errors.message = 'Please provide at least 15 characters.';
  return errors;
}

export function validateContactForm(
  values: ContactFormValues,
): ValidationErrors<ContactFormValues> {
  const errors: ValidationErrors<ContactFormValues> = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (values.phoneNumber.trim() && !PHONE_PATTERN.test(values.phoneNumber.trim()))
    errors.phoneNumber = 'Please enter a valid phone number.';
  if (!values.enquiryType.trim()) errors.enquiryType = 'Please choose an enquiry type.';
  if (!values.message.trim()) errors.message = 'Please enter your message.';
  else if (values.message.trim().length < 10)
    errors.message = 'Please provide at least 10 characters.';
  return errors;
}

/**
 * Shared service abstraction for submitting any WOX enquiry form.
 */
export async function submitEnquiry<
  T extends { website?: string },
>(kind: EnquiryKind, values: T): Promise<EnquirySubmitResponse> {
  // Silent spam-bot trap: reject honeypot-populated submissions safely.
  if (values.website && values.website.trim().length > 0) {
    return { status: 'error', message: 'Submission rejected by spam protection.' };
  }

  const endpoint = (import.meta.env.VITE_ENQUIRY_API_ENDPOINT as string | undefined)?.trim();

  if (!endpoint) {
    return {
      status: 'unconfigured',
      preparedAt: new Date().toISOString(),
    };
  }

  try {
    const cleanPayload = Object.fromEntries(
      Object.entries(values).filter(([key]) => key !== 'website'),
    );

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind,
        submittedAt: new Date().toISOString(),
        data: cleanPayload,
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `Unable to submit enquiry right now (HTTP ${response.status}). Please try again later.`,
      };
    }

    let reference: string | undefined;
    try {
      const json = (await response.json()) as { reference?: string; id?: string };
      reference = json.reference ?? json.id;
    } catch {
      reference = undefined;
    }

    return { status: 'submitted', reference };
  } catch {
    return {
      status: 'error',
      message: 'A network error prevented submission. Please check your connection and try again.',
    };
  }
}
