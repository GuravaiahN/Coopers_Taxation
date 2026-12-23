//models/Contact.us

import mongoose, { Schema, Document } from 'mongoose';
import type { SmsConsentPurpose } from '@/lib/sms-consent';

export interface ISmsConsent {
  purpose: SmsConsentPurpose;
  phone: string;
  acceptedAt: Date;
  sourcePath: string;
  disclosureVersion: string;
  disclosureText: string;
  disclosureDetails: string;
  privacyPolicyPath: string;
  termsPath: string;
}

export interface IContact extends Document {
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: Date;
  smsConsents?: ISmsConsent[];
}

const SmsConsentSchema = new Schema<ISmsConsent>(
  {
    purpose: { type: String, enum: ['customerService', 'marketing'], required: true },
    phone: { type: String, required: true },
    acceptedAt: { type: Date, required: true },
    sourcePath: { type: String, required: true },
    disclosureVersion: { type: String, required: true },
    disclosureText: { type: String, required: true },
    disclosureDetails: { type: String, required: true },
    privacyPolicyPath: { type: String, required: true },
    termsPath: { type: String, required: true },
  },
  { _id: false }
);

const ContactSchema: Schema = new Schema<IContact>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    message: { type: String, required: true },
    smsConsents: { type: [SmsConsentSchema], default: undefined },
  },
  { timestamps: true }
);

export default mongoose.models.Contact ||
  mongoose.model<IContact>('Contact', ContactSchema);
