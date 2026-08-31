const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s().-]{7,20}$/;

export interface FieldErrors {
  [field: string]: string | undefined;
}

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  return PHONE_RE.test(value.trim());
}

export interface InquiryFormValues {
  company: string;
  country: string;
  phone: string;
  whatsapp?: string;
  email: string;
  message: string;
}

export function validateInquiryForm(
  values: InquiryFormValues,
  messages: {
    required: string;
    invalidEmail: string;
    invalidPhone: string;
    tooShort: string;
  },
): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.company.trim()) errors.company = messages.required;
  if (!values.country.trim()) errors.country = messages.required;

  if (!values.phone.trim()) {
    errors.phone = messages.required;
  } else if (!isValidPhone(values.phone)) {
    errors.phone = messages.invalidPhone;
  }

  if (values.whatsapp && values.whatsapp.trim() && !isValidPhone(values.whatsapp)) {
    errors.whatsapp = messages.invalidPhone;
  }

  if (!values.email.trim()) {
    errors.email = messages.required;
  } else if (!isValidEmail(values.email)) {
    errors.email = messages.invalidEmail;
  }

  if (!values.message.trim()) {
    errors.message = messages.required;
  } else if (values.message.trim().length < 8) {
    errors.message = messages.tooShort;
  }

  return errors;
}
