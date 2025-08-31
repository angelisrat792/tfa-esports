"use client"
import { useAuth } from "@/lib/auth"
import { AuthGuard } from "@/components/auth-guard"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, Trophy, Newspaper, Ticket, Gamepad2, TrendingUp, Activity } from "lucide-react"

function AdminDashboardContent() {
  const { user } = useAuth()

  const stats = [
    {
      title: "Total Games",
      value: "12",
      change: "+2 this month",
      icon: Gamepad2,
      color: "text-blue-600",
    },
    {
      title: "Active Matches",
      value: "48",
      change: "+12 today",
      icon: Trophy,
      color: "text-green-600",
    },
    {
      title: "Registered Players",
      value: "1,247",
      change: "+89 this week",
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "News Articles",
      value: "156",
      change: "+5 this week",
      icon: Newspaper,
      color: "text-orange-600",
    },
    {
      title: "Tickets Sold",
      value: "3,892",
      change: "+234 today",
      icon: Ticket,
      color: "text-red-600",
    },
    {
      title: "Events Scheduled",
      value: "28",
      change: "+4 this month",
      icon: Calendar,
      color: "text-indigo-600",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.username}. Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3" />
                  <span>{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5" />
                <span>Recent Activity</span>
              </CardTitle>
              <CardDescription>Latest actions across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">Match</Badge>
                  <span className="text-sm">New match added: Arsenal vs Chelsea</span>
                  <span className="text-xs text-muted-foreground ml-auto">2 hours ago</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">Player</Badge>
                  <span className="text-sm">Player profile updated: John Smith</span>
                  <span className="text-xs text-muted-foreground ml-auto">4 hours ago</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">News</Badge>
                  <span className="text-sm">New article published: Tournament Updates</span>
                  <span className="text-xs text-muted-foreground ml-auto">6 hours ago</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">Ticket</Badge>
                  <span className="text-sm">New ticket package created: VIP Experience</span>
                  <span className="text-xs text-muted-foreground ml-auto">1 day ago</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                  <Trophy className="h-6 w-6 text-accent mb-2" />
                  <h3 className="font-medium">Add Match</h3>
                  <p className="text-sm text-muted-foreground">Create new match</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                  <Users className="h-6 w-6 text-accent mb-2" />
                  <h3 className="font-medium">Add Player</h3>
                  <p className="text-sm text-muted-foreground">Register new player</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                  <Newspaper className="h-6 w-6 text-accent mb-2" />
                  <h3 className="font-medium">Write Article</h3>
                  <p className="text-sm text-muted-foreground">Publish news</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                  <Gamepad2 className="h-6 w-6 text-accent mb-2" />
                  <h3 className="font-medium">Add Game</h3>
                  <p className="text-sm text-muted-foreground">Create new game</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

export default function AdminDashboard() {
  return (
    <AuthGuard requireAdmin={true} redirectTo="/login">
      <AdminDashboardContent />
    </AuthGuard>
  )
}
