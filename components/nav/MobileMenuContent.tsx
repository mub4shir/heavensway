'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Facebook, Instagram, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { mobileNavGroups } from '@/lib/nav';
import { useAuth } from '@/lib/auth-context';

interface MobileMenuContentProps {
  onClose: () => void;
}

export function MobileMenuContent({ onClose }: MobileMenuContentProps) {
  const { user } = useAuth();

  const staggerVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    }),
  };

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-950">

      {/* Header */}
      <div className="flex items-center p-6 border-b border-neutral-200 dark:border-neutral-800">
        <span className="text-xl font-bold font-serif bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">
          Heavensway
        </span>
      </div>

      {/* Scrollable Content */}
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">

          {mobileNavGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial="hidden"
              animate="visible"
              custom={groupIndex * 0.1}
              variants={staggerVariants}
              className="space-y-3"
            >
              <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider font-serif">
                {group.title}
              </h3>

              <div className="space-y-1">
                {group.items.map((item, itemIndex) => {
                  const Icon = item.icon;

                  if (item.href === '/login' && user) {
                    return null;
                  }

                  return (
                    <motion.div
                      key={item.label}
                      initial="hidden"
                      animate="visible"
                      custom={groupIndex * 0.1 + itemIndex * 0.05}
                      variants={staggerVariants}
                    >
                      <Button
                        asChild
                        variant={item.variant === 'outline' ? 'outline' : 'ghost'}
                        className="w-full justify-start h-12 px-3 text-left hover:bg-amber-50 dark:hover:bg-neutral-800 active:scale-[0.99] transition-all duration-150"
                      >
                        <Link href={item.href} onClick={handleLinkClick}>
                          <Icon className="w-5 h-5 mr-3 text-amber-500" />
                          <span className="font-inter text-neutral-900 dark:text-neutral-100">
                            {item.label}
                          </span>
                        </Link>
                      </Button>
                    </motion.div>
                  );
                })}
              </div>

              {groupIndex < mobileNavGroups.length - 1 && (
                <Separator className="my-4" />
              )}
            </motion.div>
          ))}

          {/* Social Links */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={mobileNavGroups.length * 0.1}
            variants={staggerVariants}
            className="space-y-3"
          >
            <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider font-serif">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              {/* <Button
                variant="ghost"
                size="sm"
                className="rounded-full w-12 h-12 p-0 hover:bg-blue-50 dark:hover:bg-neutral-800"
                asChild
              >
                <Link href="https://www.facebook.com/" target="_blank">
                  <Facebook className="w-5 h-5" />
                </Link>
              </Button> */}

              <Button
                variant="ghost"
                size="sm"
                className="rounded-full w-12 h-12 p-0 hover:bg-pink-50 dark:hover:bg-neutral-800"
                asChild
              >
                <Link href="https://www.instagram.com/heavens.way__?igsh=ZmUyM20wazcxdHJu&utm_source=qr" target="_blank">
                  <Instagram className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </ScrollArea>

      {/* Profile Section */}
      <div className="border-t border-neutral-200 dark:border-neutral-800 p-6">
        <motion.div
          initial="hidden"
          animate="visible"
          custom={mobileNavGroups.length * 0.1 + 0.2}
          variants={staggerVariants}
        >
          {user ? (
            <Button
              asChild
              variant="ghost"
              className="w-full justify-start h-14 px-3 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <Link href="/profile" onClick={handleLinkClick}>
                <Avatar className="w-8 h-8 mr-3">
                  <AvatarFallback className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white">
                    {user.user_metadata?.name?.charAt(0).toUpperCase() ||
                      user.email?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col items-start">
                  <span className="font-inter font-medium">
                    {user.user_metadata?.name || user.email}
                  </span>
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">
                    View Profile
                  </span>
                </div>
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              variant="outline"
              className="w-full h-14 justify-start px-3 hover:bg-amber-50 dark:hover:bg-neutral-800"
            >
              <Link href="/login" onClick={handleLinkClick}>
                <User className="w-5 h-5 mr-3 text-amber-500" />
                <span className="font-inter">Sign In</span>
              </Link>
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
}