"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

// Data Types
export interface Game {
  id: string
  name: string
  category: string
  description: string
  playerCount: number
  status: "active" | "inactive"
  createdAt: string
}

export interface Match {
  id: string
  gameId: string
  homeTeam: string
  awayTeam: string
  date: string
  time: string
  venue: string
  status: "upcoming" | "live" | "completed"
  homeScore: number
  awayScore: number
  viewers?: number
  round?: string
  tournament?: string
  stats?: MatchStats
  liveEvents?: LiveEvent[]
}

export interface MatchStats {
  // Football stats
  goals?: { home: number; away: number }
  shots?: { home: number; away: number }
  possession?: { home: number; away: number }
  corners?: { home: number; away: number }
  fouls?: { home: number; away: number }
  yellowCards?: { home: number; away: number }
  redCards?: { home: number; away: number }

  // Cricket stats
  runs?: { home: number; away: number }
  wickets?: { home: number; away: number }
  overs?: { home: string; away: string }
  runRate?: { home: number; away: number }

  // General stats
  duration?: string
  attendance?: number
}

export interface LiveEvent {
  id: string
  minute: number
  type: "goal" | "card" | "substitution" | "wicket" | "boundary" | "milestone"
  team: "home" | "away"
  player?: string
  description: string
  timestamp: string
}

export interface NewsArticle {
  id: string
  title: string
  content: string
  category: "announcement" | "player-news" | "tournament-update"
  author: string
  publishedAt: string
  featured: boolean
}

export interface Player {
  id: string
  name: string
  gameId: string
  rank: number
  points: number
  wins: number
  losses: number
  avatar?: string
  country: string
  status: "active" | "inactive"
}

export interface TicketPackage {
  id: string
  name: string
  description: string
  price: number
  features: string[]
  availability: number
  category: "individual" | "package"
}

export interface Team {
  id: string
  name: string
  gameId: string
  logo?: string
  founded: string
  country: string
  players: string[]
  recentMatches: string[]
  wins: number
  losses: number
  draws: number
  goalsFor?: number
  goalsAgainst?: number
  points: number
  rank: number
}

export interface Tournament {
  id: string
  name: string
  gameId: string
  type: "knockout" | "league" | "group"
  status: "upcoming" | "ongoing" | "completed"
  startDate: string
  endDate: string
  teams: string[]
  matches: string[]
  bracket?: TournamentBracket
}

export interface TournamentBracket {
  rounds: BracketRound[]
}

export interface BracketRound {
  name: string
  matches: BracketMatch[]
}

export interface BracketMatch {
  id: string
  team1?: string
  team2?: string
  winner?: string
  score?: string
  status: "upcoming" | "live" | "completed"
}

// Data Store Context
interface DataStoreContextType {
  games: Game[]
  matches: Match[]
  news: NewsArticle[]
  players: Player[]
  tickets: TicketPackage[]
  teams: Team[]
  tournaments: Tournament[]

  // Games CRUD
  addGame: (game: Omit<Game, "id" | "createdAt">) => void
  updateGame: (id: string, game: Partial<Game>) => void
  deleteGame: (id: string) => void

  // Matches CRUD
  addMatch: (match: Omit<Match, "id">) => void
  updateMatch: (id: string, match: Partial<Match>) => void
  deleteMatch: (id: string) => void

  // News CRUD
  addNews: (article: Omit<NewsArticle, "id" | "publishedAt">) => void
  updateNews: (id: string, article: Partial<NewsArticle>) => void
  deleteNews: (id: string) => void

  // Players CRUD
  addPlayer: (player: Omit<Player, "id">) => void
  updatePlayer: (id: string, player: Partial<Player>) => void
  deletePlayer: (id: string) => void

  // Tickets CRUD
  addTicket: (ticket: Omit<TicketPackage, "id">) => void
  updateTicket: (id: string, ticket: Partial<TicketPackage>) => void
  deleteTicket: (id: string) => void

  // Teams CRUD
  addTeam: (team: Omit<Team, "id">) => void
  updateTeam: (id: string, team: Partial<Team>) => void
  deleteTeam: (id: string) => void

  // Tournaments CRUD
  addTournament: (tournament: Omit<Tournament, "id">) => void
  updateTournament: (id: string, tournament: Partial<Tournament>) => void
  deleteTournament: (id: string) => void

