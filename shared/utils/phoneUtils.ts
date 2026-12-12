/**
 * Sanitizes phone input: preserves optional leading '+', strips any non-digit character.
 */
export function sanitizePhoneNumber(raw: string): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  const hasLeadingPlus = trimmed.startsWith("+");
  const digitsOnly = trimmed.replace(/\D/g, "");
  return hasLeadingPlus ? `+${digitsOnly}` : digitsOnly;
}

/**
 * Validates international phone numbers based on ITU-T E.164:
 * Must have between 7 and 15 digits (excluding the optional leading '+').
 */
export function isValidPhoneNumber(phone: string): boolean {
  if (!phone) return false;
  const sanitized = sanitizePhoneNumber(phone);
  const digits = sanitized.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

/**
 * Validates email addresses using standard RFC 5322 compatible pattern.
 */
export const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function isValidEmail(email: string): boolean {
  if (!email) return false;
  return EMAIL_PATTERN.test(email.trim());
}

