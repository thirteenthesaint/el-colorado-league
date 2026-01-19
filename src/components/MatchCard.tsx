'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Fixture, Team } from '@/lib/data';
import { Calendar, MapPin } from 'lucide-react';

interface MatchCardProps {
  fixture: Fixture;
  homeTeam: Team;
  awayTeam: Team;
}

export default function MatchCard({ fixture, homeTeam, awayTeam }: MatchCardProps) {
  const isCompleted = fixture.status === 'completed';
  const isLive = fixture.status === 'live';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card-hover p-4"
    >
      {/* Date and Status */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>{new Date(fixture.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        {isLive && (
          <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs font-semibold rounded-full animate-pulse">
            LIVE
          </span>
        )}
        {isCompleted && (
          <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full">
            FT
          </span>
        )}
        {!isCompleted && !isLive && (
          <span className="text-sm text-accent-purple font-medium">{fixture.time}</span>
        )}
      </div>

      {/* Teams */}
      <div className="flex items-center justify-between gap-4">
        {/* Home Team */}
        <Link href={`/teams/${homeTeam.slug}`} className="flex-1 text-center group">
          <div
            className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform"
            style={{ backgroundColor: homeTeam.colors.primary }}
          >
            {homeTeam.name.substring(0, 2).toUpperCase()}
          </div>
          <p className="text-sm font-medium truncate group-hover:text-accent-purple transition-colors">
            {homeTeam.name}
          </p>
        </Link>

        {/* Score */}
        <div className="flex items-center gap-2">
          {isCompleted || isLive ? (
            <>
              <span className="text-2xl font-bold">{fixture.homeScore}</span>
              <span className="text-gray-500">-</span>
              <span className="text-2xl font-bold">{fixture.awayScore}</span>
            </>
          ) : (
            <span className="text-lg text-gray-500">vs</span>
          )}
        </div>

        {/* Away Team */}
        <Link href={`/teams/${awayTeam.slug}`} className="flex-1 text-center group">
          <div
            className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform"
            style={{ backgroundColor: awayTeam.colors.primary }}
          >
            {awayTeam.name.substring(0, 2).toUpperCase()}
          </div>
          <p className="text-sm font-medium truncate group-hover:text-accent-purple transition-colors">
            {awayTeam.name}
          </p>
        </Link>
      </div>

      {/* Venue */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-gray-400">
        <MapPin className="w-3 h-3" />
        <span>{homeTeam.ground}</span>
      </div>
    </motion.div>
  );
}
