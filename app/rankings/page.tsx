import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, TrendingUp, TrendingDown, Minus, Medal, Crown, Award } from "lucide-react"

export default function RankingsPage() {
  const liveRankings = [
    {
      position: 1,
      previousPosition: 1,
      player: "Alex Thompson",
      team: "Storm Warriors",
      points: 2850,
      change: 0,
      matches: 45,
      winRate: "85%",
      country: "USA",
    },
    {
      position: 2,
      previousPosition: 3,
      player: "Maria Rodriguez",
      team: "Lightning Bolts",
      points: 2720,
      change: 1,
      matches: 52,
      winRate: "78%",
      country: "Spain",
    },
    {
      position: 3,
      previousPosition: 2,
      player: "Chen Wei",
      team: "Fire Dragons",
      points: 2680,
      change: -1,
      matches: 38,
      winRate: "82%",
      country: "China",
    },
    {
      position: 4,
      previousPosition: 4,
      player: "James Wilson",
      team: "Thunder United",
      points: 2650,
      change: 0,
      matches: 41,
      winRate: "76%",
      country: "UK",
    },
    {
      position: 5,
      previousPosition: 7,
      player: "Sarah Kim",
      team: "Ice Wolves",
      points: 2590,
      change: 2,
      matches: 35,
      winRate: "80%",
      country: "South Korea",
    },
    {
      position: 6,
      previousPosition: 5,
      player: "Lucas Silva",
      team: "Phoenix FC",
      points: 2540,
      change: -1,
      matches: 47,
      winRate: "74%",
      country: "Brazil",
    },
    {
      position: 7,
      previousPosition: 6,
      player: "Emma Johnson",
      team: "Victory Squad",
      points: 2510,
      change: -1,
      matches: 39,
      winRate: "77%",
      country: "Canada",
    },
    {
      position: 8,
      previousPosition: 9,
      player: "Dmitri Volkov",
      team: "Elite Gamers",
      points: 2480,
      change: 1,
      matches: 43,
      winRate: "73%",
      country: "Russia",
    },
  ]

  const seasonStats = [
    {
      category: "Most Wins",
      player: "Maria Rodriguez",
      value: "41 wins",
      team: "Lightning Bolts",
    },
    {
      category: "Highest Win Rate",
      player: "Alex Thompson",
      value: "85%",
      team: "Storm Warriors",
    },
    {
      category: "Most Points Gained",
      player: "Sarah Kim",
      value: "+180 points",
      team: "Ice Wolves",
    },
    {
      category: "Longest Win Streak",
      player: "Chen Wei",
      value: "12 matches",
      team: "Fire Dragons",
    },
  ]

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{position}</span>
    }
  }

  const getChangeIcon = (change: number) => {
    if (change > 0) {
      return <TrendingUp className="h-4 w-4 text-green-500" />
    } else if (change < 0) {
      return <TrendingDown className="h-4 w-4 text-red-500" />
    }
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  const getChangeText = (change: number) => {
    if (change > 0) {
      return `+${change}`
    } else if (change < 0) {
      return change.toString()
    }
    return "—"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Rankings</h1>
          <p className="text-muted-foreground">Live player rankings and season statistics</p>
        </div>

        <Tabs defaultValue="live" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="live">Live Rankings</TabsTrigger>
            <TabsTrigger value="official">Official Rankings</TabsTrigger>
            <TabsTrigger value="season">Season Stats</TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="h-5 w-5 text-accent" />
                  <span>Current Tournament Rankings</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">Updated in real-time based on match results</p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3">Rank</th>
                        <th className="text-left p-3">Player</th>
                        <th className="text-left p-3">Team</th>
                        <th className="text-left p-3">Points</th>
                        <th className="text-left p-3">Change</th>
                        <th className="text-left p-3">Matches</th>
                        <th className="text-left p-3">Win Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {liveRankings.map((player) => (
                        <tr key={player.position} className="border-b hover:bg-muted/50">
                          <td className="p-3">
                            <div className="flex items-center space-x-2">{getPositionIcon(player.position)}</div>
                          </td>
                          <td className="p-3">
                            <div>
                              <div className="font-semibold">{player.player}</div>
                              <div className="text-sm text-muted-foreground">{player.country}</div>
                            </div>
                          </td>
                          <td className="p-3">
                            <span className="text-sm">{player.team}</span>
                          </td>
                          <td className="p-3">
                            <span className="font-bold text-accent">{player.points}</span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center space-x-1">
                              {getChangeIcon(player.change)}
                              <span className="text-sm">{getChangeText(player.change)}</span>
                            </div>
                          </td>
                          <td className="p-3">
                            <span className="text-sm">{player.matches}</span>
                          </td>
                          <td className="p-3">
                            <Badge variant="secondary">{player.winRate}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="official" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20">
                <CardContent className="p-6 text-center">
                  <Crown className="h-12 w-12 text-yellow-500 mx-auto mb-2" />
                  <h3 className="text-lg font-semibold mb-1">Champion</h3>
                  <p className="text-2xl font-bold">Alex Thompson</p>
                  <p className="text-sm text-muted-foreground">Storm Warriors</p>
                </CardContent>
              </Card>

              <Card className="border-gray-200 bg-gray-50 dark:bg-gray-950/20">
                <CardContent className="p-6 text-center">
                  <Medal className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <h3 className="text-lg font-semibold mb-1">Runner-up</h3>
                  <p className="text-2xl font-bold">Maria Rodriguez</p>
                  <p className="text-sm text-muted-foreground">Lightning Bolts</p>
                </CardContent>
              </Card>

              <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/20">
                <CardContent className="p-6 text-center">
                  <Award className="h-12 w-12 text-amber-600 mx-auto mb-2" />
                  <h3 className="text-lg font-semibold mb-1">Third Place</h3>
                  <p className="text-2xl font-bold">Chen Wei</p>
                  <p className="text-sm text-muted-foreground">Fire Dragons</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Official Tournament Rankings</CardTitle>
                <p className="text-sm text-muted-foreground">Final standings from completed tournaments</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {liveRankings.slice(0, 5).map((player, index) => (
                    <div key={player.position} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">{getPositionIcon(index + 1)}</div>
                        <div>
                          <h4 className="font-semibold">{player.player}</h4>
                          <p className="text-sm text-muted-foreground">{player.team}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-accent">{player.points} pts</div>
                        <div className="text-sm text-muted-foreground">{player.winRate} win rate</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="season" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {seasonStats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{stat.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-accent">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.team}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{stat.player}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Season Performance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-accent mb-2">156</div>
                    <div className="text-sm text-muted-foreground">Total Matches Played</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent mb-2">24</div>
                    <div className="text-sm text-muted-foreground">Active Players</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent mb-2">8</div>
                    <div className="text-sm text-muted-foreground">Tournaments Completed</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
