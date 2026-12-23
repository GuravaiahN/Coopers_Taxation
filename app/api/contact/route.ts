import { NextRequest, NextResponse } from 'next/server';
import validator from 'validator';
import Contact, { type ISmsConsent } from '@/models/Contact';
import { connectToDatabase } from '@/utils/db';
import {
  SMS_CONSENT_DETAILS,
  SMS_CONSENT_TEXT,
  SMS_CONSENT_VERSION,
  SMS_POLICY_LINKS,
  type SmsConsentPurpose,
} from '@/lib/sms-consent';

export const dynamic = 'force-dynamic';

const formPaths = new Set(['/', '/contact', '/contact-us']);

function normalizeUSPhone(phone: string): string | null {
  if (!/^\+?[0-9() .-]+$/.test(phone)) return null;
  const digits = phone.replace(/\D/g, '');
  const national = digits.length === 11 && digits.startsWith('1')
    ? digits.slice(1)
    : digits;
  return national.length === 10 ? `+1${national}` : null;
}

export async function POST(req: NextRequest): Promise<Response> {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid request.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' ||
      typeof body.name !== 'string' || typeof body.email !== 'string' ||
      typeof body.phone !== 'string' || typeof body.message !== 'string') {
    return NextResponse.json({ success: false, message: 'All fields are required.' }, { status: 400 });
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const message = body.message.trim();
  const phone = normalizeUSPhone(body.phone.trim());
  if (!name || name.length > 200 || !validator.isEmail(email) || email.length > 254 ||
      !phone || !message || message.length > 5000) {
    return NextResponse.json(
      { success: false, message: 'Please provide a name, valid email and US phone number, and a message.' },
      { status: 400 }
    );
  }

  // Older clients may submit an inquiry without SMS choices. Such submissions
  // never create consent records.
  const choice = body.smsConsent;
  if (choice !== undefined &&
      (!choice || typeof choice !== 'object' || Array.isArray(choice) ||
       typeof choice.customerService !== 'boolean' || typeof choice.marketing !== 'boolean')) {
    return NextResponse.json({ success: false, message: 'Invalid text-message preferences.' }, { status: 400 });
  }

  const selected: SmsConsentPurpose[] = [];
  if (choice?.customerService === true) selected.push('customerService');
  if (choice?.marketing === true) selected.push('marketing');

  if (selected.length > 0 &&
      (choice.version !== SMS_CONSENT_VERSION || !formPaths.has(choice.sourcePath))) {
    return NextResponse.json(
      { success: false, message: 'The consent form has changed. Please refresh the page and review your choices.' },
      { status: 409 }
    );
  }

  const acceptedAt = new Date();
  const smsConsents: ISmsConsent[] = selected.map((purpose) => ({
    purpose,
    phone,
    acceptedAt,
    sourcePath: choice.sourcePath,
    disclosureVersion: SMS_CONSENT_VERSION,
    disclosureText: SMS_CONSENT_TEXT[purpose],
    disclosureDetails: SMS_CONSENT_DETAILS,
    privacyPolicyPath: SMS_POLICY_LINKS.privacy,
    termsPath: SMS_POLICY_LINKS.terms,
  }));

  try {
    await connectToDatabase();
    await new Contact({
      name,
      email,
      phone,
      message,
      ...(smsConsents.length > 0 ? { smsConsents } : {}),
    }).save();

    return NextResponse.json({ success: true, message: 'Message received!' });
  } catch (error) {
    console.error('Error saving contact form:', error);
    return NextResponse.json(
      { success: false, message: 'Unable to send your message. Please try again.' },
      { status: 500 }
    );
  }
}
