'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getPlayers, getTeamById } from '@/lib/data';
import { Users, Filter, Search } from 'lucide-react';

export default function PlayersPage() {
  const players = getPlayers();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPosition, setSelectedPosition] = useState<string>('all');

  const positions = ['all', 'GK', 'DF', 'MF', 'FW'];
  const positionLabels: Record<string, string> = {
    all: 'All Positions',
    GK: 'Goalkeepers',
    DF: 'Defenders',
    MF: 'Midfielders',
    FW: 'Forwards',
  };

  const filteredPlayers = players.filter(player => {
    if (selectedPosition !== 'all' && player.position !== selectedPosition) return false;
    if (searchQuery && !player.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  }).sort((a, b) => b.goals - a.goals);

  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">Players</h1>
        <p className="text-gray-400">All {players.length} players in El Colorado League</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 mb-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search players..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-navy-700 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-purple"
              />
            </div>
          </div>

          {/* Position Filter */}
          <div className="flex gap-2">
            {positions.map(pos => (
              <button
                key={pos}
                onClick={() => setSelectedPosition(pos)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedPosition === pos
                    ? 'bg-accent-purple text-white'
                    : 'bg-navy-600 text-gray-400 hover:text-white'
                }`}
              >
                {pos === 'all' ? 'All' : pos}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Players Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPlayers.map((player, index) => {
          const team = getTeamById(player.teamId);
          if (!team) return null;
          return (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <Link href={`/players/${player.slug}`}>
                <div className="glass-card-hover p-4 flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold"
                    style={{ backgroundColor: team.colors.primary }}
                  >
                    {player.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{player.name}</p>
                    <p className="text-sm text-gray-400">{team.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        player.position === 'GK' ? 'bg-yellow-500/20 text-yellow-400' :
                        player.position === 'DF' ? 'bg-blue-500/20 text-blue-400' :
                        player.position === 'MF' ? 'bg-green-500/20 text-green-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {player.position}
                      </span>
                      <span className="text-xs text-gray-500">Age {player.age}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-accent-purple">{player.goals}</p>
                    <p className="text-xs text-gray-400">Goals</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {filteredPlayers.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No players found matching your search</p>
        </div>
      )}
    </div>
  );
}
