import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';

export default function PaymentSecurityPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">

      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/" className="flex items-center">
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>

          <h1 className="text-2xl font-bold font-serif bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            Heavensway
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-sm rounded-2xl p-10 shadow-xl">

          <h1 className="text-3xl font-bold text-gray-800 mb-8 font-serif">
            Payment Security
          </h1>

          <div className="prose prose-lg max-w-none text-gray-600">

            <p className="text-lg mb-6">
              Protecting your financial information is a top priority at Heavensway.
              We implement industry-grade security standards to ensure every transaction is secure.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              1. Security Protocols
            </h2>
            <ul className="list-disc pl-6 mb-6">
              <li>SSL encryption for all transactions</li>
              <li>PCI DSS compliant payment processing</li>
              <li>Two-factor authentication where applicable</li>
              <li>Regular security audits and monitoring</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              2. Accepted Payment Methods
            </h2>
            <ul className="list-disc pl-6 mb-6">
              <li>Credit Cards (Visa, Mastercard)</li>
              <li>Debit Cards</li>
              <li>Bank Transfers</li>
              <li>In-office payments (where applicable)</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              3. Data Protection
            </h2>
            <ul className="list-disc pl-6 mb-6">
              <li>Encrypted data transmission</li>
              <li>Secure payment gateway integration</li>
              <li>No storage of full card details on our servers</li>
              <li>Strict access control protocols</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              4. Fraud Monitoring
            </h2>
            <ul className="list-disc pl-6 mb-6">
              <li>Real-time transaction monitoring</li>
              <li>Suspicious activity detection</li>
              <li>Fraud prevention systems</li>
              <li>Routine vulnerability assessments</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              5. Your Responsibility
            </h2>
            <ul className="list-disc pl-6 mb-6">
              <li>Use secure internet connections</li>
              <li>Never share your payment credentials</li>
              <li>Monitor your bank statements regularly</li>
              <li>Report suspicious activity immediately</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              6. Contact
            </h2>
            <p>
              For security-related inquiries:<br />
              Email: heavenswayreservation@gmail.com<br />
              Phone: +91 9103 412943
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}