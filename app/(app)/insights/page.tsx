"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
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
import { TrendingUp, TrendingDown, Moon, Footprints, Brain } from "lucide-react"

const weeklyMoodData = [
  { day: "Mon", mood: 6 },
  { day: "Tue", mood: 5 },
  { day: "Wed", mood: 7 },
  { day: "Thu", mood: 6 },
  { day: "Fri", mood: 8 },
  { day: "Sat", mood: 9 },
  { day: "Sun", mood: 7 },
]

const moodDistribution = [
  { name: "Calm", value: 35, color: "var(--mood-calm)" },
  { name: "Energetic", value: 25, color: "var(--mood-energetic)" },
  { name: "Low", value: 20, color: "var(--mood-low)" },
  { name: "Stressed", value: 15, color: "var(--mood-stressed)" },
]

const beatSummary = [
  { label: "High Mental Activity", value: 78, color: "bg-primary" },
  { label: "Physical Wellness", value: 65, color: "bg-secondary" },
  { label: "Emotional Balance", value: 82, color: "bg-accent" },
]

const tabs = ["Overview", "Patterns", "Reports"]

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState("Overview")
  const todayMood = "Good"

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

          {/* Beat Summary */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <p className="mb-4 font-semibold text-foreground">Beat Summary</p>
              <div className="space-y-4">
                {beatSummary.map((item) => (
                  <div key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium text-foreground">{item.value}%</span>
                    </div>
                    <Progress value={item.value} className={cn("h-2", item.color)} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Weekly mini chart */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <p className="mb-4 font-semibold text-foreground">This Week</p>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyMoodData}>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                    />
                    <YAxis hide domain={[0, 10]} />
                    <Bar
                      dataKey="mood"
                      fill="var(--primary)"
                      radius={[4, 4, 0, 0]}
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

          {/* Mood distribution donut */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <p className="mb-4 font-semibold text-foreground">Mood Distribution</p>
              <div className="flex items-center gap-6">
                <div className="relative h-32 w-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={moodDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={55}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {moodDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-xl font-bold text-foreground">35%</p>
                    <p className="text-xs text-muted-foreground">Calm</p>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex flex-col gap-2">
                  {moodDistribution.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-muted-foreground">{item.name}</span>
                      <span className="ml-auto text-sm font-medium text-foreground">
                        {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trend line chart */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-semibold text-foreground">Mood Trend</p>
                <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                  Weekly
                </span>
              </div>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyMoodData}>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                    />
                    <YAxis hide domain={[0, 10]} />
                    <Line
                      type="monotone"
                      dataKey="mood"
                      stroke="var(--primary)"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "var(--primary)" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {activeTab === "Reports" && (
        <>
          {/* Weekly report cards */}
          <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-semibold text-foreground">This Week</p>
                <span className="text-xs text-muted-foreground">Mar 8-14</span>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                Your overall mood has been{" "}
                <span className="font-medium text-primary">stable and positive</span> this
                week. You showed the most energy on Saturday.
              </p>
              <div className="flex gap-3">
                <div className="flex-1 rounded-lg bg-card p-3 text-center">
                  <p className="text-lg font-bold text-foreground">6.8</p>
                  <p className="text-xs text-muted-foreground">Avg Mood</p>
                </div>
                <div className="flex-1 rounded-lg bg-card p-3 text-center">
                  <p className="text-lg font-bold text-foreground">5</p>
                  <p className="text-xs text-muted-foreground">Entries</p>
                </div>
                <div className="flex-1 rounded-lg bg-card p-3 text-center">
                  <p className="text-lg font-bold text-foreground">Sat</p>
                  <p className="text-xs text-muted-foreground">Best Day</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-semibold text-foreground">Last Week</p>
                <span className="text-xs text-muted-foreground">Mar 1-7</span>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                You experienced some <span className="font-medium text-[var(--mood-stressed)]">stress</span>{" "}
                mid-week but recovered well by the weekend.
              </p>
              <div className="flex gap-3">
                <div className="flex-1 rounded-lg bg-muted p-3 text-center">
                  <p className="text-lg font-bold text-foreground">5.9</p>
                  <p className="text-xs text-muted-foreground">Avg Mood</p>
                </div>
                <div className="flex-1 rounded-lg bg-muted p-3 text-center">
                  <p className="text-lg font-bold text-foreground">4</p>
                  <p className="text-xs text-muted-foreground">Entries</p>
                </div>
                <div className="flex-1 rounded-lg bg-muted p-3 text-center">
                  <p className="text-lg font-bold text-foreground">Sun</p>
                  <p className="text-xs text-muted-foreground">Best Day</p>
                </div>
              </div>
            </CardContent>
          </Card>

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
