'use client';

import Link from 'next/link';
import { getTopScorers, getUpcomingFixtures, getTeamById, getTeams } from '@/lib/data';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Shield } from 'lucide-react';

export default function RightSidebar() {
  const topScorers = getTopScorers().slice(0, 5);
  const upcomingFixtures = getUpcomingFixtures();
  const teams = getTeams().slice(0, 4);

  return (
    <aside className="hidden xl:block fixed right-0 top-0 h-screen w-80 bg-navy-800/30 backdrop-blur-xl border-l border-white/10 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Top Scorers */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-accent-purple" />
            <h3 className="font-semibold">Top Scorers</h3>
          </div>
          <div className="space-y-3">
            {topScorers.map((scorer, index) => (
              <Link
                key={scorer.playerId}
                href={`/players/${scorer.player.slug}`}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  index === 0 ? 'bg-yellow-500 text-black' :
                  index === 1 ? 'bg-gray-400 text-black' :
                  index === 2 ? 'bg-amber-700 text-white' :
                  'bg-navy-600 text-white'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{scorer.player.name}</p>
                  <p className="text-xs text-gray-400">{scorer.team.name}</p>
                </div>
                <div className="text-accent-purple font-bold">{scorer.goals}</div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Next Matches */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-accent-purple" />
            <h3 className="font-semibold">Next Matches</h3>
          </div>
          <div className="space-y-3">
            {upcomingFixtures.map((fixture) => {
              const homeTeam = getTeamById(fixture.home);
              const awayTeam = getTeamById(fixture.away);
              return (
                <div key={fixture.id} className="p-3 rounded-lg bg-navy-700/50">
                  <div className="text-xs text-gray-400 mb-2">
                    {new Date(fixture.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} • {fixture.time}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium truncate flex-1">{homeTeam?.name}</span>
                    <span className="text-xs text-gray-500 mx-2">vs</span>
                    <span className="text-sm font-medium truncate flex-1 text-right">{awayTeam?.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Featured Teams */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-accent-purple" />
            <h3 className="font-semibold">Featured Teams</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {teams.map((team) => (
              <Link
                key={team.id}
                href={`/teams/${team.slug}`}
                className="p-3 rounded-lg bg-navy-700/50 hover:bg-navy-600/50 transition-colors text-center"
              >
                <div
                  className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: team.colors.primary }}
                >
                  {team.name.substring(0, 2).toUpperCase()}
                </div>
                <p className="text-xs font-medium truncate">{team.name}</p>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
