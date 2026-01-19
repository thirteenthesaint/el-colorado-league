'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { getFixtures, getTeamById } from '@/lib/data';
import MatchCard from '@/components/MatchCard';
import { Calendar, Filter } from 'lucide-react';

export default function FixturesPage() {
  const fixtures = getFixtures();
  const [selectedRound, setSelectedRound] = useState<number | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const rounds = [...new Set(fixtures.map(f => f.round))].sort((a, b) => a - b);

  const filteredFixtures = fixtures.filter(fixture => {
    if (selectedRound !== 'all' && fixture.round !== selectedRound) return false;
    if (selectedStatus !== 'all' && fixture.status !== selectedStatus) return false;
    return true;
  });

  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">Fixtures</h1>
        <p className="text-gray-400">All matches in El Colorado League 2026 season</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 mb-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-accent-purple" />
          <span className="font-medium">Filters</span>
        </div>
        <div className="flex flex-wrap gap-4">
          {/* Round Filter */}
          <div>
            <label className="text-sm text-gray-400 block mb-2">Matchday</label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedRound('all')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedRound === 'all'
                    ? 'bg-accent-purple text-white'
                    : 'bg-navy-600 text-gray-400 hover:text-white'
                }`}
              >
                All
              </button>
              {rounds.map(round => (
                <button
                  key={round}
                  onClick={() => setSelectedRound(round)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedRound === round
                      ? 'bg-accent-purple text-white'
                      : 'bg-navy-600 text-gray-400 hover:text-white'
                  }`}
                >
                  MD {round}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="text-sm text-gray-400 block mb-2">Status</label>
            <div className="flex gap-2">
              {['all', 'scheduled', 'completed'].map(status => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${
                    selectedStatus === status
                      ? 'bg-accent-purple text-white'
                      : 'bg-navy-600 text-gray-400 hover:text-white'
                  }`}
                >
                  {status === 'all' ? 'All' : status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fixtures Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFixtures.map((fixture, index) => {
          const homeTeam = getTeamById(fixture.home);
          const awayTeam = getTeamById(fixture.away);
          if (!homeTeam || !awayTeam) return null;
          return (
            <motion.div
              key={fixture.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <MatchCard fixture={fixture} homeTeam={homeTeam} awayTeam={awayTeam} />
            </motion.div>
          );
        })}
      </div>

      {filteredFixtures.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No fixtures found matching your filters</p>
        </div>
      )}
    </div>
  );
}
