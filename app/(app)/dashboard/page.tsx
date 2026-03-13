"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Mic, ChevronRight, Flame } from "lucide-react"
import { cn } from "@/lib/utils"

const moodEmojis = [
  { emoji: "😊", label: "Happy", value: "happy" },
  { emoji: "😌", label: "Calm", value: "calm" },
  { emoji: "😐", label: "Neutral", value: "neutral" },
  { emoji: "😔", label: "Low", value: "low" },
  { emoji: "😫", label: "Stressed", value: "stressed" },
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

      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search your reflections..."
          className="h-12 rounded-full border-border/50 bg-card pl-10 pr-4"
        />
      </div>

      {/* Mood selector - horizontal scrollable */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground">Quick mood check-in</p>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {moodEmojis.map((mood) => (
            <button
              key={mood.value}
              onClick={() => setSelectedMood(mood.value)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-2xl border-2 p-3 transition-all",
                "min-w-[72px]",
                selectedMood === mood.value
                  ? "border-primary bg-primary/10 scale-105"
                  : "border-border/50 bg-card hover:border-primary/50"
              )}
            >
              <span className="text-3xl">{mood.emoji}</span>
              <span className="text-xs text-muted-foreground">{mood.label}</span>
            </button>
          ))}
        </div>
      </div>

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
                  <span className="text-2xl">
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
