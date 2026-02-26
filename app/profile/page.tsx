'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, CreditCard, Clock } from 'lucide-react';

/* Demo bookings */
const mockBookings = [
  {
    id: '1',
    offerTitle: 'Istanbul Luxury Escape – 21 Nov 2025',
    location: 'Istanbul, Turkey',
    departureDate: '21 Nov 2025',
    numberOfPeople: 2,
    totalPrice: '658.00',
    status: 'confirmed',
    createdAt: '15 Jan 2025',
  },
  {
    id: '2',
    offerTitle: 'Vienna Winter Experience – 21 Nov 2025',
    location: 'Vienna, Austria',
    departureDate: '21 Nov 2025',
    numberOfPeople: 1,
    totalPrice: '415.00',
    status: 'pending',
    createdAt: '10 Jan 2025',
  },
];

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  paid: 'bg-blue-100 text-blue-800',
};

const statusLabels = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
  paid: 'Paid',
};

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <main className="py-16">
          <div className="container max-w-4xl animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="py-16">
        <div className="container max-w-4xl">

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-serif">
              My Profile
            </h1>
            <p className="text-muted-foreground">
              Manage your bookings and account details.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Profile Info */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">

                  <div>
                    <label className="text-sm text-muted-foreground">Name</label>
                    <p className="text-lg font-medium">
                      {user.user_metadata?.name || user.email}
                    </p>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground">Email</label>
                    <p className="text-lg font-medium">{user.email}</p>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground">Account Type</label>
                    <Badge variant="secondary" className="mt-1">
                      {user.user_metadata?.role === 'admin'
                        ? 'Administrator'
                        : 'Traveler'}
                    </Badge>
                  </div>

                  <Button variant="outline" className="w-full">
                    Edit Profile
                  </Button>

                </CardContent>
              </Card>
            </div>

            {/* Bookings */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>My Bookings</CardTitle>
                </CardHeader>

                <CardContent>
                  {mockBookings.length > 0 ? (
                    <div className="space-y-4">

                      {mockBookings.map((booking) => (
                        <div key={booking.id} className="border rounded-lg p-4">

                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold text-lg">
                                {booking.offerTitle}
                              </h3>

                              <div className="flex items-center text-sm text-muted-foreground mt-1">
                                <MapPin className="w-4 h-4 mr-1" />
                                {booking.location}
                              </div>
                            </div>

                            <Badge
                              className={
                                statusColors[
                                  booking.status as keyof typeof statusColors
                                ]
                              }
                            >
                              {
                                statusLabels[
                                  booking.status as keyof typeof statusLabels
                                ]
                              }
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">

                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                              <div>
                                <div className="font-medium">Departure</div>
                                <div className="text-muted-foreground">
                                  {booking.departureDate}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-2 text-muted-foreground" />
                              <div>
                                <div className="font-medium">Guests</div>
                                <div className="text-muted-foreground">
                                  {booking.numberOfPeople}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center">
                              <CreditCard className="w-4 h-4 mr-2 text-muted-foreground" />
                              <div>
                                <div className="font-medium">Total</div>
                                <div className="text-muted-foreground">
                                  {booking.totalPrice} USD
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                              <div>
                                <div className="font-medium">Booked On</div>
                                <div className="text-muted-foreground">
                                  {booking.createdAt}
                                </div>
                              </div>
                            </div>

                          </div>

                          <div className="flex gap-2 mt-4">
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>

                            {booking.status === 'pending' && (
                              <Button variant="outline" size="sm">
                                Cancel
                              </Button>
                            )}
                          </div>

                        </div>
                      ))}

                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">
                        You have no bookings yet.
                      </p>
                      <Button asChild>
                        <Link href="/">Explore Journeys</Link>
                      </Button>
                    </div>
                  )}
                </CardContent>

              </Card>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}