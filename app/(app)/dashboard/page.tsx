"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, ChevronRight, Flame } from "lucide-react"
import { cn } from "@/lib/utils"

const moodEmojis = [
  { emoji: "😊", label: "Happy", value: "happy", message: "Wonderful! It's great to see you feeling happy today." },
  { emoji: "😌", label: "Calm", value: "calm", message: "That's lovely. A calm mind is a peaceful mind." },
  { emoji: "😐", label: "Neutral", value: "neutral", message: "It's okay to feel neutral. Every day is a new opportunity." },
  { emoji: "😔", label: "Low", value: "low", message: "We're sorry you're feeling low. Remember, it's okay to not be okay." },
  { emoji: "😫", label: "Stressed", value: "stressed", message: "Take a deep breath. You've got this, and we're here for you." },
]

const recentReflections = [
  {
    id: 1,
    title: "Feeling productive today",
    preview: "Started the morning with a clear mind...",
    date: "Today",
    mood: "happy",
  },
  {
    id: 2,
    title: "Need more rest",
    preview: "Been feeling a bit tired lately...",
    date: "Yesterday",
    mood: "low",
  },
  {
    id: 3,
    title: "Great conversation",
    preview: "Had an amazing talk with an old friend...",
    date: "2 days ago",
    mood: "calm",
  },
]

export default function DashboardPage() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const streakDays = 7

  return (
    <div className="flex flex-col gap-6 px-4 py-4">
      {/* Greeting section */}
      <div className="space-y-1">
        <p className="text-2xl font-bold text-foreground">Hello John!</p>
        <p className="text-muted-foreground">How are you feeling today?</p>
      </div>

      {/* Mood selector */}
      <Card className="border-border/50 bg-card/50">
        <CardContent className="p-4 space-y-4">
          <p className="text-sm font-medium text-foreground">Quick mood check-in</p>
          <div className="grid grid-cols-5 gap-1 sm:gap-3">
            {moodEmojis.map((mood) => (
              <button
                key={mood.value}
                onClick={() => setSelectedMood(mood.value)}
                className={cn(
                  "flex flex-col items-center gap-1 sm:gap-1.5 rounded-lg sm:rounded-xl py-2 sm:py-3 px-1 sm:px-2 transition-all duration-200",
                  selectedMood === mood.value
                    ? "bg-primary/15 ring-2 ring-primary/50"
                    : "bg-muted/50 hover:bg-muted"
                )}
              >
                <span 
                  className={cn(
                    "text-xl sm:text-2xl transition-transform duration-200",
                    selectedMood === mood.value && "scale-110"
                  )}
                  suppressHydrationWarning
                >
                  {mood.emoji}
                </span>
                <span 
                  className={cn(
                    "text-[9px] sm:text-[11px] font-medium transition-colors duration-200 truncate w-full text-center",
                    selectedMood === mood.value ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {mood.label}
                </span>
              </button>
            ))}
          </div>

          {/* Mood feedback message */}
          {selectedMood && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 pt-1">
              <p className="text-sm text-center text-muted-foreground">
                {moodEmojis.find((m) => m.value === selectedMood)?.message}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats cards - horizontal scroll */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {/* Streak card */}
        <Card className="min-w-[140px] border-border/50 bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
              <Flame className="h-6 w-6 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">{streakDays}</p>
            <p className="text-xs text-muted-foreground">Day streak</p>
          </CardContent>
        </Card>

        {/* Avg mood card */}
        <Card className="min-w-[140px] border-border/50 bg-gradient-to-br from-secondary/10 to-secondary/5">
          <CardContent className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
              <span className="text-2xl">6.4</span>
            </div>
            <p className="text-sm font-medium text-foreground">Mood Score</p>
            <p className="text-xs text-green-500">+8% this week</p>
          </CardContent>
        </Card>

        {/* Entries card */}
        <Card className="min-w-[140px] border-border/50 bg-gradient-to-br from-accent/20 to-accent/10">
          <CardContent className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/30">
              <span className="text-2xl font-bold text-foreground">23</span>
            </div>
            <p className="text-sm font-medium text-foreground">Entries</p>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick journal action */}
      <Card className="border-border/50 bg-gradient-to-r from-primary to-primary/80">
        <CardContent className="flex items-center justify-between p-4">
          <div className="space-y-1">
            <p className="font-semibold text-primary-foreground">Start journaling</p>
            <p className="text-sm text-primary-foreground/80">Write or record your thoughts</p>
          </div>
          <div className="flex gap-2">
            <Button size="icon" variant="secondary" className="h-10 w-10 rounded-full">
              <Mic className="h-5 w-5" />
            </Button>
            <Link href="/journal">
              <Button size="icon" className="h-10 w-10 rounded-full bg-white text-primary hover:bg-white/90">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Recent reflections */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-foreground">Recent Reflections</p>
          <Link href="/journal" className="text-sm text-primary">
            See all
          </Link>
        </div>

        <div className="space-y-3">
          {recentReflections.map((reflection) => (
            <Card
              key={reflection.id}
              className="border-border/50 transition-all hover:border-primary/30"
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                  <span className="text-2xl" suppressHydrationWarning>
                    {moodEmojis.find((m) => m.value === reflection.mood)?.emoji}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{reflection.title}</p>
                  <p className="text-sm text-muted-foreground truncate">{reflection.preview}</p>
                </div>
                <p className="text-xs text-muted-foreground whitespace-nowrap">{reflection.date}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
