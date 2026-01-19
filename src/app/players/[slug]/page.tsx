'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getPlayerBySlug, getTeamById } from '@/lib/data';
import { ArrowLeft, User, Shield, Calendar, Target, Clock } from 'lucide-react';

export default function PlayerPage() {
  const params = useParams();
  const player = getPlayerBySlug(params.slug as string);

  if (!player) {
    return (
      <div className="p-6 lg:p-8 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Player Not Found</h1>
          <Link href="/players" className="text-accent-purple hover:underline">Back to Players</Link>
        </div>
      </div>
    );
  }

  const team = getTeamById(player.teamId);

  const positionLabels: Record<string, string> = {
    GK: 'Goalkeeper',
    DF: 'Defender',
    MF: 'Midfielder',
    FW: 'Forward',
  };

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Back Button */}
      <Link href="/players" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Players
      </Link>

      {/* Player Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8"
      >
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Player Avatar */}
          <div
            className="w-32 h-32 rounded-full flex items-center justify-center text-white text-5xl font-bold"
            style={{ backgroundColor: team?.colors.primary || '#8b5cf6' }}
          >
            {player.number}
          </div>

          {/* Player Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{player.name}</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-300">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                player.position === 'GK' ? 'bg-yellow-500/20 text-yellow-400' :
                player.position === 'DF' ? 'bg-blue-500/20 text-blue-400' :
                player.position === 'MF' ? 'bg-green-500/20 text-green-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {positionLabels[player.position]}
              </span>
              {team && (
                <Link href={`/teams/${team.slug}`} className="flex items-center gap-2 hover:text-accent-purple transition-colors">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: team.colors.primary }}
                  >
                    {team.name.substring(0, 2).toUpperCase()}
                  </div>
                  <span>{team.name}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-purple">{player.goals}</div>
              <div className="text-sm text-gray-400">Goals</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{player.apps}</div>
              <div className="text-sm text-gray-400">Apps</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="glass-card p-6 text-center">
          <User className="w-8 h-8 text-accent-purple mx-auto mb-2" />
          <div className="text-2xl font-bold">{player.age}</div>
          <div className="text-sm text-gray-400">Age</div>
        </div>
        <div className="glass-card p-6 text-center">
          <Shield className="w-8 h-8 text-accent-purple mx-auto mb-2" />
          <div className="text-2xl font-bold">#{player.number}</div>
          <div className="text-sm text-gray-400">Shirt Number</div>
        </div>
        <div className="glass-card p-6 text-center">
          <Clock className="w-8 h-8 text-accent-purple mx-auto mb-2" />
          <div className="text-2xl font-bold">{player.apps}</div>
          <div className="text-sm text-gray-400">Appearances</div>
        </div>
        <div className="glass-card p-6 text-center">
          <Target className="w-8 h-8 text-accent-purple mx-auto mb-2" />
          <div className="text-2xl font-bold">{player.goals}</div>
          <div className="text-sm text-gray-400">Goals Scored</div>
        </div>
      </motion.div>

      {/* Goals per Game */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-bold mb-4">Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-sm text-gray-400 mb-1">Goals per Game</div>
            <div className="text-2xl font-bold text-accent-purple">
              {player.apps > 0 ? (player.goals / player.apps).toFixed(2) : '0.00'}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">Minutes per Goal</div>
            <div className="text-2xl font-bold">
              {player.goals > 0 ? Math.round((player.apps * 90) / player.goals) : '-'}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">Total Minutes</div>
            <div className="text-2xl font-bold">
              {player.apps * 90}'
            </div>
          </div>
        </div>
      </motion.div>

      {/* Team Link */}
      {team && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Link href={`/teams/${team.slug}`}>
            <div className="glass-card-hover p-6 flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-xl font-bold"
                style={{ backgroundColor: team.colors.primary }}
              >
                {team.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold">{team.name}</h3>
                <p className="text-sm text-gray-400">{team.ground}</p>
              </div>
              <div className="text-accent-purple">View Team →</div>
            </div>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
