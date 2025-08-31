"use client"

import { useEffect, useCallback } from "react"
import { useDataStore, type Match, type LiveEvent } from "./data-store"

export function useLiveMatchUpdates() {
  const { matches, updateLiveMatch, addLiveEvent } = useDataStore()

  const simulateMatchEvent = useCallback(
    (match: Match) => {
      if (match.status !== "live") return

      const eventTypes = match.gameId === "1" ? ["goal", "card", "substitution"] : ["wicket", "boundary", "milestone"]

      const randomEvent = eventTypes[Math.floor(Math.random() * eventTypes.length)]
      const isHomeTeam = Math.random() > 0.5

      let eventDescription = ""
      let scoreUpdate: Partial<Match> = {}

      if (match.gameId === "1") {
        // Football
        switch (randomEvent) {
          case "goal":
            eventDescription = `Goal! ${isHomeTeam ? match.homeTeam : match.awayTeam} scores!`
            scoreUpdate = isHomeTeam ? { homeScore: match.homeScore + 1 } : { awayScore: match.awayScore + 1 }
            break
          case "card":
            eventDescription = `Yellow card for ${isHomeTeam ? match.homeTeam : match.awayTeam}`
            break
          case "substitution":
            eventDescription = `Substitution for ${isHomeTeam ? match.homeTeam : match.awayTeam}`
            break
        }
      } else if (match.gameId === "2") {
        // Cricket
        switch (randomEvent) {
          case "boundary":
            eventDescription = `Boundary! Four runs scored by ${isHomeTeam ? match.homeTeam : match.awayTeam}`
            scoreUpdate = isHomeTeam ? { homeScore: match.homeScore + 4 } : { awayScore: match.awayScore + 4 }
            break
          case "wicket":
            eventDescription = `Wicket! ${isHomeTeam ? match.homeTeam : match.awayTeam} loses a wicket`
            break
          case "milestone":
            eventDescription = `Milestone reached by ${isHomeTeam ? match.homeTeam : match.awayTeam}`
            break
        }
      }

      const newEvent: Omit<LiveEvent, "id" | "timestamp"> = {
        minute: Math.floor(Math.random() * 90) + 1,
        type: randomEvent as any,
        team: isHomeTeam ? "home" : "away",
        player: `Player ${Math.floor(Math.random() * 11) + 1}`,
        description: eventDescription,
      }

      // Update match score if needed
      if (Object.keys(scoreUpdate).length > 0) {
        updateLiveMatch(match.id, scoreUpdate)
      }

      // Add live event
      addLiveEvent(match.id, newEvent)

      // Update viewer count randomly
      const viewerChange = Math.floor(Math.random() * 1000) - 500
      updateLiveMatch(match.id, {
        viewers: Math.max(0, (match.viewers || 0) + viewerChange),
      })
    },
    [updateLiveMatch, addLiveEvent],
  )

  useEffect(() => {
    const liveMatches = matches.filter((match) => match.status === "live")

    if (liveMatches.length === 0) return

    const interval = setInterval(() => {
      liveMatches.forEach((match) => {
        // Random chance of event occurring (20% per interval)
        if (Math.random() < 0.2) {
          simulateMatchEvent(match)
        }
      })
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [matches, simulateMatchEvent])

  return {
    liveMatches: matches.filter((match) => match.status === "live"),
    upcomingMatches: matches.filter((match) => match.status === "upcoming"),
    completedMatches: matches.filter((match) => match.status === "completed"),
  }
}
