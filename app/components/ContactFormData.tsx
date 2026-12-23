'use client';
import React, { useEffect, useState } from 'react';

interface Contact {
  _id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
  smsConsents?: {
    purpose: 'customerService' | 'marketing';
    acceptedAt: string;
    sourcePath: string;
    disclosureVersion: string;
    disclosureText: string;
    disclosureDetails: string;
  }[];
}

const ContactFormData: React.FC<{ isAdmin?: boolean }> = ({ isAdmin }) => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    let active = true;
    const fetchContactData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/contact-data?page=${currentPage}&limit=10`);
        const data = await response.json();
        if (!active) return;

        if (data.success) {
          setContacts(data.data || []);
          setTotalPages(Math.max(1, data.totalPages || 0));
        } else {
          setError(data.message || 'Failed to fetch contact data');
          setContacts([]);
        }
      } catch (err) {
        if (!active) return;
        setError('An error occurred while fetching contact data');
        setContacts([]);
        console.error('Error fetching contact data:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchContactData();
    return () => { active = false; };
  }, [currentPage]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C84B31]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 p-6">
        <p className="font-poppins">{error}</p>
      </div>
    );
  }

  if (!contacts || contacts.length === 0) {
    return (
      <div className="text-center text-gray-500 p-6">
        <p className="font-poppins">No contact messages found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-poppins text-[#C84B31] mb-4">Contact Form Submissions</h2>
      <p className="text-sm text-gray-700">
        Text-message choices below show what was recorded for each submission.
        They do not reflect later opt-outs; check the messaging provider before sending.
      </p>
      
      <div className="grid gap-4">
        {contacts.map((contact) => (
          <div key={contact._id} className="bg-white border rounded-lg p-6 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-poppins text-gray-800 font-semibold">
                  {contact.name}
                </h3>
                <p className="text-sm text-gray-600 font-poppins">{contact.email}</p>
                <p className="text-sm text-gray-600 font-poppins">{contact.phone}</p>
              </div>
              <span className="text-xs text-gray-500 font-poppins">
                {new Date(contact.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
            
            <div>
              <h4 className="text-md font-poppins text-gray-700 font-medium mb-1">Message:</h4>
              <p className="text-sm font-poppins text-gray-800 leading-relaxed">
                {contact.message}
              </p>
            </div>
            <div className="mt-4 border-t pt-3 text-sm text-gray-700">
              <h4 className="font-medium mb-1">Text-message consent recorded with this submission</h4>
              {contact.smsConsents?.length ? (
                <ul className="space-y-2">
                  {contact.smsConsents.map((consent) => (
                    <li key={consent.purpose}>
                      <strong>{consent.purpose === 'customerService' ? 'Customer service' : 'Marketing'}</strong>
                      {' '}— {new Date(consent.acceptedAt).toLocaleString()} from {consent.sourcePath}
                      {' '}(disclosure {consent.disclosureVersion})
                      <p>{consent.disclosureText} {consent.disclosureDetails}</p>
                    </li>
                  ))}
                </ul>
              ) : <p>No text-message consent recorded.</p>}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-4">
        <button type="button" onClick={() => setCurrentPage((page) => page - 1)} disabled={currentPage <= 1} className="rounded border px-3 py-2 disabled:opacity-50">Previous</button>
        <span>Page {currentPage} of {totalPages}</span>
        <button type="button" onClick={() => setCurrentPage((page) => page + 1)} disabled={currentPage >= totalPages} className="rounded border px-3 py-2 disabled:opacity-50">Next</button>
      </div>
    </div>
  );
};

export default ContactFormData;
