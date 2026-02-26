import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';

export default function RefundPolicyPage() {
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
            Refund & Cancellation Policy
          </h1>

          <div className="prose prose-lg max-w-none text-gray-600">

            <p className="text-lg mb-6">
              At Heavensway, we understand that plans may change. 
              Our cancellation and refund policy is designed to be fair, transparent, 
              and respectful of both our travelers and our local partners in Kashmir.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              1. Cancellation Timeline
            </h2>

            <ul className="list-disc pl-6 mb-6">
              <li>More than 30 days before departure — 100% refund</li>
              <li>15–30 days before departure — 75% refund</li>
              <li>7–14 days before departure — 50% refund</li>
              <li>Less than 7 days — Non-refundable</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              2. How to Request a Refund
            </h2>

            <ol className="list-decimal pl-6 mb-6">
              <li>Email our concierge team</li>
              <li>Include your booking reference</li>
              <li>Provide cancellation reason (if applicable)</li>
              <li>Allow 5–10 business days for processing</li>
            </ol>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              3. Exceptional Circumstances
            </h2>

            <p className="mb-6">
              In cases of force majeure (natural events, government travel restrictions, 
              medical emergencies), refunds or rescheduling options will be handled individually.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              4. Method of Refund
            </h2>

            <ul className="list-disc pl-6 mb-6">
              <li>Card payments — Refunded to original card</li>
              <li>Bank transfers — Refunded to originating account</li>
              <li>Digital payments — Refunded to original method</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              5. Contact
            </h2>

            <p>
              For all refund inquiries:<br />
              Email: heavenswayreservation@gmail.com<br />
              Phone: +91 9103 412943
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}