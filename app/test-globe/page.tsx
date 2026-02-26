import { TravelGlobe } from '@/components/travel-globe';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';

export default function GlobePreviewPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">

      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/" className="flex items-center">
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>

          <h1 className="text-2xl font-bold font-serif bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            Heavensway
          </h1>
        </div>
      </div>

      {/* Globe Section */}
      <div className="container mx-auto py-16">
        <h2 className="text-4xl font-bold text-center mb-6 font-serif bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
          Interactive Globe Preview
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Explore curated destinations around the world. 
          Click a location to preview available journeys.
        </p>

        <TravelGlobe />
      </div>

    </div>
  );
}