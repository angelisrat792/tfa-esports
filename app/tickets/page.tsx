"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import TicketsPage from "@/components/tickets-page"

export default function Tickets() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <TicketsPage />
      </main>
      <Footer />
    </div>
  )
}