  // Live Match Updates
  updateLiveMatch: (matchId: string, updates: Partial<Match>) => void
  addLiveEvent: (matchId: string, event: Omit<LiveEvent, "id" | "timestamp">) => void
}

const DataStoreContext = createContext<DataStoreContextType | undefined>(undefined)

// Initial dummy data
const initialGames: Game[] = [
  {
    id: "1",
    name: "Football",
    category: "Sports",
    description: "Professional football tournaments and leagues",
    playerCount: 1247,
    status: "active",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Cricket",
    category: "Sports",
    description: "International and domestic cricket competitions",
    playerCount: 892,
    status: "active",
    createdAt: "2024-01-20",
  },
  {
    id: "3",
    name: "Esports - League of Legends",
    category: "Esports",
    description: "Competitive League of Legends tournaments",
    playerCount: 2156,
    status: "active",
    createdAt: "2024-02-01",
  },
]

const initialMatches: Match[] = [
  {
    id: "1",
    gameId: "1",
    homeTeam: "Arsenal",
    awayTeam: "Chelsea",
    date: "2024-12-30",
    time: "15:00",
    venue: "Emirates Stadium",
    status: "upcoming",
    homeScore: 0,
    awayScore: 0,
    viewers: 45000,
    round: "Quarter Final",
    tournament: "Premier League Cup",
  },
  {
    id: "2",
    gameId: "2",
    homeTeam: "India",
    awayTeam: "Australia",
    date: "2024-12-29",
    time: "09:30",
    venue: "MCG Melbourne",
    status: "live",
    homeScore: 245,
    awayScore: 0,
    viewers: 78000,
    round: "Final",
    tournament: "World Cup",
    stats: {
      runs: { home: 245, away: 0 },
      wickets: { home: 4, away: 0 },
      overs: { home: "45.0", away: "0.0" },
      runRate: { home: 5.44, away: 0 },
    },
    liveEvents: [
      {
        id: "1",
        minute: 45,
        type: "boundary",
        team: "home",
        player: "Virat Kohli",
        description: "Boundary! Four runs scored",
        timestamp: new Date().toISOString(),
      },
    ],
  },
]

const initialNews: NewsArticle[] = [
  {
    id: "1",
    title: "Championship Finals Announced",
    content: "The championship finals have been scheduled for next month with exciting matchups across all games.",
    category: "announcement",
    author: "Tournament Staff",
    publishedAt: "2024-12-28",
    featured: true,
  },
  {
    id: "2",
    title: "Player Transfer Updates",
    content: "Several high-profile player transfers have been confirmed for the upcoming season.",
    category: "player-news",
    author: "Sports Reporter",
    publishedAt: "2024-12-27",
    featured: false,
  },
]

const initialPlayers: Player[] = [
  {
    id: "1",
    name: "Marcus Johnson",
    gameId: "1",
    rank: 1,
    points: 2450,
    wins: 28,
    losses: 3,
    country: "England",
    status: "active",
  },
  {
    id: "2",
    name: "Raj Patel",
    gameId: "2",
    rank: 2,
    points: 2380,
    wins: 25,
    losses: 5,
    country: "India",
    status: "active",
  },
]

const initialTickets: TicketPackage[] = [
  {
    id: "1",
    name: "General Admission",
    description: "Standard tournament access",
    price: 45,
    features: ["Tournament access", "Basic seating"],
    availability: 500,
    category: "individual",
  },
  {
    id: "2",
    name: "VIP Experience",
    description: "Premium tournament package",
    price: 150,
    features: ["VIP seating", "Meet & greet", "Exclusive merchandise"],
    availability: 50,
    category: "package",
  },
]

const initialTeams: Team[] = [
  {
    id: "1",
    name: "Arsenal",
    gameId: "1",
    logo: "/team-arsenal.png",
    founded: "1886",
    country: "England",
    players: ["1", "2", "3"],
    recentMatches: ["1"],
    wins: 15,
    losses: 3,
    draws: 4,
    goalsFor: 42,
    goalsAgainst: 18,
    points: 49,
    rank: 2,
  },
  {
    id: "2",
    name: "Chelsea",
    gameId: "1",
    logo: "/team-chelsea.png",
    founded: "1905",
    country: "England",
    players: ["4", "5", "6"],
    recentMatches: ["1"],
    wins: 12,
    losses: 5,
    draws: 5,
    goalsFor: 35,
    goalsAgainst: 25,
    points: 41,
    rank: 4,
  },
]

