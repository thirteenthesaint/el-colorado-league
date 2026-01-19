'use client';

import { motion } from 'framer-motion';
import { getStandings } from '@/lib/data';
import StandingsTable from '@/components/StandingsTable';
import { Trophy } from 'lucide-react';

export default function StandingsPage() {
  const standings = getStandings();

  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">League Standings</h1>
        <p className="text-gray-400">El Colorado League 2026 Season Table</p>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-4 mb-6 text-sm"
      >
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-accent-purple" />
          <span className="text-gray-400">Champions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500/50" />
          <span className="text-gray-400">Promotion Zone</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-red-500/50" />
          <span className="text-gray-400">Relegation Zone</span>
        </div>
      </motion.div>

      {/* Standings Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Trophy className="w-6 h-6 text-accent-purple" />
          <h2 className="text-xl font-bold">Full Table</h2>
        </div>
        <StandingsTable standings={standings} />
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6"
      >
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent-purple">
            {standings.reduce((sum, s) => sum + s.gf, 0)}
          </div>
          <div className="text-sm text-gray-400">Total Goals</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-green-400">
            {standings.reduce((sum, s) => sum + s.won, 0)}
          </div>
          <div className="text-sm text-gray-400">Total Wins</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {standings.reduce((sum, s) => sum + s.drawn, 0)}
          </div>
          <div className="text-sm text-gray-400">Total Draws</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold">
            {standings.reduce((sum, s) => sum + s.played, 0) / 2}
          </div>
          <div className="text-sm text-gray-400">Matches Played</div>
        </div>
      </motion.div>
    </div>
  );
}
