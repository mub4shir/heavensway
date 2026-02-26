'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

export function AboutUs() {
  return (
    <section className="pt-28 pb-24 bg-gradient-to-b from-neutral-50 via-white to-white relative overflow-hidden">

      {/* Subtle Gold Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #C6A85A 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[350px] md:h-[450px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/blog/about-us.jpg"
                alt="Kashmir mountains at sunrise"
                fill
                className="object-cover"
                priority
              />
            
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <Badge className="bg-white/90 backdrop-blur-sm text-amber-700 border-0 px-4 py-2">
                  <SparklesIcon className="w-4 h-4 mr-2" />
                  Kashmir • Elevated Experiences
                </Badge>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight">
              <span className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
                We don’t plan trips.  
                We design ascents.
              </span>
            </h2>

            <p className="text-lg text-neutral-600 leading-relaxed">
              Heavensway was created to redefine how Kashmir is experienced.  
              Every journey is curated with precision, emotion, and altitude in mind —  
              from silent lakes at dawn to snowfields above the clouds.
            </p>

            <p className="text-lg text-neutral-600 leading-relaxed">
              We combine local intelligence with cinematic design to deliver
              immersive, seamless, and unforgettable journeys through the Valley.
            </p>

            <div>
              <Button
                asChild
                className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-semibold px-8 py-4 text-lg"
              >
                <Link href="/about">
                  Discover Our Philosophy
                  <ArrowRightIcon className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}