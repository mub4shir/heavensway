'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  ClockIcon,
  ArrowRightIcon,
  TagIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

/* ============================= */
/* Mock Journal Data             */
/* ============================= */

const journalArticles = [
  {
    id: '1',
    title: 'When to Visit Kashmir: A Seasonal Guide',
    excerpt:
      'Each season in Kashmir transforms the valley into a completely different world. From tulip springs to snow-covered winters, here is when to plan your ascent.',
    image: '/images/blog/kashmir-seasons.jpg',
    category: 'Travel Guide',
    readTime: '6 min read',
    date: 'March 2026',
    featured: true,
    href: '/journal/when-to-visit-kashmir',
  },
  {
    id: '2',
    title: 'Inside a Dal Lake Houseboat Experience',
    excerpt:
      'What does it truly feel like to wake up floating on Himalayan waters? A detailed look into Kashmir’s most iconic luxury stay.',
    image: '/images/blog/dal-lake.jpg',
    category: 'Experiences',
    readTime: '5 min read',
    date: 'February 2026',
    featured: false,
    href: '/journal/dal-lake-houseboats',
  },
  {
    id: '3',
    title: 'Preparing for a Himalayan Trek',
    excerpt:
      'Altitude, gear, weather, endurance. Everything you must prepare before stepping into the alpine wilderness of Sonamarg.',
    image: '/images/blog/himalayan-trek.jpg',
    category: 'Adventure',
    readTime: '8 min read',
    date: 'January 2026',
    featured: false,
    href: '/journal/himalayan-trek-preparation',
  },
];

export default function JournalPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 text-center bg-gradient-to-b from-white to-neutral-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4"
        >
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">
            <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              The Heavensway Journal
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stories, guides, and insights from the Himalayas.
          </p>
        </motion.div>
      </section>

      {/* Articles */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {journalArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col p-0">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                    <Badge className="absolute top-4 left-4 bg-white/90 text-gray-800 border-0">
                      <TagIcon className="w-3 h-3 mr-1" />
                      {article.category}
                    </Badge>

                    {article.featured && (
                      <Badge className="absolute top-4 right-4 bg-orange-600 text-white border-0">
                        Featured
                      </Badge>
                    )}
                  </div>

                  <CardHeader className="px-6 pt-6 pb-0">
                    <CardTitle className="text-lg font-semibold group-hover:text-orange-600 transition-colors">
                      {article.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="px-6 pb-6 flex flex-col flex-grow">
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>

                    <div className="flex justify-between text-sm text-gray-500 mb-4">
                      <span className="flex items-center">
                        <CalendarIcon className="w-4 h-4 mr-1" />
                        {article.date}
                      </span>
                      <span className="flex items-center">
                        <ClockIcon className="w-4 h-4 mr-1" />
                        {article.readTime}
                      </span>
                    </div>

                    <Button
                      asChild
                      className="mt-auto bg-gradient-to-r from-orange-600 to-amber-600 text-white"
                    >
                      <Link href={article.href}>
                        Read Article
                        <ArrowRightIcon className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 font-serif">
            Stay Aligned with the Mountains
          </h3>
          <p className="text-gray-600 mb-8">
            Subscribe to receive seasonal travel insights and curated Himalayan stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input type="email" placeholder="Your email address" />
            <Button className="bg-gradient-to-r from-orange-600 to-amber-600 text-white">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}