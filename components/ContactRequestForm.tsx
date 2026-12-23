'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState } from 'react';
import useSessionStore from '@/stores/useSessionStore';
import {
  SMS_CONSENT_DETAILS,
  SMS_CONSENT_TEXT,
  SMS_CONSENT_VERSION,
  SMS_POLICY_LINKS,
} from '@/lib/sms-consent';

const emptyForm = { name: '', email: '', phone: '', message: '' };

export default function ContactRequestForm() {
  const id = useId();
  const pathname = usePathname();
  const user = useSessionStore((state) => state.session?.user);
  const [form, setForm] = useState(emptyForm);
  const [customerService, setCustomerService] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    setForm((current) => ({
      ...current,
      name: current.name || user.name || '',
      email: current.email || user.email || '',
      phone: current.phone || user.phone || '',
    }));
  }, [user]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          smsConsent: {
            customerService,
            marketing,
            version: SMS_CONSENT_VERSION,
            sourcePath: pathname,
          },
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setError(result.message || 'Unable to send your message. Please try again.');
        return;
      }
      setForm(emptyForm);
      setCustomerService(false);
      setMarketing(false);
      setSuccess(true);
    } catch {
      setError('Unable to send your message. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const inputClass = 'w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#C84B31] focus:border-[#C84B31] outline-none';

  return (
    <>
      {success && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-lg bg-green-700 p-4 text-white shadow-lg" role="status" aria-live="polite">
          <div className="flex items-start gap-4">
            <p className="flex-1">Thank you for contacting Cooper&apos;s Taxation, our team will get in touch with you shortly.</p>
            <button type="button" onClick={() => setSuccess(false)} aria-label="Dismiss confirmation" className="font-bold text-xl leading-none">×</button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{error}</p>}

        <div>
          <label htmlFor={`${id}-name`} className="block text-gray-800 font-medium mb-1">Name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={200} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="block text-gray-800 font-medium mb-1">Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="block text-gray-800 font-medium mb-1">Phone number</label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="(414) 555-0123" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className={inputClass} />
          <p className="mt-1 text-sm text-gray-600">Please enter a US phone number.</p>
        </div>
        <div>
          <label htmlFor={`${id}-message`} className="block text-gray-800 font-medium mb-1">Message</label>
          <textarea id={`${id}-message`} name="message" required maxLength={5000} rows={4} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} className={`${inputClass} min-h-[120px]`} />
        </div>

        <fieldset className="space-y-3 border-t border-gray-200 pt-4">
          <legend className="font-medium text-gray-800">Text message preferences (optional)</legend>
          <label className="flex items-start gap-3 text-sm text-gray-800">
            <input type="checkbox" name="customerServiceSms" checked={customerService} onChange={(event) => setCustomerService(event.target.checked)} aria-describedby={`${id}-sms-details`} className="mt-1 h-4 w-4 shrink-0 accent-[#C84B31]" />
            <span>{SMS_CONSENT_TEXT.customerService}</span>
          </label>
          <label className="flex items-start gap-3 text-sm text-gray-800">
            <input type="checkbox" name="marketingSms" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} aria-describedby={`${id}-sms-details`} className="mt-1 h-4 w-4 shrink-0 accent-[#C84B31]" />
            <span>{SMS_CONSENT_TEXT.marketing}</span>
          </label>
          <p id={`${id}-sms-details`} className="text-sm leading-relaxed text-gray-700">
            {SMS_CONSENT_DETAILS}{' '}
            <Link href={SMS_POLICY_LINKS.privacy} className="underline text-[#a23c27]">Privacy Policy</Link>
            {' '}and{' '}
            <Link href={SMS_POLICY_LINKS.terms} className="underline text-[#a23c27]">Terms and Conditions</Link>.
          </p>
        </fieldset>

        <button type="submit" disabled={loading} className="w-full rounded-lg bg-[#C84B31] px-4 py-3 font-medium text-white transition hover:bg-[#a84028] disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </>
  );
}
