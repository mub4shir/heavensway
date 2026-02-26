'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MobileNav } from '@/components/nav/MobileNav';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  PhoneIcon,
  UserIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Destinations', href: '/destinations' },
  { name: 'Experiences', href: '/experiences' },
  { name: 'Journal', href: '/journal' },
  { name: 'Plan Your Ascent', href: '/plan' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, loading, signOut } = useAuth();
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (isHomePage) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    } else {
      setIsScrolled(true);
    }
  }, [isHomePage]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-lg border-b border-neutral-200/60'
          : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link href="/">
            <h1 className={`text-2xl font-serif font-bold transition-colors ${
              isScrolled
                ? 'bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent'
                : 'text-white'
            }`}>
              Heavensway
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    isScrolled
                      ? 'text-neutral-700 hover:text-amber-600'
                      : 'text-white hover:text-amber-300'
                  }`}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">

            {/* Phone */}
            <a
              href="tel:+919876543210"
              className={`hidden lg:flex p-2 rounded-lg transition ${
                isScrolled
                  ? 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <PhoneIcon className="w-4 h-4" />
            </a>

            {/* Auth */}
            {!loading && (
              user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white">
                          {user.user_metadata?.name?.charAt(0).toUpperCase() ||
                            user.email?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-52">
                    <DropdownMenuItem asChild>
                      <Link href="/profile">
                        <UserIcon className="w-4 h-4 mr-2" />
                        Profile
                      </Link>
                    </DropdownMenuItem>

                    {user.user_metadata?.role === 'admin' && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin">
                          <Cog6ToothIcon className="w-4 h-4 mr-2" />
                          Admin
                        </Link>
                      </DropdownMenuItem>
                    )}

                    <DropdownMenuItem
                      onClick={() => signOut()}
                      className="text-red-600"
                    >
                      <ArrowRightOnRectangleIcon className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-amber-300 text-amber-600 hover:bg-amber-50"
                >
                  <Link href="/login">
                    <UserIcon className="w-4 h-4 mr-2" />
                    Sign In
                  </Link>
                </Button>
              )
            )}

            {/* Mobile */}
            <MobileNav isScrolled={isScrolled} />
          </div>

        </div>
      </div>
    </motion.header>
  );
}