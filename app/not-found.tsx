'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { 
  ExclamationTriangleIcon, 
  HomeIcon, 
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-gray-50 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4"
        >
          <ExclamationTriangleIcon className="w-24 h-24 text-orange-500 mx-auto mb-6" />

          <h1 className="text-7xl font-bold font-serif bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent mb-4">
            404
          </h1>

          <h2 className="text-3xl font-bold text-gray-800 mb-6 font-serif">
            Page Not Found
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
            The page you are looking for doesn’t exist or is currently under development.
          </p>
        </motion.div>
      </section>

      {/* Construction Card */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
            <CardContent className="p-10 text-center">
              <WrenchScrewdriverIcon className="w-16 h-16 text-orange-600 mx-auto mb-6" />
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4 font-serif">
                Under Construction
              </h3>

              <p className="text-gray-600 mb-8">
                Our team is crafting something exceptional. 
                Thank you for your patience.
              </p>

              <Button
                asChild
                className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold px-8 py-3"
              >
                <Link href="/">
                  <HomeIcon className="w-5 h-5 mr-2" />
                  Return Home
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Help */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 font-serif">
            Need Assistance?
          </h3>

          <p className="text-gray-600 mb-8">
            Contact our concierge team for immediate support.
          </p>

          <Button
            asChild
            variant="outline"
            className="border-orange-200 text-orange-600 hover:bg-orange-50"
          >
            <Link href="/contact">
              Contact Us
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}