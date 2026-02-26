'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhoneIcon, XMarkIcon } from '@heroicons/react/24/solid';

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [hasClosed, setHasClosed] = useState(false);

  const phoneNumber = "917000000000";
  const message = "Hello, I’d like to inquire about Kashmir journeys.";

  // Auto-open once
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasClosed) setOpen(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [hasClosed]);

  return (
    <>
      {/* Floating Button (always visible) */}
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full 
        bg-gradient-to-r from-green-500 to-emerald-600 
        text-white shadow-2xl flex items-center justify-center"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <PhoneIcon className="w-6 h-6" />
      </motion.button>

      {/* Mini Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 w-80 rounded-2xl 
            bg-white shadow-2xl border border-gray-200 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 
              bg-gradient-to-r from-green-500 to-emerald-600 text-white">
              <div>
                <p className="font-semibold text-sm">Heavensway Concierge</p>
                <p className="text-xs opacity-80">Typically replies instantly</p>
              </div>
              <button
                onClick={() => {
                  setOpen(false);
                  setHasClosed(true);
                }}
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div className="bg-gray-100 rounded-xl p-3 text-sm text-gray-700">
                👋 Hello! Planning a Kashmir journey?
                <br />
                We’re here to assist you.
              </div>

              <a
                href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center px-4 py-3 rounded-xl 
                bg-green-500 hover:bg-green-600 text-white 
                font-semibold transition"
              >
                Start WhatsApp Chat
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}