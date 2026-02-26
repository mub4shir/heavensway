'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  CreditCardIcon,
  ScaleIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const legalDocuments = [
  {
    id: 'terms',
    title: 'Terms & Conditions',
    description:
      'General terms governing the use of Heavensway services and website.',
    href: '/terms',
    icon: DocumentTextIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    description:
      'How we collect, use, and safeguard your personal information.',
    href: '/privacy-policy',
    icon: ShieldCheckIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    id: 'refund',
    title: 'Refund Policy',
    description:
      'Cancellation terms and refund procedures for bookings.',
    href: '/refund-policy',
    icon: CreditCardIcon,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    id: 'security',
    title: 'Payment Security',
    description:
      'Security protocols protecting your financial transactions.',
    href: '/payment-security',
    icon: ScaleIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
];

export default function LegalPage() {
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

      {/* Hero */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
            <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
              Legal Information
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            All essential legal documents and policies related to our services.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {legalDocuments.map((doc, index) => {
            const Icon = doc.icon;
            return (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm h-full">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl ${doc.bgColor}`}>
                        <Icon className={`w-6 h-6 ${doc.color}`} />
                      </div>
                      <CardTitle className="text-xl font-semibold text-gray-800">
                        {doc.title}
                      </CardTitle>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-gray-600 mb-6">
                      {doc.description}
                    </p>

                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-300"
                    >
                      <Link href={doc.href}>
                        Read More
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Block */}
        <motion.div
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif">
            Questions?
          </h2>

          <div className="space-y-2 text-gray-600">
            <p><strong>Email:</strong> heavenswayreservation@gmail.com</p>
            <p><strong>Phone:</strong> +91 9103 412943</p>
            <p><strong>Location:</strong> Srinagar, Kashmir</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}