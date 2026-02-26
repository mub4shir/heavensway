'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { StarIcon } from '@heroicons/react/24/solid';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    id: 1,
    name: 'Elena R.',
    rating: 5,
    text: 'Waking up on Dal Lake at sunrise felt unreal. Every detail was curated perfectly — from the houseboat to the silent shikara ride.',
    destination: 'Srinagar',
    source: 'Google',
    date: 'Jan 2026'
  },
  {
    id: 2,
    name: 'Daniel M.',
    rating: 5,
    text: 'Gulmarg in winter was breathtaking. The gondola ascent and snow silence created a once-in-a-lifetime experience.',
    destination: 'Gulmarg',
    source: 'Google',
    date: 'Dec 2025'
  },
  {
    id: 3,
    name: 'Sofia L.',
    rating: 5,
    text: 'The autumn colors in Pahalgam were beyond cinematic. Heavensway handled everything seamlessly.',
    destination: 'Pahalgam',
    source: 'Journal Review',
    date: 'Oct 2025'
  }
];

export function Testimonials() {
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
              Voices from the Valley
            </span>
          </h2>

          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Reflections from travelers who experienced Kashmir at altitude.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col">
                <CardContent className="p-8 flex flex-col flex-grow">

                  {/* User */}
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="" alt={testimonial.name} />
                      <AvatarFallback className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <div className="font-semibold text-neutral-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-neutral-500">
                        {testimonial.source} • {testimonial.date}
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className="w-5 h-5 text-amber-400"
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-neutral-600 italic leading-relaxed flex-grow">
                    “{testimonial.text}”
                  </p>

                  {/* Destination */}
                  <div className="mt-6 text-sm text-amber-600 font-medium tracking-wide uppercase">
                    {testimonial.destination}
                  </div>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}