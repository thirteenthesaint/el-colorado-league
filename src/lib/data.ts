import seedData from '@/data/seed.json';

export interface League {
  name: string;
  location: string;
  season: string;
  tier: string;
  description: string;
  branding: {
    primary: string;
    secondary: string;
    background: string;
  };
}

export interface Team {
  id: string;
  name: string;
  slug: string;
  ground: string;
  founded: number;
  colors: {
    primary: string;
    secondary: string;
  };
  description: string;
}

export interface Player {
  id: string;
  teamId: string;
  name: string;
  slug: string;
  position: string;
  number: number;
  apps: number;
  goals: number;
  age: number;
}

export interface Fixture {
  id: string;
  round: number;
  home: string;
  away: string;
  date: string;
  time: string;
  homeScore: number | null;
  awayScore: number | null;
  status: 'scheduled' | 'completed' | 'live';
}

export interface Standing {
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  points: number;
}

export interface TopScorer {
  playerId: string;
  goals: number;
}

export function getLeague(): League {
  return seedData.league;
}

export function getTeams(): Team[] {
  return seedData.teams;
}

export function getTeamBySlug(slug: string): Team | undefined {
  return seedData.teams.find(team => team.slug === slug);
}

export function getTeamById(id: string): Team | undefined {
  return seedData.teams.find(team => team.id === id);
}

export function getPlayers(): Player[] {
  return seedData.players;
}

export function getPlayersByTeam(teamId: string): Player[] {
  return seedData.players.filter(player => player.teamId === teamId);
}

export function getPlayerBySlug(slug: string): Player | undefined {
  return seedData.players.find(player => player.slug === slug);
}

export function getPlayerById(id: string): Player | undefined {
  return seedData.players.find(player => player.id === id);
}

export function getFixtures(): Fixture[] {
  return seedData.fixtures as Fixture[];
}

export function getFixturesByRound(round: number): Fixture[] {
  return (seedData.fixtures as Fixture[]).filter(fixture => fixture.round === round);
}

export function getFixturesByTeam(teamId: string): Fixture[] {
  return (seedData.fixtures as Fixture[]).filter(fixture => fixture.home === teamId || fixture.away === teamId);
}

export function getStandings(): Standing[] {
  return seedData.standings.sort((a, b) => b.points - a.points);
}

export function getTopScorers(): (TopScorer & { player: Player; team: Team })[] {
  return seedData.topScorers.map(scorer => {
    const player = getPlayerById(scorer.playerId)!;
    const team = getTeamById(player.teamId)!;
    return { ...scorer, player, team };
  });
}

export function getUpcomingFixtures(): Fixture[] {
  return (seedData.fixtures as Fixture[]).filter(f => f.status === 'scheduled').slice(0, 4);
}

export function getRecentResults(): Fixture[] {
  return (seedData.fixtures as Fixture[]).filter(f => f.status === 'completed').slice(-4);
}
