'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRightIcon, CalendarIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

const curatedJourneys = [
  {
    id: '1',
    location: 'Gulmarg',
    title: 'Winter Ascent & Gondola Experience',
    duration: '4 Days / 3 Nights',
    image: '/images/offers/gulmarg.jpg',
    href: '/destinations/gulmarg',
  },
  {
    id: '2',
    location: 'Srinagar',
    title: 'Houseboat Dawn & Mughal Gardens',
    duration: '3 Days / 2 Nights',
    image: '/images/offers/srinagar.jpg',
    href: '/destinations/srinagar',
  },
  {
    id: '3',
    location: 'Pahalgam',
    title: 'Lidder Valley Retreat',
    duration: '5 Days / 4 Nights',
    image: '/images/offers/pahalgam.jpg',
    href: '/destinations/pahalgam',
  },
  {
    id: '4',
    location: 'Sonamarg',
    title: 'Golden Meadow Expedition',
    duration: '2 Days / 1 Night',
    image: '/images/offers/sonamarg.jpg',
    href: '/destinations/sonamarg',
  }
];

export function LatestOffers() {
  return (
    <section className="pt-28 pb-24 bg-white relative overflow-hidden">

      {/* Subtle Gold Texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #C6A85A 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container mx-auto px-4 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            <span className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
              Curated Journeys
            </span>
          </h2>

          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Handcrafted experiences designed around Kashmir’s altitude,
            season, and silence.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {curatedJourneys.map((journey, index) => (
            <motion.div
              key={journey.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group border-0 shadow-xl overflow-hidden h-full flex flex-col p-0 hover:shadow-2xl transition-all duration-500">

                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={journey.image}
                    alt={journey.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm uppercase tracking-wider opacity-80">
                      {journey.location}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-6 flex flex-col flex-grow">
                  <CardTitle className="text-lg font-serif font-semibold mb-3 text-neutral-900">
                    {journey.title}
                  </CardTitle>

                  <div className="flex items-center text-neutral-500 text-sm mb-6">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    {journey.duration}
                  </div>

                  <div className="mt-auto">
                    <Button
                      asChild
                      className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-semibold"
                    >
                      <Link href={journey.href}>
                        View Experience
                        <ArrowRightIcon className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>

              </Card>
            </motion.div>
          ))}
        </div>

        {/* Explore All */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-amber-300 text-amber-600 hover:bg-amber-50"
          >
            <Link href="/destinations">
              Explore All Destinations
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </motion.div>

      </div>
    </section>
  );
}