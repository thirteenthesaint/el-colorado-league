'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { getTeams } from '@/lib/data';
import { MapPin, Calendar } from 'lucide-react';

export default function TeamsPage() {
  const teams = getTeams();

  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">Teams</h1>
        <p className="text-gray-400">All {teams.length} clubs competing in El Colorado League</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-6">
        {teams.map((team, index) => (
          <motion.div
            key={team.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link href={`/teams/${team.slug}`}>
              <div className="glass-card-hover p-6 h-full">
                <div className="flex items-start gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold shrink-0"
                    style={{ backgroundColor: team.colors.primary }}
                  >
                    {team.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-bold mb-1 truncate">{team.name}</h2>
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{team.ground}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>Founded {team.founded}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-400 line-clamp-2">
                  {team.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <div
                    className="w-6 h-6 rounded-full border-2 border-white/20"
                    style={{ backgroundColor: team.colors.primary }}
                    title="Primary Color"
                  />
                  <div
                    className="w-6 h-6 rounded-full border-2 border-white/20"
                    style={{ backgroundColor: team.colors.secondary }}
                    title="Secondary Color"
                  />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
