// Keep the displayed text and the evidence saved by the API in sync.
// Change the version whenever any of these disclosures change.
export const SMS_CONSENT_VERSION = '2026-12-23-v1';

export const SMS_CONSENT_TEXT = {
  customerService:
    "I agree to receive customer-service text messages from Cooper's Taxation about my inquiries and services.",
  marketing:
    "I agree to receive marketing and promotional text messages from Cooper's Taxation.",
} as const;

export const SMS_CONSENT_DETAILS =
  'Message frequency varies. Message and data rates may apply. Reply STOP or QUIT to opt out, or HELP for help. Consent is not a condition of purchase.';

export const SMS_POLICY_LINKS = {
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
} as const;

export type SmsConsentPurpose = keyof typeof SMS_CONSENT_TEXT;
