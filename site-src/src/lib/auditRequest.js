export const RECIPIENT = "bryan@hyper9media.com";
export const FORM_ACTION = `https://formsubmit.co/${RECIPIENT}`;
export const FORM_VERSION = "2026-12-29-audit-v1";

// Same wording as contact.html. Do not edit without checking the 10DLC registration.
export const SMS_CONSENT =
  "I agree to receive appointment confirmations, reminders, and rescheduling text messages from Hyper9 Media LLC. Message frequency varies, typically 1–4 messages per scheduled appointment. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase or service.";

export function phoneError({ phone, smsConsent }) {
  const digits = phone.replace(/\D/g, "");
  if (smsConsent && !digits) return "Add your mobile number to get appointment texts, or untick the box.";
  if (phone.trim() && (digits.length < 7 || digits.length > 15)) {
    return "Please enter a valid phone number, including the area code.";
  }
  return "";
}

export function buildPayload(form, now = new Date()) {
  return {
    _subject: "Hyper9 website audit request",
    _template: "table",
    _captcha: "false",
    _honey: form.website,
    name: form.name.trim(),
    company: form.company.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    trade: form.trade,
    biggest_time_drain: form.bottleneck || "Not selected",
    message: form.message.trim(),
    sms_consent: form.smsConsent ? "Yes, opted in." : "No consent provided. Do not text.",
    sms_consent_wording: SMS_CONSENT,
    form_version: FORM_VERSION,
    submitted_at_utc: now.toISOString(),
    source_page: "https://hyper9media.com/",
  };
}

// Resolves only when the delivery service confirms it accepted the request.
export async function sendAuditRequest(form, fetchFn = fetch) {
  const res = await fetchFn(`https://formsubmit.co/ajax/${RECIPIENT}`, {
    method: "POST",
    keepalive: true, // finish sending even if the visitor moves on
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(buildPayload(form)),
  });
  const data = await res.json();
  if (!res.ok || String(data.success) !== "true") throw new Error(data.message || "Not accepted");
}
