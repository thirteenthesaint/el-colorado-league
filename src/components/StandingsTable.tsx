'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Standing, getTeamById } from '@/lib/data';

interface StandingsTableProps {
  standings: Standing[];
  compact?: boolean;
}

export default function StandingsTable({ standings, compact = false }: StandingsTableProps) {
  const displayStandings = compact ? standings.slice(0, 5) : standings;

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-xs text-gray-400 border-b border-white/10">
            <th className="text-left py-3 px-2">#</th>
            <th className="text-left py-3 px-2">Team</th>
            <th className="text-center py-3 px-2">P</th>
            {!compact && (
              <>
                <th className="text-center py-3 px-2">W</th>
                <th className="text-center py-3 px-2">D</th>
                <th className="text-center py-3 px-2">L</th>
                <th className="text-center py-3 px-2">GF</th>
                <th className="text-center py-3 px-2">GA</th>
              </>
            )}
            <th className="text-center py-3 px-2">GD</th>
            <th className="text-center py-3 px-2">Pts</th>
          </tr>
        </thead>
        <tbody>
          {displayStandings.map((standing, index) => {
            const team = getTeamById(standing.teamId);
            if (!team) return null;

            return (
              <motion.tr
                key={standing.teamId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="py-3 px-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    index === 0 ? 'bg-accent-purple text-white' :
                    index < 3 ? 'bg-green-500/20 text-green-400' :
                    index >= standings.length - 2 ? 'bg-red-500/20 text-red-400' :
                    'bg-navy-600 text-gray-400'
                  }`}>
                    {index + 1}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <Link href={`/teams/${team.slug}`} className="flex items-center gap-3 group">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: team.colors.primary }}
                    >
                      {team.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="font-medium group-hover:text-accent-purple transition-colors">
                      {team.name}
                    </span>
                  </Link>
                </td>
                <td className="text-center py-3 px-2 text-gray-400">{standing.played}</td>
                {!compact && (
                  <>
                    <td className="text-center py-3 px-2 text-green-400">{standing.won}</td>
                    <td className="text-center py-3 px-2 text-gray-400">{standing.drawn}</td>
                    <td className="text-center py-3 px-2 text-red-400">{standing.lost}</td>
                    <td className="text-center py-3 px-2 text-gray-400">{standing.gf}</td>
                    <td className="text-center py-3 px-2 text-gray-400">{standing.ga}</td>
                  </>
                )}
                <td className={`text-center py-3 px-2 font-medium ${
                  standing.gd > 0 ? 'text-green-400' : standing.gd < 0 ? 'text-red-400' : 'text-gray-400'
                }`}>
                  {standing.gd > 0 ? '+' : ''}{standing.gd}
                </td>
                <td className="text-center py-3 px-2 font-bold text-accent-purple">{standing.points}</td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
