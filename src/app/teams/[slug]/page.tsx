'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getTeamBySlug, getPlayersByTeam, getFixturesByTeam, getTeamById, getStandings } from '@/lib/data';
import { MapPin, Calendar, Users, Trophy, ArrowLeft } from 'lucide-react';
import MatchCard from '@/components/MatchCard';

export default function TeamPage() {
  const params = useParams();
  const team = getTeamBySlug(params.slug as string);

  if (!team) {
    return (
      <div className="p-6 lg:p-8 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Team Not Found</h1>
          <Link href="/teams" className="text-accent-purple hover:underline">Back to Teams</Link>
        </div>
      </div>
    );
  }

  const players = getPlayersByTeam(team.id);
  const fixtures = getFixturesByTeam(team.id);
  const standings = getStandings();
  const teamStanding = standings.find(s => s.teamId === team.id);
  const position = standings.findIndex(s => s.teamId === team.id) + 1;

  const groupedPlayers = {
    GK: players.filter(p => p.position === 'GK'),
    DF: players.filter(p => p.position === 'DF'),
    MF: players.filter(p => p.position === 'MF'),
    FW: players.filter(p => p.position === 'FW'),
  };

  const positionLabels: Record<string, string> = {
    GK: 'Goalkeepers',
    DF: 'Defenders',
    MF: 'Midfielders',
    FW: 'Forwards',
  };

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Back Button */}
      <Link href="/teams" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Teams
      </Link>

      {/* Team Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-8"
        style={{ background: `linear-gradient(135deg, ${team.colors.primary}40 0%, ${team.colors.primary}10 100%)` }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div
            className="w-24 h-24 rounded-2xl flex items-center justify-center text-white text-3xl font-bold"
            style={{ backgroundColor: team.colors.primary }}
          >
            {team.name.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{team.name}</h1>
            <div className="flex flex-wrap gap-4 text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{team.ground}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Founded {team.founded}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>{players.length} Players</span>
              </div>
            </div>
            <p className="mt-4 text-gray-400 max-w-2xl">{team.description}</p>
          </div>
          {teamStanding && (
            <div className="glass-card p-4 text-center">
              <div className="text-3xl font-bold text-accent-purple">#{position}</div>
              <div className="text-sm text-gray-400">League Position</div>
              <div className="mt-2 text-lg font-semibold">{teamStanding.points} pts</div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Team Stats */}
      {teamStanding && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4"
        >
          {[
            { label: 'Played', value: teamStanding.played },
            { label: 'Won', value: teamStanding.won, color: 'text-green-400' },
            { label: 'Drawn', value: teamStanding.drawn },
            { label: 'Lost', value: teamStanding.lost, color: 'text-red-400' },
            { label: 'Goals For', value: teamStanding.gf },
            { label: 'Goals Against', value: teamStanding.ga },
            { label: 'Goal Diff', value: teamStanding.gd > 0 ? `+${teamStanding.gd}` : teamStanding.gd, color: teamStanding.gd > 0 ? 'text-green-400' : teamStanding.gd < 0 ? 'text-red-400' : '' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-4 text-center">
              <div className={`text-2xl font-bold ${stat.color || ''}`}>{stat.value}</div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Squad */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-6 h-6 text-accent-purple" />
          <h2 className="text-2xl font-bold">Squad</h2>
        </div>
        <div className="space-y-6">
          {Object.entries(groupedPlayers).map(([position, posPlayers]) => (
            posPlayers.length > 0 && (
              <div key={position}>
                <h3 className="text-lg font-semibold text-gray-400 mb-3">{positionLabels[position]}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {posPlayers.map((player) => (
                    <Link key={player.id} href={`/players/${player.slug}`}>
                      <div className="glass-card-hover p-4 flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                          style={{ backgroundColor: team.colors.primary }}
                        >
                          {player.number}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{player.name}</p>
                          <p className="text-sm text-gray-400">{player.position} • Age {player.age}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm"><span className="text-gray-400">Apps:</span> {player.apps}</p>
                          <p className="text-sm"><span className="text-gray-400">Goals:</span> {player.goals}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </motion.section>

      {/* Recent Fixtures */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-6 h-6 text-accent-purple" />
          <h2 className="text-2xl font-bold">Fixtures</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fixtures.slice(0, 4).map((fixture) => {
            const homeTeam = getTeamById(fixture.home);
            const awayTeam = getTeamById(fixture.away);
            if (!homeTeam || !awayTeam) return null;
            return (
              <MatchCard key={fixture.id} fixture={fixture} homeTeam={homeTeam} awayTeam={awayTeam} />
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
