import Image from 'next/image';
import ContactRequestForm from './ContactRequestForm';

export default function Contact() {
  return (
    <section id="contact" className="bg-[#fafafa] py-16 relative">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#C84B31] mb-4">Let’s Get in Touch</h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
            Have questions about taxation, filings, or our services? Reach out through the form — we’re here to help.
          </p>
          <div className="relative w-full h-72 sm:h-80 md:h-96">
            <Image src="/images/contact-workspace.webp" alt="Organized workspace with a calculator, notebook, and stationery" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover rounded-xl" />
          </div>
        </div>
        <div className="w-full lg:w-1/2 bg-white border border-gray-200 shadow-xl rounded-xl p-8">
          <ContactRequestForm />
        </div>
      </div>
    </section>
  );
}
