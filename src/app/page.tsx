'use client';

import { motion } from 'framer-motion';
import { getLeague, getFixtures, getStandings, getTeamById } from '@/lib/data';
import MatchCard from '@/components/MatchCard';
import StandingsTable from '@/components/StandingsTable';
import { Trophy, Calendar, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const league = getLeague();
  const fixtures = getFixtures();
  const standings = getStandings();
  
  const recentResults = fixtures.filter(f => f.status === 'completed').slice(-4);
  const upcomingMatches = fixtures.filter(f => f.status === 'scheduled').slice(0, 4);

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-600 to-navy-800 p-8 lg:p-12"
      >
        <div className="absolute inset-0 bg-purple-glow opacity-30" />
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1 bg-accent-purple/20 text-accent-purple text-sm font-medium rounded-full mb-4">
              Season {league.season}
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold mb-4">
              {league.name}
            </h1>
            <p className="text-xl text-gray-300 mb-2">{league.location}</p>
            <p className="text-gray-400 max-w-2xl">{league.description}</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <Link
              href="/fixtures"
              className="px-6 py-3 bg-accent-purple hover:bg-accent-purple/80 text-white font-semibold rounded-xl transition-colors flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              View Fixtures
            </Link>
            <Link
              href="/standings"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors flex items-center gap-2"
            >
              <Trophy className="w-5 h-5" />
              Standings
            </Link>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-accent-purple/20 rounded-full blur-3xl" />
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-accent-pink/10 rounded-full blur-3xl" />
      </motion.section>

      {/* Today's Fixtures / Recent Results */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-accent-purple" />
            <h2 className="text-2xl font-bold">Recent Results</h2>
          </div>
          <Link href="/fixtures" className="text-accent-purple hover:underline text-sm font-medium">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentResults.map((fixture, index) => {
            const homeTeam = getTeamById(fixture.home);
            const awayTeam = getTeamById(fixture.away);
            if (!homeTeam || !awayTeam) return null;
            return (
              <motion.div
                key={fixture.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <MatchCard fixture={fixture} homeTeam={homeTeam} awayTeam={awayTeam} />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Matches */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-accent-purple" />
            <h2 className="text-2xl font-bold">Upcoming Matches</h2>
          </div>
          <Link href="/fixtures" className="text-accent-purple hover:underline text-sm font-medium">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingMatches.map((fixture, index) => {
            const homeTeam = getTeamById(fixture.home);
            const awayTeam = getTeamById(fixture.away);
            if (!homeTeam || !awayTeam) return null;
            return (
              <motion.div
                key={fixture.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <MatchCard fixture={fixture} homeTeam={homeTeam} awayTeam={awayTeam} />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* League Table Preview */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-accent-purple" />
            <h2 className="text-2xl font-bold">League Table</h2>
          </div>
          <Link href="/standings" className="text-accent-purple hover:underline text-sm font-medium">
            Full Table
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4"
        >
          <StandingsTable standings={standings} compact />
        </motion.div>
      </section>
    </div>
  );
}
