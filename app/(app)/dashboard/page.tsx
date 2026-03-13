"use client"

import { WelcomeCard } from "@/components/dashboard/welcome-card"
import { MoodTrendCard } from "@/components/dashboard/mood-trend-card"
import { BehaviorPatternCard } from "@/components/dashboard/behavior-pattern-card"
import { MoodComparisonCard } from "@/components/dashboard/mood-comparison-card"
import { MoodHeatmap } from "@/components/dashboard/mood-heatmap"
import { WeeklyReflectionCard } from "@/components/dashboard/weekly-reflection-card"
import { StreakCard } from "@/components/dashboard/streak-card"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Your personal reflection space</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Welcome card spans 2 columns on larger screens */}
        <div className="lg:col-span-2">
          <WelcomeCard />
        </div>
        
        {/* Streak card */}
        <StreakCard />
      </div>

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <MoodTrendCard />
        <BehaviorPatternCard />
      </div>

      {/* Comparison and heatmap */}
      <div className="grid gap-6 lg:grid-cols-2">
        <MoodComparisonCard />
        <MoodHeatmap />
      </div>

      {/* Weekly reflection */}
      <WeeklyReflectionCard />
    </div>
  )
}
