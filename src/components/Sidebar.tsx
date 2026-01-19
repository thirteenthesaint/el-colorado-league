'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, Calendar, Trophy, BarChart3, Settings, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/teams', label: 'Teams', icon: Shield },
  { href: '/fixtures', label: 'Fixtures', icon: Calendar },
  { href: '/standings', label: 'Standings', icon: Trophy },
  { href: '/players', label: 'Players', icon: Users },
  { href: '/admin', label: 'Admin', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 bg-navy-800/50 backdrop-blur-xl border-r border-white/10 z-50 flex flex-col">
      {/* Logo */}
      <div className="p-4 lg:p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <span className="hidden lg:block font-bold text-lg">El Colorado</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-accent-purple/20 text-accent-purple border border-accent-purple/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden lg:block font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="hidden lg:block ml-auto w-2 h-2 rounded-full bg-accent-purple"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="hidden lg:block text-xs text-gray-500 text-center">
          © 2026 El Colorado League
        </div>
      </div>
    </aside>
  );
}
