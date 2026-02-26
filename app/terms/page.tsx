import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';

export default function TermsPage() {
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
            Terms & Conditions
          </h1>

          <div className="prose prose-lg max-w-none text-gray-600">

            <p className="text-lg mb-6">
              Welcome to Heavensway. Please read these Terms & Conditions carefully before using our website or booking our services.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="mb-6">
              By accessing or using our website and services, you agree to be bound by these Terms & Conditions. 
              If you do not agree, please refrain from using our services.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              2. Services
            </h2>
            <p className="mb-6">
              Heavensway provides curated travel experiences, tour packages, and related services. 
              All information presented on our website is for informational purposes and may be updated without prior notice.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              3. Bookings & Payments
            </h2>
            <p className="mb-6">
              A booking is considered valid only after confirmation from Heavensway. 
              Payment terms are outlined in the respective offer details and must be adhered to in order to secure your reservation.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              4. Cancellations & Changes
            </h2>
            <p className="mb-6">
              Cancellation policies vary depending on the selected journey. 
              Please refer to our Refund Policy for full details regarding eligibility and timelines.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              5. Liability
            </h2>
            <p className="mb-6">
              While we strive to provide exceptional service, Heavensway cannot guarantee uninterrupted availability 
              or error-free operation of the website. We are not liable for unforeseen circumstances beyond our control.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              6. Governing Law
            </h2>
            <p className="mb-6">
              These Terms & Conditions are governed by applicable local laws. 
              Any disputes shall be resolved in accordance with those regulations.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
              7. Contact
            </h2>
            <p>
              For questions regarding these Terms & Conditions:<br />
              Email: heavenswayreservation@gmail.com<br />
              Phone: +91 9103 412943<br />
              Location: Srinagar, Kashmir
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}