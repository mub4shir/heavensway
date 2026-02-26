'use client';

import { motion } from 'framer-motion';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ClockIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

export function LatestBlogArticle() {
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
              From the Journal
            </span>
          </h2>

          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Insights, seasonal intelligence, and deep local knowledge —
            curated for travelers who seek more than scenery.
          </p>
        </motion.div>

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="max-w-5xl mx-auto border-0 shadow-2xl overflow-hidden p-0 group">

            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* Image */}
              <div className="relative h-72 lg:h-full min-h-[400px] overflow-hidden">
                <Image
                  src="/images/blog/kashmir-autumn.jpg"
                  alt="Autumn in Kashmir"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

                <Badge className="absolute top-6 left-6 bg-white/90 text-amber-700 border-0 shadow-lg">
                  Autumn Edition
                </Badge>
              </div>

              {/* Content */}
              <div className="p-10 lg:p-14 flex flex-col justify-center">

                <div className="flex items-center mb-4 text-sm text-neutral-500">
                  <ClockIcon className="w-4 h-4 mr-2" />
                  6 min read
                </div>

                <CardTitle className="text-2xl lg:text-3xl font-serif font-bold mb-6 text-neutral-900">
                  Why Autumn in Kashmir Feels Like Walking Through Firelight
                </CardTitle>

                <p className="text-neutral-600 leading-relaxed mb-8">
                  As the Chinar trees ignite in crimson and gold, the Valley
                  shifts into its most cinematic season. This guide explores
                  where to experience peak foliage, how to photograph the
                  floating gardens, and when to avoid tourist density.
                </p>

                <Button
                  asChild
                  className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-semibold w-fit"
                >
                  <Link href="/journal/autumn-in-kashmir">
                    Read the Full Story
                    <ArrowRightIcon className="w-4 h-4 ml-2" />
                  </Link>
                </Button>

              </div>

            </div>
          </Card>
        </motion.div>

        {/* View All */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-amber-300 text-amber-600 hover:bg-amber-50"
          >
            <Link href="/journal">
              Explore All Articles
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </motion.div>

      </div>
    </section>
  );
}