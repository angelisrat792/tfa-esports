"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, User, MessageCircle, Share2 } from "lucide-react"
import { useDataStore } from "@/lib/data-store"

export default function NewsPage() {
  const { news } = useDataStore()

  const featuredNews = news.filter((article) => article.featured)
  const announcements = news.filter((article) => article.category === "announcement")
  const playerNews = news.filter((article) => article.category === "player-news")
  const tournamentUpdates = news.filter((article) => article.category === "tournament-update")

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "announcement":
        return "bg-blue-500"
      case "player-news":
        return "bg-green-500"
      case "tournament-update":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2">News</h1>
          <p className="text-muted-foreground">Stay updated with the latest tournament news and announcements</p>
        </div>

        {/* Featured News Section */}
        {featuredNews.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-6">Featured News</h2>
            <div className="grid lg:grid-cols-2 gap-6">
              {featuredNews.slice(0, 2).map((article) => (
                <Card key={article.id} className="overflow-hidden">
                  <div className="aspect-video relative">
                    <img src="/news-article.png" alt={article.title} className="w-full h-full object-cover" />
                    <Badge className={`absolute top-2 left-2 ${getCategoryColor(article.category)}`}>
                      {article.category.replace("-", " ")}
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{article.title}</CardTitle>
                    <p className="text-muted-foreground line-clamp-2">{article.content}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{article.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{article.publishedAt}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <MessageCircle className="h-4 w-4" />
                        <span>Comments</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <Button size="sm">Read More</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Categories Section */}
        <Tabs defaultValue="announcements" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
            <TabsTrigger value="player-news">Player News</TabsTrigger>
            <TabsTrigger value="tournament-updates">Tournament Updates</TabsTrigger>
          </TabsList>

          <TabsContent value="announcements" className="space-y-4">
            {announcements.length > 0 ? (
              announcements.map((article) => (
                <Card key={article.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">{article.content}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <User className="h-4 w-4" />
                            <span>{article.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{article.publishedAt}</span>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" className="ml-4">
                        Read More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                  No announcements available at the moment.
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="player-news" className="space-y-4">
            {playerNews.length > 0 ? (
              playerNews.map((article) => (
                <Card key={article.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">{article.content}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <User className="h-4 w-4" />
                            <span>{article.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{article.publishedAt}</span>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" className="ml-4">
                        Read More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                  No player news available at the moment.
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="tournament-updates" className="space-y-4">
            {tournamentUpdates.length > 0 ? (
              tournamentUpdates.map((article) => (
                <Card key={article.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">{article.content}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <User className="h-4 w-4" />
                            <span>{article.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{article.publishedAt}</span>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" className="ml-4">
                        Read More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                  No tournament updates available at the moment.
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
