import { Card, CardContent } from "@/components/ui/card"
import { Trophy } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center justify-center p-8">
          <div className="relative">
            <Trophy className="h-12 w-12 text-accent animate-pulse" />
            <div className="absolute inset-0 h-12 w-12 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
          <h2 className="text-xl font-serif font-semibold mt-4 mb-2">Loading Tournament Central</h2>
          <p className="text-muted-foreground text-center">Preparing your ultimate tournament experience...</p>
        </CardContent>
      </Card>
    </div>
  )
}
