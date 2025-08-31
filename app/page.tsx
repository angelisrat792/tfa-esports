import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import LiveMatches from "@/components/live-matches"
import NewsSection from "@/components/news-section"
import TournamentCentre from "@/components/tournament-centre"
import PlayerRankings from "@/components/player-rankings"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <LiveMatches />
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto px-4 py-12">
          <NewsSection />
          <TournamentCentre />
        </div>
        <PlayerRankings />
      </main>
      <Footer />
    </div>
  )
}
