

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';

export function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [closed, setClosed] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    travelers: '',
    message: '',
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!closed) setOpen(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, [closed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `New Kashmir Inquiry – ${form.name}`;
    const body = `
Full Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Travel Date: ${form.date}
Travelers: ${form.travelers}

Message:
${form.message}
    `;

    window.location.href = `mailto:heavenswayreservation@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setOpen(false);
    setClosed(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ duration: 0.3 }}
            className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
            w-[95%] max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 
            bg-gradient-to-r from-orange-500 to-pink-500 text-white">
              <h3 className="font-semibold text-lg">
                Save up to <span className="font-bold">50% OFF</span>
              </h3>
              <button
                onClick={() => {
                  setOpen(false);
                  setClosed(true);
                }}
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">

              <input
                required
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-orange-400"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                required
                type="email"
                placeholder="Email"
                className="w-full border rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-orange-400"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <input
                type="tel"
                placeholder="Phone"
                className="w-full border rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-orange-400"
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />

              {/* Date + Travelers Row */}
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="date"
                  className="border rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-orange-400"
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />

                <input
                  required
                  type="number"
                  min="1"
                  placeholder="Travelers"
                  className="border rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-orange-400"
                  onChange={(e) => setForm({ ...form, travelers: e.target.value })}
                />
              </div>

              <textarea
                placeholder="Message"
                rows={3}
                className="w-full border rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-orange-400"
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              <button
                type="submit"
                className="w-full py-3 rounded-lg text-white font-semibold 
                bg-gradient-to-r from-orange-500 to-pink-500 
                hover:from-orange-600 hover:to-pink-600 transition"
              >
                CONNECT WITH EXPERTS
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}