const initialTournaments: Tournament[] = [
  {
    id: "1",
    name: "Premier League Cup",
    gameId: "1",
    type: "knockout",
    status: "ongoing",
    startDate: "2024-12-01",
    endDate: "2025-01-15",
    teams: ["1", "2", "3", "4"],
    matches: ["1"],
    bracket: {
      rounds: [
        {
          name: "Quarter Finals",
          matches: [
            {
              id: "qf1",
              team1: "Arsenal",
              team2: "Chelsea",
              status: "upcoming",
            },
            {
              id: "qf2",
              team1: "Manchester United",
              team2: "Liverpool",
              status: "upcoming",
            },
          ],
        },
        {
          name: "Semi Finals",
          matches: [
            {
              id: "sf1",
              status: "upcoming",
            },
          ],
        },
        {
          name: "Final",
          matches: [
            {
              id: "f1",
              status: "upcoming",
            },
          ],
        },
      ],
    },
  },
]

export function DataStoreProvider({ children }: { children: React.ReactNode }) {
  const [games, setGames] = useState<Game[]>([])
  const [matches, setMatches] = useState<Match[]>([])
  const [news, setNews] = useState<NewsArticle[]>([])
  const [players, setPlayers] = useState<Player[]>([])
  const [tickets, setTickets] = useState<TicketPackage[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [tournaments, setTournaments] = useState<Tournament[]>([])

  useEffect(() => {
    // Load data from localStorage or use initial data
    const storedGames = localStorage.getItem("tournament_games")
    const storedMatches = localStorage.getItem("tournament_matches")
    const storedNews = localStorage.getItem("tournament_news")
    const storedPlayers = localStorage.getItem("tournament_players")
    const storedTickets = localStorage.getItem("tournament_tickets")
    const storedTeams = localStorage.getItem("tournament_teams")
    const storedTournaments = localStorage.getItem("tournament_tournaments")

    setGames(storedGames ? JSON.parse(storedGames) : initialGames)
    setMatches(storedMatches ? JSON.parse(storedMatches) : initialMatches)
    setNews(storedNews ? JSON.parse(storedNews) : initialNews)
    setPlayers(storedPlayers ? JSON.parse(storedPlayers) : initialPlayers)
    setTickets(storedTickets ? JSON.parse(storedTickets) : initialTickets)
    setTeams(storedTeams ? JSON.parse(storedTeams) : initialTeams)
    setTournaments(storedTournaments ? JSON.parse(storedTournaments) : initialTournaments)
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("tournament_games", JSON.stringify(games))
  }, [games])

  useEffect(() => {
    localStorage.setItem("tournament_matches", JSON.stringify(matches))
  }, [matches])

  useEffect(() => {
    localStorage.setItem("tournament_news", JSON.stringify(news))
  }, [news])

  useEffect(() => {
    localStorage.setItem("tournament_players", JSON.stringify(players))
  }, [players])

  useEffect(() => {
    localStorage.setItem("tournament_tickets", JSON.stringify(tickets))
  }, [tickets])

  useEffect(() => {
    localStorage.setItem("tournament_teams", JSON.stringify(teams))
  }, [teams])

  useEffect(() => {
    localStorage.setItem("tournament_tournaments", JSON.stringify(tournaments))
  }, [tournaments])

  // Games CRUD
  const addGame = (game: Omit<Game, "id" | "createdAt">) => {
    const newGame: Game = {
      ...game,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split("T")[0],
    }
    setGames((prev) => [...prev, newGame])
  }

  const updateGame = (id: string, gameUpdate: Partial<Game>) => {
    setGames((prev) => prev.map((game) => (game.id === id ? { ...game, ...gameUpdate } : game)))
  }

  const deleteGame = (id: string) => {
    setGames((prev) => prev.filter((game) => game.id !== id))
  }

  // Matches CRUD
  const addMatch = (match: Omit<Match, "id">) => {
    const newMatch: Match = {
      ...match,
      id: Date.now().toString(),
    }
    setMatches((prev) => [...prev, newMatch])
  }

  const updateMatch = (id: string, matchUpdate: Partial<Match>) => {
    setMatches((prev) => prev.map((match) => (match.id === id ? { ...match, ...matchUpdate } : match)))
  }

  const deleteMatch = (id: string) => {
    setMatches((prev) => prev.filter((match) => match.id !== id))
  }

  // News CRUD
  const addNews = (article: Omit<NewsArticle, "id" | "publishedAt">) => {
    const newArticle: NewsArticle = {
      ...article,
      id: Date.now().toString(),
      publishedAt: new Date().toISOString().split("T")[0],
    }
    setNews((prev) => [...prev, newArticle])
  }

  const updateNews = (id: string, newsUpdate: Partial<NewsArticle>) => {
    setNews((prev) => prev.map((article) => (article.id === id ? { ...article, ...newsUpdate } : article)))
  }

  const deleteNews = (id: string) => {
    setNews((prev) => prev.filter((article) => article.id !== id))
  }

  // Players CRUD
  const addPlayer = (player: Omit<Player, "id">) => {
    const newPlayer: Player = {
      ...player,
      id: Date.now().toString(),
    }
    setPlayers((prev) => [...prev, newPlayer])
  }

  const updatePlayer = (id: string, playerUpdate: Partial<Player>) => {
    setPlayers((prev) => prev.map((player) => (player.id === id ? { ...player, ...playerUpdate } : player)))
  }

  const deletePlayer = (id: string) => {
    setPlayers((prev) => prev.filter((player) => player.id !== id))
  }

  // Tickets CRUD
  const addTicket = (ticket: Omit<TicketPackage, "id">) => {
    const newTicket: TicketPackage = {
      ...ticket,
      id: Date.now().toString(),
    }
    setTickets((prev) => [...prev, newTicket])
  }

  const updateTicket = (id: string, ticketUpdate: Partial<TicketPackage>) => {
    setTickets((prev) => prev.map((ticket) => (ticket.id === id ? { ...ticket, ...ticketUpdate } : ticket)))
  }

  const deleteTicket = (id: string) => {
    setTickets((prev) => prev.filter((ticket) => ticket.id !== id))
  }

  // Teams CRUD
  const addTeam = (team: Omit<Team, "id">) => {
    const newTeam: Team = {
      ...team,
      id: Date.now().toString(),
    }
    setTeams((prev) => [...prev, newTeam])
  }

  const updateTeam = (id: string, teamUpdate: Partial<Team>) => {
    setTeams((prev) => prev.map((team) => (team.id === id ? { ...team, ...teamUpdate } : team)))
  }

  const deleteTeam = (id: string) => {
    setTeams((prev) => prev.filter((team) => team.id !== id))
  }

  // Tournaments CRUD
  const addTournament = (tournament: Omit<Tournament, "id">) => {
    const newTournament: Tournament = {
      ...tournament,
      id: Date.now().toString(),
    }
    setTournaments((prev) => [...prev, newTournament])
  }

  const updateTournament = (id: string, tournamentUpdate: Partial<Tournament>) => {
    setTournaments((prev) =>
      prev.map((tournament) => (tournament.id === id ? { ...tournament, ...tournamentUpdate } : tournament)),
    )
  }

  const deleteTournament = (id: string) => {
    setTournaments((prev) => prev.filter((tournament) => tournament.id !== id))
  }

  // Live Match Updates
  const updateLiveMatch = (matchId: string, updates: Partial<Match>) => {
    setMatches((prev) => prev.map((match) => (match.id === matchId ? { ...match, ...updates } : match)))
  }

  const addLiveEvent = (matchId: string, event: Omit<LiveEvent, "id" | "timestamp">) => {
    const newEvent: LiveEvent = {
      ...event,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    }

    setMatches((prev) =>
      prev.map((match) =>
        match.id === matchId
          ? {
              ...match,
              liveEvents: [...(match.liveEvents || []), newEvent],
            }
          : match,
      ),
    )
  }

  return (
    <DataStoreContext.Provider
      value={{
        games,
        matches,
        news,
        players,
        tickets,
        teams,
        tournaments,
        addGame,
        updateGame,
        deleteGame,
        addMatch,
        updateMatch,
        deleteMatch,
        addNews,
        updateNews,
        deleteNews,
        addPlayer,
        updatePlayer,
        deletePlayer,
        addTicket,
        updateTicket,
        deleteTicket,
        addTeam,
        updateTeam,
        deleteTeam,
        addTournament,
        updateTournament,
        deleteTournament,
        updateLiveMatch,
        addLiveEvent,
      }}
    >
      {children}
    </DataStoreContext.Provider>
  )
}

export function useDataStore() {
  const context = useContext(DataStoreContext)
  if (context === undefined) {
    throw new Error("useDataStore must be used within a DataStoreProvider")
  }
  return context
}
