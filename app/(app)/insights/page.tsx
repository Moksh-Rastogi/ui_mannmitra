"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts"
import { MoodHeatmapExtended } from "@/components/insights/mood-heatmap-extended"
import { WeeklyReportCard } from "@/components/insights/weekly-report-card"
import { TrendIndicator } from "@/components/insights/trend-indicator"
import { TrendingUp, TrendingDown, Moon, Smartphone, Footprints, Brain } from "lucide-react"

// Extended mood data for longer trends
const monthlyMoodData = [
  { week: "Week 1", avgMood: 5.5, journalEntries: 5 },
  { week: "Week 2", avgMood: 6.2, journalEntries: 6 },
  { week: "Week 3", avgMood: 5.8, journalEntries: 4 },
  { week: "Week 4", avgMood: 7.1, journalEntries: 7 },
]

const behaviorCorrelationData = [
  { factor: "Sleep 7+ hrs", impact: 85 },
  { factor: "Low screen time", impact: 72 },
  { factor: "8K+ steps", impact: 68 },
  { factor: "Morning journal", impact: 61 },
]

const moodDistribution = [
  { name: "Calm", value: 35, color: "var(--mood-calm)" },
  { name: "Energetic", value: 25, color: "var(--mood-energetic)" },
  { name: "Low", value: 20, color: "var(--mood-low)" },
  { name: "Stressed", value: 15, color: "var(--mood-stressed)" },
  { name: "Neutral", value: 5, color: "var(--muted)" },
]

const weeklyBehaviorData = [
  { day: "Mon", sleep: 7, screenTime: 4, steps: 8000 },
  { day: "Tue", sleep: 6.5, screenTime: 5, steps: 6500 },
  { day: "Wed", sleep: 8, screenTime: 3, steps: 10000 },
  { day: "Thu", sleep: 6, screenTime: 6, steps: 5000 },
  { day: "Fri", sleep: 7.5, screenTime: 4.5, steps: 7500 },
  { day: "Sat", sleep: 9, screenTime: 2, steps: 12000 },
  { day: "Sun", sleep: 8.5, screenTime: 3, steps: 9000 },
]

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border/50 bg-card p-3 shadow-lg">
        <p className="mb-2 text-sm font-medium text-foreground">{label}</p>
        <div className="space-y-1 text-sm text-muted-foreground">
          {payload.map((entry) => (
            <p key={entry.name}>
              {entry.name}: <span className="font-medium" style={{ color: entry.color }}>{entry.value}</span>
            </p>
          ))}
        </div>
      </div>
    )
  }
  return null
}

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Insights</h1>
        <p className="mt-1 text-muted-foreground">Gentle patterns and observations from your reflections</p>
      </div>

      {/* Quick stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/50 shadow-sm">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">6.4</p>
              <p className="text-sm text-muted-foreground">Avg Mood Score</p>
            </div>
            <TrendIndicator value={8} className="ml-auto" />
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10">
              <Moon className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">7.2h</p>
              <p className="text-sm text-muted-foreground">Avg Sleep</p>
            </div>
            <TrendIndicator value={5} className="ml-auto" />
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--mood-stressed)]/10">
              <Smartphone className="h-6 w-6 text-[var(--mood-stressed)]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">4.5h</p>
              <p className="text-sm text-muted-foreground">Screen Time</p>
            </div>
            <TrendIndicator value={-3} className="ml-auto" />
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
              <Footprints className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">8.2K</p>
              <p className="text-sm text-muted-foreground">Avg Steps</p>
            </div>
            <TrendIndicator value={12} className="ml-auto" />
          </CardContent>
        </Card>
      </div>

      {/* Main content tabs */}
      <Tabs defaultValue="emotional" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-none lg:flex">
          <TabsTrigger value="emotional">Emotional Patterns</TabsTrigger>
          <TabsTrigger value="behavioral">Behavioral Analytics</TabsTrigger>
          <TabsTrigger value="reports">Weekly Reports</TabsTrigger>
        </TabsList>

        {/* Emotional Patterns Tab */}
        <TabsContent value="emotional" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Monthly mood trend */}
            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Monthly Mood Trend</CardTitle>
                <CardDescription>Your average mood over the past 4 weeks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyMoodData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
                      <XAxis dataKey="week" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                      <YAxis domain={[0, 10]} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="avgMood"
                        name="Average Mood"
                        stroke="var(--primary)"
                        strokeWidth={3}
                        fill="url(#moodGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Mood distribution pie chart */}
            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Mood Distribution</CardTitle>
                <CardDescription>How your emotions have been distributed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={moodDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {moodDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => [`${value}%`, '']}
                        contentStyle={{
                          background: 'var(--card)',
                          border: '1px solid var(--border)',
                          borderRadius: '8px',
                        }}
                      />
                      <Legend 
                        verticalAlign="bottom"
                        formatter={(value) => <span className="text-sm text-muted-foreground">{value}</span>}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Extended heatmap */}
          <MoodHeatmapExtended />
        </TabsContent>

        {/* Behavioral Analytics Tab */}
        <TabsContent value="behavioral" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Behavior correlation */}
            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Mood Influencers</CardTitle>
                <CardDescription>Factors that may positively affect your mood</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                      data={behaviorCorrelationData} 
                      layout="vertical"
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
                      <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                      <YAxis 
                        dataKey="factor" 
                        type="category" 
                        width={100}
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      />
                      <Tooltip 
                        formatter={(value: number) => [`${value}% correlation`, '']}
                        contentStyle={{
                          background: 'var(--card)',
                          border: '1px solid var(--border)',
                          borderRadius: '8px',
                        }}
                      />
                      <Bar 
                        dataKey="impact" 
                        fill="var(--secondary)"
                        radius={[0, 4, 4, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Weekly behavior patterns */}
            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Weekly Behavior Patterns</CardTitle>
                <CardDescription>Your habits throughout the week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyBehaviorData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
                      <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                      <YAxis tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        verticalAlign="top"
                        formatter={(value) => <span className="text-sm text-muted-foreground">{value}</span>}
                      />
                      <Line
                        type="monotone"
                        dataKey="sleep"
                        name="Sleep (hrs)"
                        stroke="var(--primary)"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="screenTime"
                        name="Screen (hrs)"
                        stroke="var(--mood-stressed)"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Insight cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border/50 bg-gradient-to-br from-card to-primary/5 shadow-sm">
              <CardContent className="p-4">
                <p className="text-sm leading-relaxed text-foreground">
                  Your mood tends to be <span className="font-semibold text-primary">15% higher</span> on 
                  days when you get 7+ hours of sleep.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-gradient-to-br from-card to-secondary/5 shadow-sm">
              <CardContent className="p-4">
                <p className="text-sm leading-relaxed text-foreground">
                  Weekends show <span className="font-semibold text-secondary">better mood patterns</span> — 
                  you might benefit from more rest during weekdays.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-gradient-to-br from-card to-accent/10 shadow-sm">
              <CardContent className="p-4">
                <p className="text-sm leading-relaxed text-foreground">
                  Morning journaling sessions correlate with <span className="font-semibold text-accent">more positive</span> daily 
                  reflections overall.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Weekly Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <WeeklyReportCard />
        </TabsContent>
      </Tabs>
    </div>
  )
}
