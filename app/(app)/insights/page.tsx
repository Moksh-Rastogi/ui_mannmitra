"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { cn } from "@/lib/utils"
import { TrendingUp, Moon, Footprints, Brain, Smartphone, ChevronLeft, ChevronRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const topTagsData = [
  { tag: "health", count: 18 },
  { tag: "work", count: 24 },
  { tag: "goals", count: 9 },
  { tag: "family", count: 15 },
  { tag: "finance", count: 7 },
  { tag: "selfcare", count: 12 },
]

const moodDistribution = [
  { name: "Calm", value: 35, color: "var(--mood-calm)" },
  { name: "Energetic", value: 25, color: "var(--mood-energetic)" },
  { name: "Low", value: 20, color: "var(--mood-low)" },
  { name: "Stressed", value: 15, color: "var(--mood-stressed)" },
]

const sleepData = [
  { day: "Mon", hours: 6.5 },
  { day: "Tue", hours: 7.2 },
  { day: "Wed", hours: 5.8 },
  { day: "Thu", hours: 7.5 },
  { day: "Fri", hours: 8.0 },
  { day: "Sat", hours: 8.5 },
  { day: "Sun", hours: 7.0 },
]

const screenTimeData = [
  { day: "Mon", hours: 5.2 },
  { day: "Tue", hours: 4.8 },
  { day: "Wed", hours: 6.1 },
  { day: "Thu", hours: 3.5 },
  { day: "Fri", hours: 4.2 },
  { day: "Sat", hours: 7.0 },
  { day: "Sun", hours: 5.5 },
]

const stepsData = [
  { day: "Mon", steps: 8200 },
  { day: "Tue", steps: 6500 },
  { day: "Wed", steps: 9100 },
  { day: "Thu", steps: 7800 },
  { day: "Fri", steps: 10200 },
  { day: "Sat", steps: 12000 },
  { day: "Sun", steps: 5400 },
]

const journalMoodData = [
  { day: "Mon", mood: 6 },
  { day: "Tue", mood: 5 },
  { day: "Wed", mood: 7 },
  { day: "Thu", mood: 6 },
  { day: "Fri", mood: 8 },
  { day: "Sat", mood: 9 },
  { day: "Sun", mood: 7 },
]

// 30 days mood heatmap data
const moodColors = {
  happy: "#4ade80",
  calm: "#60a5fa",
  neutral: "#a1a1aa",
  low: "#f97316",
  stressed: "#ef4444",
}

const moodHeatmapData = [
  "happy", "calm", "neutral", "happy", "stressed", "low", "calm",
  "happy", "happy", "calm", "neutral", "calm", "happy", "stressed",
  "calm", "low", "neutral", "happy", "calm", "happy", "calm",
  "neutral", "stressed", "calm", "happy", "happy", "low", "calm",
  "happy", "calm",
]

// Weekly reports data - historical weeks
const weeklyReportsData = [
  { weekIndex: 0, label: "This Week", dateRange: "Mar 8-14", avgMood: 6.8, entries: 5, bestDay: "Sat", summary: "Your overall mood has been stable and positive this week. You showed the most energy on Saturday." },
  { weekIndex: 1, label: "Last Week", dateRange: "Mar 1-7", avgMood: 5.9, entries: 4, bestDay: "Sun", summary: "You experienced some stress mid-week but recovered well by the weekend." },
  { weekIndex: 2, label: "Week 3", dateRange: "Feb 22-28", avgMood: 7.2, entries: 6, bestDay: "Fri", summary: "A great week overall! You maintained consistent positive energy throughout." },
  { weekIndex: 3, label: "Week 4", dateRange: "Feb 15-21", avgMood: 5.5, entries: 3, bestDay: "Mon", summary: "A challenging week with some low moments, but you started strong on Monday." },
  { weekIndex: 4, label: "Week 5", dateRange: "Feb 8-14", avgMood: 6.4, entries: 5, bestDay: "Thu", summary: "Mid-week brought a boost in energy, with Thursday being your highlight." },
  { weekIndex: 5, label: "Week 6", dateRange: "Feb 1-7", avgMood: 6.1, entries: 4, bestDay: "Sat", summary: "Steady week with weekend relaxation helping your mood significantly." },
  { weekIndex: 6, label: "Week 7", dateRange: "Jan 25-31", avgMood: 5.8, entries: 5, bestDay: "Wed", summary: "Mid-week peak with some fluctuations towards the end." },
  { weekIndex: 7, label: "Week 8", dateRange: "Jan 18-24", avgMood: 7.0, entries: 6, bestDay: "Fri", summary: "An excellent week! Friday was particularly memorable for you." },
]

const tabs = ["Overview", "Patterns", "Reports"]

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState("Overview")
  const [selectedWeekIndex, setSelectedWeekIndex] = useState(0)
  const todayMood = "Good"

  const canGoNext = selectedWeekIndex > 0
  const canGoPrev = selectedWeekIndex < weeklyReportsData.length - 1
  const selectedWeek = weeklyReportsData[selectedWeekIndex]
  const comparisonWeek = weeklyReportsData[selectedWeekIndex + 1]

  return (
    <div className="flex flex-col gap-6 px-4 py-4">
      {/* Segmented tabs */}
      <div className="flex gap-1 rounded-full bg-muted p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 rounded-full py-2 text-sm font-medium transition-all",
              activeTab === tab
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <>
          {/* Orbital mood ring */}
          <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="flex flex-col items-center gap-4 py-8">
              <p className="text-sm text-muted-foreground">Daily Reflection</p>

              {/* Orbital visualization */}
              <div className="relative h-48 w-48">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border-4 border-dashed border-primary/20" />

                {/* Orbiting emojis */}
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 text-2xl">
                  <span className="block animate-bounce">😊</span>
                </div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-2xl">
                  <span className="block">😢</span>
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-2xl">
                  <span className="block">😴</span>
                </div>
                <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl">
                  <span className="block">😠</span>
                </div>

                {/* Center circle */}
                <div className="absolute inset-8 flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-secondary/20">
                  <span className="text-4xl">😌</span>
                  <p className="mt-1 text-lg font-semibold text-foreground">{todayMood}</p>
                  <p className="text-xs text-muted-foreground">{"Today's Mood"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Tags Chart */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <p className="mb-4 font-semibold text-foreground">Most Used Tags</p>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topTagsData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis
                      type="category"
                      dataKey="tag"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                      tickFormatter={(value) => `#${value}`}
                      width={70}
                    />
                    <Bar
                      dataKey="count"
                      fill="var(--primary)"
                      radius={[0, 4, 4, 0]}
                      barSize={20}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {activeTab === "Patterns" && (
        <>
          {/* KPI cards horizontal scroll */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <Card className="min-w-[120px] border-border/50">
              <CardContent className="p-3 text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Brain className="h-5 w-5 text-primary" />
                </div>
                <p className="text-lg font-bold text-foreground">6.4</p>
                <p className="text-xs text-muted-foreground">Avg Mood</p>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-green-500">
                  <TrendingUp className="h-3 w-3" /> +8%
                </p>
              </CardContent>
            </Card>

            <Card className="min-w-[120px] border-border/50">
              <CardContent className="p-3 text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10">
                  <Moon className="h-5 w-5 text-secondary" />
                </div>
                <p className="text-lg font-bold text-foreground">7.2h</p>
                <p className="text-xs text-muted-foreground">Avg Sleep</p>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-green-500">
                  <TrendingUp className="h-3 w-3" /> +5%
                </p>
              </CardContent>
            </Card>

            <Card className="min-w-[120px] border-border/50">
              <CardContent className="p-3 text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-accent/20">
                  <Footprints className="h-5 w-5 text-accent" />
                </div>
                <p className="text-lg font-bold text-foreground">8.2K</p>
                <p className="text-xs text-muted-foreground">Avg Steps</p>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-green-500">
                  <TrendingUp className="h-3 w-3" /> +12%
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sleep Hours Chart */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="mb-4 flex items-center gap-2">
                <Moon className="h-4 w-4 text-secondary" />
                <p className="font-semibold text-foreground">Sleep Hours</p>
                <span className="ml-auto rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">7 Days</span>
              </div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sleepData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                    <YAxis hide domain={[0, 10]} />
                    <Bar dataKey="hours" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Screen Time Chart */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="mb-4 flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-orange-500" />
                <p className="font-semibold text-foreground">Screen Time</p>
                <span className="ml-auto rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">7 Days</span>
              </div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={screenTimeData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                    <YAxis hide domain={[0, 10]} />
                    <Bar dataKey="hours" fill="#f97316" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Steps Chart */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="mb-4 flex items-center gap-2">
                <Footprints className="h-4 w-4 text-accent" />
                <p className="font-semibold text-foreground">Steps Walked</p>
                <span className="ml-auto rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">7 Days</span>
              </div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stepsData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                    <YAxis hide domain={[0, 15000]} />
                    <Bar dataKey="steps" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Mood Trend Chart */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-primary" />
                  <p className="font-semibold text-foreground">Mood Trend</p>
                </div>
                <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">7 Days</span>
              </div>
              <div className="h-36">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={journalMoodData} margin={{ left: 10, right: 10 }}>
                    <XAxis 
                      dataKey="day" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                      interval={0}
                      padding={{ left: 10, right: 10 }}
                    />
                    <YAxis hide domain={[0, 10]} />
                    <Line type="monotone" dataKey="mood" stroke="var(--primary)" strokeWidth={2.5} dot={{ r: 4, fill: "var(--primary)", strokeWidth: 0 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* 30 Day Mood Heatmap */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <p className="mb-4 font-semibold text-foreground">30 Day Mood Heatmap</p>
              <div className="grid grid-cols-7 gap-1.5">
                {moodHeatmapData.map((mood, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-sm"
                    style={{ backgroundColor: moodColors[mood as keyof typeof moodColors] }}
                    title={`Day ${index + 1}: ${mood}`}
                  />
                ))}
              </div>
              {/* Legend */}
              <div className="mt-4 flex flex-wrap gap-3">
                {Object.entries(moodColors).map(([mood, color]) => (
                  <div key={mood} className="flex items-center gap-1.5">
                    <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: color }} />
                    <span className="text-xs capitalize text-muted-foreground">{mood}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {activeTab === "Reports" && (
        <>
          {/* Week Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              <p className="font-semibold text-foreground">Weekly Reports</p>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setSelectedWeekIndex((prev) => prev + 1)}
                disabled={!canGoPrev}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="min-w-[80px] text-center text-sm text-muted-foreground">
                {selectedWeek?.dateRange}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setSelectedWeekIndex((prev) => prev - 1)}
                disabled={!canGoNext}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Selected Week Card */}
          <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-semibold text-foreground">{selectedWeek?.label}</p>
                <span className="text-xs text-muted-foreground">{selectedWeek?.dateRange}</span>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {selectedWeek?.summary}
              </p>
              <div className="flex gap-3">
                <div className="flex-1 rounded-lg bg-card p-3 text-center">
                  <p className="text-lg font-bold text-foreground">{selectedWeek?.avgMood}</p>
                  <p className="text-xs text-muted-foreground">Avg Mood</p>
                </div>
                <div className="flex-1 rounded-lg bg-card p-3 text-center">
                  <p className="text-lg font-bold text-foreground">{selectedWeek?.entries}</p>
                  <p className="text-xs text-muted-foreground">Entries</p>
                </div>
                <div className="flex-1 rounded-lg bg-card p-3 text-center">
                  <p className="text-lg font-bold text-foreground">{selectedWeek?.bestDay}</p>
                  <p className="text-xs text-muted-foreground">Best Day</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comparison Week Card */}
          {comparisonWeek && (
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-semibold text-foreground">{comparisonWeek.label}</p>
                  <span className="text-xs text-muted-foreground">{comparisonWeek.dateRange}</span>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {comparisonWeek.summary}
                </p>
                <div className="flex gap-3">
                  <div className="flex-1 rounded-lg bg-muted p-3 text-center">
                    <p className="text-lg font-bold text-foreground">{comparisonWeek.avgMood}</p>
                    <p className="text-xs text-muted-foreground">Avg Mood</p>
                  </div>
                  <div className="flex-1 rounded-lg bg-muted p-3 text-center">
                    <p className="text-lg font-bold text-foreground">{comparisonWeek.entries}</p>
                    <p className="text-xs text-muted-foreground">Entries</p>
                  </div>
                  <div className="flex-1 rounded-lg bg-muted p-3 text-center">
                    <p className="text-lg font-bold text-foreground">{comparisonWeek.bestDay}</p>
                    <p className="text-xs text-muted-foreground">Best Day</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Insight cards */}
          <div className="space-y-3">
            <p className="font-semibold text-foreground">Insights</p>
            <Card className="border-l-4 border-l-primary border-border/50">
              <CardContent className="p-4">
                <p className="text-sm text-foreground">
                  Your mood tends to be <span className="font-semibold text-primary">15% higher</span>{" "}
                  on days when you get 7+ hours of sleep.
                </p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-secondary border-border/50">
              <CardContent className="p-4">
                <p className="text-sm text-foreground">
                  Morning journaling correlates with{" "}
                  <span className="font-semibold text-secondary">more positive</span> daily
                  reflections.
                </p>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
