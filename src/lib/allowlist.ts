/** Normalize to E.164-ish US-friendly form: +1XXXXXXXXXX when possible. */
export function normalizePhone(input: string): string {
  const trimmed = input.trim();
  const digits = trimmed.replace(/\D/g, "");

  if (digits.length === 10) {
    return `+1${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+${digits}`;
  }
  if (trimmed.startsWith("+") && digits.length >= 10) {
    return `+${digits}`;
  }
  return digits ? `+${digits}` : "";
}

export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    const area = digits.slice(1, 4);
    const mid = digits.slice(4, 7);
    const last = digits.slice(7);
    return `+1 (${area}) ${mid}-${last}`;
  }
  return phone;
}

export function getAllowedPhones(): string[] {
  const raw = process.env.NEXT_PUBLIC_ALLOWED_PHONES ?? "";
  return raw
    .split(",")
    .map((p) => normalizePhone(p))
    .filter(Boolean);
}

export function isPhoneAllowed(phone: string): boolean {
  const normalized = normalizePhone(phone);
  if (!normalized) return false;
  const allowed = getAllowedPhones();
  // Dev convenience: empty allowlist accepts any valid-looking US number
  if (allowed.length === 0) {
    return normalized.replace(/\D/g, "").length >= 10;
  }
  return allowed.includes(normalized);
}
