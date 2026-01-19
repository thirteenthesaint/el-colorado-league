'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { getTeams, getPlayers, getFixtures, getStandings } from '@/lib/data';
import { Settings, Shield, Users, Calendar, Trophy, Lock, Edit, Save } from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('teams');

  const teams = getTeams();
  const players = getPlayers();
  const fixtures = getFixtures();
  const standings = getStandings();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check (in production, use proper authentication)
    if (password === 'elcolorado2026') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="p-6 lg:p-8 flex items-center justify-center min-h-[70vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 w-full max-w-md"
        >
          <div className="text-center mb-6">
            <Lock className="w-12 h-12 text-accent-purple mx-auto mb-4" />
            <h1 className="text-2xl font-bold">Admin Access</h1>
            <p className="text-gray-400 mt-2">Enter password to access the admin panel</p>
          </div>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 bg-navy-700 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-purple mb-4"
            />
            <button
              type="submit"
              className="w-full py-3 bg-accent-purple hover:bg-accent-purple/80 text-white font-semibold rounded-lg transition-colors"
            >
              Login
            </button>
          </form>
          <p className="text-xs text-gray-500 text-center mt-4">
            Hint: elcolorado2026
          </p>
        </motion.div>
      </div>
    );
  }

  const tabs = [
    { id: 'teams', label: 'Teams', icon: Shield, count: teams.length },
    { id: 'players', label: 'Players', icon: Users, count: players.length },
    { id: 'fixtures', label: 'Fixtures', icon: Calendar, count: fixtures.length },
    { id: 'standings', label: 'Standings', icon: Trophy, count: standings.length },
  ];

  return (
    <div className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <Settings className="w-8 h-8 text-accent-purple" />
          <h1 className="text-3xl lg:text-4xl font-bold">Admin Panel</h1>
        </div>
        <p className="text-gray-400">Manage teams, players, fixtures, and standings</p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-2 mb-6"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-accent-purple text-white'
                  : 'bg-navy-600 text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              <span className="px-2 py-0.5 bg-white/10 rounded-full text-xs">{tab.count}</span>
            </button>
          );
        })}
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        {activeTab === 'teams' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Teams Management</h2>
              <button className="px-4 py-2 bg-accent-purple/20 text-accent-purple rounded-lg hover:bg-accent-purple/30 transition-colors flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Edit seed.json
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-400 border-b border-white/10">
                    <th className="py-3 px-2">ID</th>
                    <th className="py-3 px-2">Name</th>
                    <th className="py-3 px-2">Ground</th>
                    <th className="py-3 px-2">Founded</th>
                    <th className="py-3 px-2">Players</th>
                  </tr>
                </thead>
                <tbody>
                  {teams.map((team) => (
                    <tr key={team.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-3 px-2 text-gray-400">{team.id}</td>
                      <td className="py-3 px-2 font-medium">{team.name}</td>
                      <td className="py-3 px-2 text-gray-400">{team.ground}</td>
                      <td className="py-3 px-2 text-gray-400">{team.founded}</td>
                      <td className="py-3 px-2 text-accent-purple">
                        {players.filter(p => p.teamId === team.id).length}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'players' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Players Management</h2>
              <span className="text-sm text-gray-400">{players.length} total players</span>
            </div>
            <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-navy-700">
                  <tr className="text-left text-sm text-gray-400 border-b border-white/10">
                    <th className="py-3 px-2">ID</th>
                    <th className="py-3 px-2">Name</th>
                    <th className="py-3 px-2">Team</th>
                    <th className="py-3 px-2">Pos</th>
                    <th className="py-3 px-2">#</th>
                    <th className="py-3 px-2">Apps</th>
                    <th className="py-3 px-2">Goals</th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((player) => {
                    const team = teams.find(t => t.id === player.teamId);
                    return (
                      <tr key={player.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="py-2 px-2 text-gray-400 text-sm">{player.id}</td>
                        <td className="py-2 px-2 font-medium">{player.name}</td>
                        <td className="py-2 px-2 text-gray-400 text-sm">{team?.name}</td>
                        <td className="py-2 px-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            player.position === 'GK' ? 'bg-yellow-500/20 text-yellow-400' :
                            player.position === 'DF' ? 'bg-blue-500/20 text-blue-400' :
                            player.position === 'MF' ? 'bg-green-500/20 text-green-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {player.position}
                          </span>
                        </td>
                        <td className="py-2 px-2 text-gray-400">{player.number}</td>
                        <td className="py-2 px-2 text-gray-400">{player.apps}</td>
                        <td className="py-2 px-2 text-accent-purple font-medium">{player.goals}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'fixtures' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Fixtures Management</h2>
              <span className="text-sm text-gray-400">{fixtures.length} matches</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-400 border-b border-white/10">
                    <th className="py-3 px-2">Round</th>
                    <th className="py-3 px-2">Home</th>
                    <th className="py-3 px-2">Score</th>
                    <th className="py-3 px-2">Away</th>
                    <th className="py-3 px-2">Date</th>
                    <th className="py-3 px-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {fixtures.map((fixture) => {
                    const homeTeam = teams.find(t => t.id === fixture.home);
                    const awayTeam = teams.find(t => t.id === fixture.away);
                    return (
                      <tr key={fixture.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="py-3 px-2 text-gray-400">MD {fixture.round}</td>
                        <td className="py-3 px-2 font-medium">{homeTeam?.name}</td>
                        <td className="py-3 px-2 text-center">
                          {fixture.status === 'completed' ? (
                            <span className="font-bold">{fixture.homeScore} - {fixture.awayScore}</span>
                          ) : (
                            <span className="text-gray-500">vs</span>
                          )}
                        </td>
                        <td className="py-3 px-2 font-medium">{awayTeam?.name}</td>
                        <td className="py-3 px-2 text-gray-400">{fixture.date}</td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            fixture.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                            fixture.status === 'live' ? 'bg-red-500/20 text-red-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {fixture.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'standings' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Standings Management</h2>
              <span className="text-sm text-gray-400">Auto-calculated from results</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-400 border-b border-white/10">
                    <th className="py-3 px-2">#</th>
                    <th className="py-3 px-2">Team</th>
                    <th className="py-3 px-2">P</th>
                    <th className="py-3 px-2">W</th>
                    <th className="py-3 px-2">D</th>
                    <th className="py-3 px-2">L</th>
                    <th className="py-3 px-2">GF</th>
                    <th className="py-3 px-2">GA</th>
                    <th className="py-3 px-2">GD</th>
                    <th className="py-3 px-2">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {standings.map((standing, index) => {
                    const team = teams.find(t => t.id === standing.teamId);
                    return (
                      <tr key={standing.teamId} className="border-b border-white/5 hover:bg-white/5">
                        <td className="py-3 px-2 font-bold">{index + 1}</td>
                        <td className="py-3 px-2 font-medium">{team?.name}</td>
                        <td className="py-3 px-2 text-gray-400">{standing.played}</td>
                        <td className="py-3 px-2 text-green-400">{standing.won}</td>
                        <td className="py-3 px-2 text-gray-400">{standing.drawn}</td>
                        <td className="py-3 px-2 text-red-400">{standing.lost}</td>
                        <td className="py-3 px-2 text-gray-400">{standing.gf}</td>
                        <td className="py-3 px-2 text-gray-400">{standing.ga}</td>
                        <td className={`py-3 px-2 ${standing.gd > 0 ? 'text-green-400' : standing.gd < 0 ? 'text-red-400' : ''}`}>
                          {standing.gd > 0 ? '+' : ''}{standing.gd}
                        </td>
                        <td className="py-3 px-2 font-bold text-accent-purple">{standing.points}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </motion.div>

      {/* Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 p-4 bg-accent-purple/10 border border-accent-purple/20 rounded-lg"
      >
        <p className="text-sm text-gray-300">
          <strong>Note:</strong> To update data, edit the <code className="px-2 py-0.5 bg-navy-700 rounded">src/data/seed.json</code> file directly. 
          The website will automatically reflect changes when the file is saved.
        </p>
      </motion.div>
    </div>
  );
}
