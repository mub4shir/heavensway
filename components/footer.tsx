'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPinIcon } from '@heroicons/react/24/outline';
import { FaFacebook, FaInstagram } from 'react-icons/fa';

const footerLinks = {
  destinations: [
    { name: 'Srinagar', href: '/destinations/srinagar' },
    { name: 'Gulmarg', href: '/destinations/gulmarg' },
    { name: 'Pahalgam', href: '/destinations/pahalgam' },
    { name: 'Sonamarg', href: '/destinations/sonamarg' },
  ],
  company: [
    { name: 'Home', href: '/' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'Experiences', href: '/experiences' },
    { name: 'Journal', href: '/journal' },
  ],
};

export function Footer() {
  return (
    <footer className="text-white relative overflow-hidden bg-neutral-950">

      {/* Subtle Gold Texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #C6A85A 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10">

        {/* Main */}
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-serif bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                Heavensway
              </h3>

              <p className="text-neutral-400 leading-relaxed">
                A cinematic gateway to Kashmir.  
                Designed for travelers who seek elevation,
                silence, and rare experiences.
              </p>

              <div className="flex items-center space-x-3 text-neutral-400">
                <MapPinIcon className="w-5 h-5 text-amber-400" />
                <span>Srinagar, Kashmir</span>
              </div>
            </motion.div>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="text-lg font-semibold text-white">
                Explore
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-neutral-400 hover:text-amber-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Destinations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="text-lg font-semibold text-white">
                Destinations
              </h4>
              <ul className="space-y-3">
                {footerLinks.destinations.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-neutral-400 hover:text-amber-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Social */}
              <div className="flex space-x-4 pt-4">
                {/* <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  className="text-neutral-400 hover:text-amber-400 transition-colors"
                >
                  <FaFacebook className="w-5 h-5" />
                </a> */}

                <a
                  href="https://www.instagram.com/heavens.way__?igsh=ZmUyM20wazcxdHJu&utm_source=qr"
                  target="_blank"
                  className="text-neutral-400 hover:text-amber-400 transition-colors"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-8 text-center text-neutral-500 text-sm">
            © 2026 Heavensway. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}