'use client';

import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/hero-section';
import { AboutUs } from '@/components/about-us';
import { LatestOffers } from '@/components/latest-offers';
import { Testimonials } from '@/components/testimonials';
import { WhatsAppFloat } from '@/components/whatsapp-float';
import { LeadPopup } from '@/components/lead-popup';
import { LatestBlogArticle } from '@/components/latest-blog-article';
import { Footer } from '@/components/footer';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main>
        <HeroSection />
        <Testimonials />
        <LatestOffers />
        <AboutUs />
        <LatestBlogArticle />

        {/* Premium CTA */}
        <motion.section
          className="py-28 bg-gradient-to-b from-orange-50/40 via-amber-50/20 to-white relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
                <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                  Ready for Your Next Journey?
                </span>
              </h2>

              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                Let our travel experts craft a seamless, unforgettable experience tailored just for you.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold rounded-xl hover:from-orange-700 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Contact Concierge
                </Link>

                <a
                  href="tel:+91919103412943"
                  className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Call: +91 9103 412943
                </a>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </main>



<WhatsAppFloat />


<LeadPopup />
      <Footer />
    </div>
  );
}