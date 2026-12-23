import React from 'react';
import Link from 'next/link';

export const dynamic = 'force-static';

const TermsOfUse = () => {
  return (
    <section className="bg-gray-100 py-12 px-4">
      <div className="container mx-auto max-w-7xl bg-white shadow-lg rounded-lg p-8 md:p-12">
        <h1 className="text-3xl font-bold text-[#C84B31] mb-6 font-poppins">
          Terms of Use
        </h1>
        <div className="space-y-6 text-gray-800 text-base leading-relaxed font-poppins">
          <p className="font-poppins text-lg">
            Please read these terms of use carefully before using this site. By
            accessing this website, you are agreeing to be bound by this
            website&apos;s Terms and Conditions of Use, all applicable laws and
            regulations, and agree that you are responsible for compliance with
            any applicable local laws. The materials contained in this website
            are protected by applicable copyright and trademark law.
            Cooper&apos;s Taxation reserves the right, in its sole discretion,
            to modify or update these provisions at any time. Please check this
            page each time you visit this website for the most current
            information.
          </p>

          <h2 className="text-2xl font-semibold font-poppins text-[#C84B31]">
            Privacy Policy
          </h2>

          <h3 className="text-lg font-semibold font-poppins mt-4">General</h3>
          <p className="font-poppins text-lg">
            Cooper&apos;s Taxation is a full-service tax consulting firm
            offering tax return preparation, tax planning, tax compliance,
            accounting, bookkeeping, business advisory, business incorporation,
            and payroll services to a wide variety of clients ranging from
            individuals to small to medium-sized businesses since 2003. We at
            Cooper&apos;s Taxation are sensitive to customer concerns and take
            the confidentiality and privacy of information given to us seriously.
            Customers can specify their preferred method of contact with us, and
            we will not disclose their identity without their expressed or
            written consent.
          </p>

          <h3 className="text-lg font-semibold font-poppins mt-4">Cookies</h3>
          <p className="font-poppins text-lg">
            A cookie is a small text file that websites put on your computer to
            store information about you and your preferences. On our website, we
            use cookies to track users&apos; progress through the site, allowing
            us to make improvements based on usage data. You have the ability to
            accept or decline cookies, but declining cookies may affect your
            experience on the site.
          </p>

          <h3 className="text-lg font-semibold mt-4 font-poppins">Security</h3>
          <p className="font-poppins text-lg">
            Cooper&apos;s Taxation has a legal duty to protect the
            confidentiality of taxpayer information. We take reasonable steps to
            protect any information you submit via our website, in accordance
            with applicable requirements. This includes taking measures to
            protect your data both online and offline from unauthorized access,
            disclosure, or destruction.
          </p>

          <h3 className="text-lg font-semibold font-poppins mt-4">
            Data Protection and Integrity
          </h3>
          <p className="font-poppins text-lg">
            Cooper&apos;s Taxation has reasonable security policies in place to
            protect personal information. However, security cannot be absolutely
            guaranteed. Access to personal information is limited to those with
            a need to know, and we retain such information only as long as
            necessary for our services and applicable legal obligations.
          </p>

          <h3 className="text-lg font-semibold font-poppins mt-4">
            Unsuitable Content
          </h3>
          <p className="font-poppins text-lg">
            When accessing Cooper&apos;s Taxation&apos;s website or using its
            services, you agree not to upload or transmit any unsuitable content
            that is defamatory, obscene, abusive, or in violation of applicable
            laws. Cooper&apos;s Taxation reserves the right to terminate or
            remove such content.
          </p>

          <h3 className="text-lg font-semibold font-poppins mt-4">Website Use and Liability</h3>
          <p className="font-poppins text-lg">
            Do not use the website unlawfully, attempt unauthorized access, interfere
            with its security or availability, or use its materials in violation of
            intellectual property rights. Website information is provided for general
            informational purposes and may not be error-free. To the extent permitted
            by applicable law, Cooper&apos;s Taxation is not liable for losses arising
            from use of, or inability to use, the website. Nothing in these terms limits
            rights or liability that cannot lawfully be limited.
          </p>

          <h3 className="text-lg font-semibold  font-poppins mt-4">
            Intellectual Property Laws
          </h3>
          <p className="font-poppins text-lg">
            Cooper&apos;s Taxation is committed to protecting your data and the
            confidentiality of your information. We have implemented
            technologies and processes to safeguard this data, but users are
            also responsible for taking precautions, such as safeguarding
            passwords or ID numbers when accessing our services.
          </p>

          <h3 className="text-lg font-semibold font-poppins mt-4">
            Copyrights
          </h3>
          <p className="font-poppins text-lg">
            All site content, including design, text, and graphics, is the
            intellectual property of Cooper&apos;s Taxation. All rights
            reserved.
          </p>

          <h3 className="text-lg font-semibold font-poppins  mt-4">
            Disclosure
          </h3>
          <p className="font-poppins text-lg">
            Information you provide via this site may be used to improve our
            services or communicate with you. We may also use your information
            for internal marketing and research purposes.
          </p>

          <h2 className="text-2xl font-semibold text-[#C84B31] mt-8 font-poppins">
            Text Messaging Terms
          </h2>
          <p className="font-poppins text-lg">
            If you opt in, Cooper&apos;s Taxation may send you customer-service text
            messages about your inquiries and services, marketing and promotional
            messages, or both, according to the preferences you select. Message
            frequency varies. Message and data rates may apply. Consent to text
            messages is not a condition of purchase.
          </p>
          <p className="font-poppins text-lg">
            To stop receiving text messages, reply STOP or QUIT at any time. For
            help, reply HELP, call <a className="underline" href="tel:+14144467545">+1 (414) 446-7545</a>,
            {' '}or email <a className="underline" href="mailto:info@cooperstaxation.com">info@cooperstaxation.com</a>.
            See our <Link className="underline" href="/privacy-policy">Privacy Policy</Link> for
            information about how we handle your data.
          </p>

          <h3 className="text-lg font-semibold font-poppins mt-4">
            Notification of Changes to Our Privacy Policy
          </h3>
          <p className="font-poppins text-lg">
            We will post details of any changes to our privacy policy on this
            page to ensure that you are always aware of how we use your
            information.
          </p>

          <h2 className="text-2xl font-semibold text-[#C84B31] mt-8 font-poppins">
            Return Policy
          </h2>
          <p className="font-poppins text-lg">
            Fees once collected will not be refunded except in cases of service
            delivery issues from Cooper&apos;s Taxation. For any refund queries,
            please write to{' '}
            <a
              href="mailto:info@cooperstaxation.com"
              className="text-blue-500 font-poppins"
            >
              info@cooperstaxation.com
            </a>
            .
          </p>

          <h2 className="text-2xl font-semibold text-[#C84B31] mt-8 font-poppins">
            Consent Form Disclosure
          </h2>
          <p className="font-poppins text-lg">
            Federal law requires that we provide this consent form to you.
            Unless authorized by law, we cannot disclose your tax return
            information to third parties for purposes other than the preparation
            and filing of your tax return. Your consent allows Cooper&apos;s
            Taxation to disclose your tax information to its authorized
            personnel or affiliates for the purposes of preparing your tax
            return.
          </p>

          <h1 className="text-lg mt-8 font-poppins  font-bold">
            Contact Information :
          </h1>
          <p className="font-poppins text-lg">
            Cooper&apos;s Taxation<br />
            201, Capital Pk Rd, above cafe Southern,<br />
            Cyber Hills Colony, VIP Hills, Silicon Valley,<br />
            Madhapur, Hyderabad, Telangana 500081
          </p>
          <p className="font-poppins text-lg">
            For any further questions, call us at{' '}
            <strong>+1 (414) 446-7545</strong> or send an email to{' '}
            <a
              href="mailto:info@cooperstaxation.com"
              className="text-blue-500 font-poppins"
            >
              info@cooperstaxation.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default TermsOfUse;
