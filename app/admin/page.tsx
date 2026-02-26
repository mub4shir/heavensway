'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  MapPin,
  CreditCard,
  Calendar,
  Plus,
  Settings,
  Eye,
  Mountain
} from 'lucide-react';

/* ============================= */
/* Mock Data (Replace Later)     */
/* ============================= */

const stats = {
  totalBookings: 312,
  totalRevenue: '128,420.00',
  pendingBookings: 18,
  activeExperiences: 42,
};

const recentBookings = [
  {
    id: '1',
    customerName: 'Arjun Mehra',
    experience: 'Gulmarg Winter Escape',
    totalPrice: '1,240.00',
    status: 'pending',
    createdAt: '2026-02-20',
  },
  {
    id: '2',
    customerName: 'Sara Khan',
    experience: 'Dal Lake Luxury Retreat',
    totalPrice: '890.00',
    status: 'confirmed',
    createdAt: '2026-02-19',
  },
  {
    id: '3',
    customerName: 'David Collins',
    experience: 'Sonamarg Alpine Trek',
    totalPrice: '1,560.00',
    status: 'paid',
    createdAt: '2026-02-18',
  },
];

const statusStyles = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  paid: 'bg-blue-100 text-blue-800',
};

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.user_metadata?.role !== 'admin')) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading || !user || user.user_metadata?.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-neutral-50">

      {/* Header */}
      <header className="bg-white border-b">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-3">
            <Mountain className="w-6 h-6 text-orange-600" />
            <h1 className="text-xl font-bold">Heavensway Admin</h1>
            <Badge variant="secondary">Kashmir Operations</Badge>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/">Back to Site</Link>
          </Button>
        </div>
      </header>

      <main className="container py-10 space-y-10">

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            label="Total Bookings"
            value={stats.totalBookings}
            icon={<Calendar className="w-6 h-6" />}
          />
          <StatCard
            label="Revenue"
            value={`$${stats.totalRevenue}`}
            icon={<CreditCard className="w-6 h-6" />}
          />
          <StatCard
            label="Pending"
            value={stats.pendingBookings}
            icon={<Users className="w-6 h-6" />}
          />
          <StatCard
            label="Active Experiences"
            value={stats.activeExperiences}
            icon={<MapPin className="w-6 h-6" />}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Operations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ActionButton href="/admin/experiences/new" icon={<Plus className="w-4 h-4 mr-2" />} label="New Experience" />
              <ActionButton href="/admin/experiences" icon={<Eye className="w-4 h-4 mr-2" />} label="All Experiences" />
              <ActionButton href="/admin/bookings" icon={<Calendar className="w-4 h-4 mr-2" />} label="Bookings" />
              <ActionButton href="/admin/users" icon={<Users className="w-4 h-4 mr-2" />} label="Travelers" />
              <ActionButton href="/admin/settings" icon={<Settings className="w-4 h-4 mr-2" />} label="Settings" />
            </CardContent>
          </Card>

          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex justify-between items-center">
                <CardTitle>Recent Bookings</CardTitle>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/admin/bookings">View All</Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex justify-between items-center p-4 border rounded-xl bg-white"
                  >
                    <div>
                      <p className="font-semibold">{booking.customerName}</p>
                      <p className="text-sm text-muted-foreground">{booking.experience}</p>
                      <p className="text-xs text-muted-foreground">{booking.createdAt}</p>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="font-semibold">${booking.totalPrice}</p>
                      <Badge className={statusStyles[booking.status as keyof typeof statusStyles]}>
                        {booking.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}

/* ============================= */
/* Components                    */
/* ============================= */

function StatCard({ label, value, icon }: any) {
  return (
    <Card>
      <CardContent className="p-6 flex justify-between items-center">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        {icon}
      </CardContent>
    </Card>
  );
}

function ActionButton({ href, icon, label }: any) {
  return (
    <Button variant="outline" className="w-full justify-start" asChild>
      <Link href={href}>
        {icon}
        {label}
      </Link>
    </Button>
  );
}