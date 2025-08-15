import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us – Weatheo',
  description: 'Reach out to the Weatheo team with questions, feedback, or partnership inquiries.',
};

export default function ContactPage() {
  return (
    <main className="bg-white min-h-screen py-16 px-6 sm:px-10 lg:px-20 text-gray-800">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600 mb-10">
          Have a question, suggestion, or partnership inquiry? We’d love to hear from you.
        </p>

        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-2">Email</h2>
          <p className="text-gray-700">
            You can also email us directly at{' '}
            <a
              href="mailto:contact@codelio.fr"
              className="text-blue-600 underline hover:text-blue-800"
            >
              contact@codelio.fr
            </a>
          </p>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}
