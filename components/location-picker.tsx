'use client';

import { useState, useRef, useEffect } from 'react';
import { MapPinIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

interface LocationPickerProps {
  onLocationSelect: (location: string) => void;
  placeholder?: string;
  className?: string;
}

const destinations = [
  'Srinagar',
  'Gulmarg',
  'Pahalgam',
  'Sonamarg',
  'Doodhpathri',
  'Yusmarg',
  'Kupwara',
  'Gurez Valley',
  'Aru Valley',
  'Betaab Valley'
];

export function LocationPicker({
  onLocationSelect,
  placeholder = "Select a destination in Kashmir",
  className = ""
}: LocationPickerProps) {

  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filtered, setFiltered] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!inputValue.trim()) {
      setFiltered([]);
      setIsOpen(false);
      return;
    }

    const results = destinations
      .filter(dest =>
        dest.toLowerCase().includes(inputValue.toLowerCase())
      )
      .slice(0, 6);

    setFiltered(results);
    setIsOpen(results.length > 0);
  }, [inputValue]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () =>
      document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (location: string) => {
    setInputValue(location);
    setIsOpen(false);
    onLocationSelect(location);
  };

  return (
    <div className={`relative ${className}`}>

      {/* Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <MapPinIcon className="h-5 w-5 text-amber-500" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => filtered.length > 0 && setIsOpen(true)}
          placeholder={placeholder}
          className="w-full h-14 pl-12 pr-4 text-neutral-900 placeholder-neutral-400 bg-white border border-neutral-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all duration-200 text-lg"
        />
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-neutral-200 rounded-xl shadow-xl z-50 max-h-72 overflow-y-auto"
          >
            {filtered.map((destination, index) => (
              <motion.div
                key={destination}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.04 }}
                onClick={() => handleSelect(destination)}
                className="px-4 py-3 hover:bg-amber-50 cursor-pointer transition-colors duration-150 flex items-center space-x-3"
              >
                <MapPinIcon className="h-4 w-4 text-amber-500 flex-shrink-0" />
                <span className="text-neutral-900 font-medium">
                  {destination}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}