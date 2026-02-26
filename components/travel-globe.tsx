'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MapPinIcon, CalendarIcon } from '@heroicons/react/24/outline';

// Dynamic globe import
const Globe = dynamic(() => import('react-globe.gl'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-amber-500"></div>
    </div>
  )
});

interface DestinationPin {
  lat: number;
  lng: number;
  name: string;
  color: string;
}

const destinations: DestinationPin[] = [
  { lat: 34.0837, lng: 74.7973, name: 'Srinagar', color: '#C6A85A' },
  { lat: 34.0484, lng: 74.3805, name: 'Gulmarg', color: '#D4AF37' },
  { lat: 34.0150, lng: 75.3180, name: 'Pahalgam', color: '#E6C77A' },
  { lat: 34.2996, lng: 75.2815, name: 'Sonamarg', color: '#BFA14A' },
];

export function TravelGlobe() {
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const globeRef = useRef<any>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (globeRef.current) {
        const controls = globeRef.current.controls();
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.5;
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.enableDamping = true;

        // Focus on Kashmir
        globeRef.current.pointOfView(
          { lat: 34.2, lng: 74.8, altitude: 2.5 },
          2000
        );
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const handlePinClick = (pin: DestinationPin) => {
    setSelectedDestination(pin.name);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDestination(null);
  };

  return (
    <section className="py-28 bg-white relative overflow-hidden">

      {/* Subtle Gold Texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #C6A85A 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            <span className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
              Explore the Valley
            </span>
          </h2>

          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Select a destination to discover curated ascents across Kashmir.
          </p>
        </motion.div>

        {/* Globe */}
        <motion.div
          className="relative w-full h-[500px] md:h-[650px] bg-neutral-950 rounded-3xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Globe
            ref={globeRef}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
            backgroundColor="rgba(0,0,0,0)"
            atmosphereColor="#C6A85A"
            atmosphereAltitude={0.2}
            pointsData={destinations}
            pointLat="lat"
            pointLng="lng"
            pointColor="color"
            pointRadius={0.6}
            pointAltitude={0.02}
            onPointClick={(point: any) => handlePinClick(point)}
          />
        </motion.div>
      </div>

      {/* Modal */}
      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif flex items-center">
              <MapPinIcon className="w-6 h-6 mr-2 text-amber-500" />
              Curated Experiences in {selectedDestination}
            </DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[400px] pr-4">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Signature Valley Ascent
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">

                <div className="flex items-center text-neutral-600">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Custom Duration Available
                </div>

                <div className="text-lg font-semibold text-amber-600">
                  Custom Quote Available
                </div>

                <Button className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white">
                  Plan This Ascent
                </Button>

              </CardContent>
            </Card>

            <div className="text-center py-8 text-neutral-500 text-sm">
              Seasonal journeys are updated regularly.
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

    </section>
  );
}