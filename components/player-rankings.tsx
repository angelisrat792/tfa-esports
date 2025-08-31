import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, TrendingDown, Minus, Crown, Medal, Award } from "lucide-react"

const topPlayers = [
  {
    id: 1,
    rank: 1,
    name: 'Alex "Thunder" Chen',
    team: "Thunder Hawks",
    points: 2450,
    change: "up",
    changeValue: 25,
    avatar: "/professional-esports-player-portrait.png",
    country: "USA",
  },
  {
    id: 2,
    rank: 2,
    name: 'Sarah "Storm" Johnson',
    team: "Storm Eagles",
    points: 2380,
    change: "down",
    changeValue: 15,
    avatar: "/female-esports-player-portrait.png",
    country: "CAN",
  },
  {
    id: 3,
    rank: 3,
    name: 'Mike "Fire" Rodriguez',
    team: "Fire Dragons",
    points: 2320,
    change: "up",
    changeValue: 40,
    avatar: "/hispanic-esports-player-portrait.png",
    country: "MEX",
  },
  {
    id: 4,
    rank: 4,
    name: 'Emma "Ice" Williams',
    team: "Ice Wolves",
    points: 2290,
    change: "same",
    changeValue: 0,
    avatar: "/blonde-esports-player-portrait.png",
    country: "UK",
  },
  {
    id: 5,
    rank: 5,
    name: 'David "Cyber" Kim',
    team: "Cyber Knights",
    points: 2250,
    change: "up",
    changeValue: 10,
    avatar: "/placeholder.svg?height=40&width=40",
    country: "KOR",
  },
]

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="h-5 w-5 text-yellow-500" />
    case 2:
      return <Medal className="h-5 w-5 text-gray-400" />
    case 3:
      return <Award className="h-5 w-5 text-amber-600" />
    default:
      return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
  }
}

const getChangeIcon = (change: string) => {
  switch (change) {
    case "up":
      return <TrendingUp className="h-4 w-4 text-green-500" />
    case "down":
      return <TrendingDown className="h-4 w-4 text-red-500" />
    default:
      return <Minus className="h-4 w-4 text-muted-foreground" />
  }
}

export default function PlayerRankings() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif font-bold text-foreground">Player Rankings</h2>
          <Button variant="outline">View Full Rankings</Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Top 5 Players</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPlayers.map((player) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-12">{getRankIcon(player.rank)}</div>

                    <Avatar className="h-12 w-12">
                      <AvatarImage src={player.avatar || "/placeholder.svg"} alt={player.name} />
                      <AvatarFallback>{player.name.split(" ")[0][0]}</AvatarFallback>
                    </Avatar>

                    <div>
                      <div className="font-semibold text-foreground">{player.name}</div>
                      <div className="text-sm text-muted-foreground">{player.team}</div>
                    </div>

                    <Badge variant="outline" className="text-xs">
                      {player.country}
                    </Badge>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="font-bold text-foreground">{player.points.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                    </div>

                    <div className="flex items-center space-x-1">
                      {getChangeIcon(player.change)}
                      {player.changeValue > 0 && (
                        <span
                          className={`text-xs ${
                            player.change === "up"
                              ? "text-green-500"
                              : player.change === "down"
                                ? "text-red-500"
                                : "text-muted-foreground"
                          }`}
                        >
                          {player.changeValue}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
