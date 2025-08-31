import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, ArrowRight } from "lucide-react"

const newsArticles = [
  {
    id: 1,
    title: "Championship Finals Set for Epic Showdown",
    excerpt: "Two powerhouse teams prepare for the ultimate battle in next week's finals.",
    category: "Tournament",
    image: "/tournament-finals-preparation.png",
    publishedAt: "2 hours ago",
    author: "Sarah Johnson",
  },
  {
    id: 2,
    title: "Rising Star Player Breaks Records",
    excerpt: "Young talent achieves unprecedented performance metrics in recent matches.",
    category: "Player News",
    image: "/esports-victory.png",
    publishedAt: "5 hours ago",
    author: "Mike Chen",
  },
  {
    id: 3,
    title: "New Tournament Format Announced",
    excerpt: "Organizers reveal innovative bracket system for upcoming season.",
    category: "Updates",
    image: "/tournament-bracket-display-screen.png",
    publishedAt: "1 day ago",
    author: "Alex Rivera",
  },
]

export default function NewsSection() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-serif font-bold text-foreground">Latest News</h2>
        <Button variant="ghost" size="sm">
          View All <ArrowRight className="h-4 w-4 ml-1" />
        </Button>
      </div>

      <div className="space-y-4">
        {newsArticles.map((article) => (
          <Card key={article.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex">
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                className="w-24 h-24 object-cover rounded-l-lg"
              />
              <div className="flex-1">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {article.category}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {article.publishedAt}
                    </div>
                  </div>
                  <CardTitle className="text-sm leading-tight">{article.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs text-muted-foreground line-clamp-2">{article.excerpt}</p>
                  <p className="text-xs text-muted-foreground mt-2">By {article.author}</p>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
