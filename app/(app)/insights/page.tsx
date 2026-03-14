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
import { TrendingUp, TrendingDown, Moon, Footprints, Brain, Smartphone, ChevronLeft, ChevronRight, Calendar, Download, Lightbulb } from "lucide-react"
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

// Trend-based insights from historical data
const trendInsights = [
  {
    id: 1,
    trend: "up",
    title: "Mood Improvement",
    description: "Your average mood has improved by 15% over the past 8 weeks. You show consistent growth in emotional wellbeing.",
    color: "primary",
  },
  {
    id: 2,
    trend: "up",
    title: "Sleep & Mood Correlation",
    description: "On days with 7+ hours of sleep, your mood scores are 20% higher. Prioritizing rest is benefiting your mental health.",
    color: "secondary",
  },
  {
    id: 3,
    trend: "neutral",
    title: "Weekend Pattern",
    description: "Saturdays and Sundays account for 60% of your best mood days. Consider bringing weekend habits into your weekdays.",
    color: "accent",
  },
  {
    id: 4,
    trend: "down",
    title: "Mid-week Dip",
    description: "Wednesdays show a consistent 12% lower mood than other days. Consider adding self-care activities mid-week.",
    color: "orange",
  },
]

const tabs = ["Overview", "Patterns", "Reports"]

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState("Overview")
  const [selectedWeekIndex, setSelectedWeekIndex] = useState(0)
  const [isDownloading, setIsDownloading] = useState(false)
  const todayMood = "Good"

  const canGoNext = selectedWeekIndex > 0
  const canGoPrev = selectedWeekIndex < weeklyReportsData.length - 1
  const selectedWeek = weeklyReportsData[selectedWeekIndex]
  const comparisonWeek = weeklyReportsData[selectedWeekIndex + 1]

  const handleDownloadPDF = async () => {
    setIsDownloading(true)
    
    // Dynamic import jspdf
    const { jsPDF } = await import("jspdf")
    const doc = new jsPDF()
    
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    let yPos = 20
    
    const userName = "John Doe"
    
    // Helper function to check and add new page if needed
    const checkPageBreak = (requiredSpace: number) => {
      if (yPos + requiredSpace > pageHeight - 30) {
        doc.addPage()
        yPos = 20
        return true
      }
      return false
    }
    
    // Helper function to draw a simple bar chart
    const drawBarChart = (data: { label: string; value: number; maxValue: number }[], startX: number, startY: number, barWidth: number, barHeight: number, color: string) => {
      data.forEach((item, index) => {
        const barLength = (item.value / item.maxValue) * barWidth
        doc.setFillColor(color)
        doc.rect(startX, startY + (index * (barHeight + 3)), barLength, barHeight, "F")
        doc.setFontSize(8)
        doc.setTextColor(80)
        doc.text(item.label, startX - 25, startY + (index * (barHeight + 3)) + barHeight - 1)
        doc.text(item.value.toString(), startX + barLength + 3, startY + (index * (barHeight + 3)) + barHeight - 1)
      })
    }
    
    // Header
    doc.setFontSize(24)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text("Mental Wellness Insights Report", pageWidth / 2, yPos, { align: "center" })
    yPos += 12
    
    // User name
    doc.setFontSize(14)
    doc.setFont("helvetica", "normal")
    doc.setTextColor(80)
    doc.text(`Prepared for: ${userName}`, pageWidth / 2, yPos, { align: "center" })
    yPos += 8
    
    doc.setFontSize(10)
    doc.setTextColor(120)
    doc.text(`Generated on ${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`, pageWidth / 2, yPos, { align: "center" })
    yPos += 12
    
    // Divider line
    doc.setDrawColor(200)
    doc.setLineWidth(0.5)
    doc.line(20, yPos, pageWidth - 20, yPos)
    yPos += 15
    
    // Overview Section with visual elements
    doc.setTextColor(40)
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("Overview", 20, yPos)
    yPos += 12
    
    // Today's mood card
    doc.setFillColor(245, 247, 250)
    doc.roundedRect(20, yPos - 3, 50, 20, 3, 3, "F")
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    doc.setTextColor(100)
    doc.text("Today's Mood", 25, yPos + 4)
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text(todayMood, 25, yPos + 13)
    yPos += 25
    
    // Tags section with visual bar chart
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text("Most Used Tags", 20, yPos)
    yPos += 8
    
    const maxTagCount = Math.max(...topTagsData.map(t => t.count))
    const tagChartData = topTagsData.map(tag => ({
      label: `#${tag.tag}`,
      value: tag.count,
      maxValue: maxTagCount
    }))
    drawBarChart(tagChartData, 50, yPos, 100, 6, "#6366f1")
    yPos += (topTagsData.length * 9) + 15
    
    // Weekly Summary Section - Only current week and last week
    checkPageBreak(80)
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text("Weekly Summary", 20, yPos)
    yPos += 12
    
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    
    // Only include This Week (index 0) and Last Week (index 1)
    const recentWeeks = weeklyReportsData.slice(0, 2)
    recentWeeks.forEach((week) => {
      checkPageBreak(35)
      
      // Week header with background
      doc.setFillColor(248, 250, 252)
      doc.roundedRect(20, yPos - 4, pageWidth - 40, 14, 2, 2, "F")
      
      doc.setFont("helvetica", "bold")
      doc.setTextColor(40)
      doc.text(`${week.label} (${week.dateRange})`, 25, yPos + 4)
      yPos += 14
      
      // Stats row
      doc.setFont("helvetica", "normal")
      doc.setTextColor(80)
      doc.text(`Avg Mood: ${week.avgMood}`, 25, yPos)
      doc.text(`Entries: ${week.entries}`, 75, yPos)
      doc.text(`Best Day: ${week.bestDay}`, 120, yPos)
      yPos += 7
      
      // Summary
      doc.setTextColor(100)
      const summaryLines = doc.splitTextToSize(week.summary, pageWidth - 50)
      summaryLines.forEach((line: string) => {
        doc.text(line, 25, yPos)
        yPos += 5
      })
      yPos += 8
    })
    
    // Key Insights & Trends Section - Always start on new area
    checkPageBreak(100)
    yPos += 5
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text("Key Insights & Trends", 20, yPos)
    yPos += 12
    
    const trendIcons = {
      up: "+",
      down: "-",
      neutral: "="
    }
    
    const trendColors: Record<string, string> = {
      up: "#22c55e",
      down: "#ef4444",
      neutral: "#6b7280"
    }
    
    doc.setFontSize(10)
    trendInsights.forEach((insight, index) => {
      checkPageBreak(30)
      
      // Insight card with background
      doc.setFillColor(250, 251, 252)
      doc.roundedRect(20, yPos - 3, pageWidth - 40, 25, 3, 3, "F")
      
      // Trend indicator circle
      const trendColor = trendColors[insight.trend] || "#6b7280"
      doc.setFillColor(trendColor)
      doc.circle(28, yPos + 6, 4, "F")
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(8)
      doc.setFont("helvetica", "bold")
      doc.text(trendIcons[insight.trend as keyof typeof trendIcons], 26, yPos + 8)
      
      // Title
      doc.setFontSize(11)
      doc.setFont("helvetica", "bold")
      doc.setTextColor(40)
      doc.text(`${index + 1}. ${insight.title}`, 38, yPos + 5)
      
      // Description
      doc.setFont("helvetica", "normal")
      doc.setFontSize(9)
      doc.setTextColor(80)
      const insightLines = doc.splitTextToSize(insight.description, pageWidth - 65)
      insightLines.forEach((line: string, lineIndex: number) => {
        doc.text(line, 38, yPos + 12 + (lineIndex * 4))
      })
      yPos += 30
    })
    
    // Behavioral Patterns Summary
    checkPageBreak(60)
    yPos += 10
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text("Behavioral Patterns (7-Day Avg)", 20, yPos)
    yPos += 12
    
    // Sleep data mini chart
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("Sleep Hours", 20, yPos)
    yPos += 6
    const avgSleep = (sleepData.reduce((sum, d) => sum + d.hours, 0) / sleepData.length).toFixed(1)
    doc.setFont("helvetica", "normal")
    doc.setTextColor(80)
    sleepData.forEach((d, i) => {
      const barHeight = (d.hours / 10) * 20
      doc.setFillColor("#818cf8")
      doc.rect(25 + (i * 22), yPos + 20 - barHeight, 15, barHeight, "F")
      doc.setFontSize(7)
      doc.setTextColor(100)
      doc.text(d.day, 27 + (i * 22), yPos + 25)
    })
    doc.setFontSize(9)
    doc.setTextColor(60)
    doc.text(`Avg: ${avgSleep}h`, 180, yPos + 10)
    yPos += 35
    
    // Screen Time mini chart
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text("Screen Time", 20, yPos)
    yPos += 6
    const avgScreenTime = (screenTimeData.reduce((sum, d) => sum + d.hours, 0) / screenTimeData.length).toFixed(1)
    doc.setFont("helvetica", "normal")
    screenTimeData.forEach((d, i) => {
      const barHeight = (d.hours / 10) * 20
      doc.setFillColor("#f97316")
      doc.rect(25 + (i * 22), yPos + 20 - barHeight, 15, barHeight, "F")
      doc.setFontSize(7)
      doc.setTextColor(100)
      doc.text(d.day, 27 + (i * 22), yPos + 25)
    })
    doc.setFontSize(9)
    doc.setTextColor(60)
    doc.text(`Avg: ${avgScreenTime}h`, 180, yPos + 10)
    yPos += 35
    
    // Steps mini chart
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text("Daily Steps", 20, yPos)
    yPos += 6
    const avgSteps = Math.round(stepsData.reduce((sum, d) => sum + d.steps, 0) / stepsData.length)
    doc.setFont("helvetica", "normal")
    stepsData.forEach((d, i) => {
      const barHeight = (d.steps / 15000) * 20
      doc.setFillColor("#22c55e")
      doc.rect(25 + (i * 22), yPos + 20 - barHeight, 15, barHeight, "F")
      doc.setFontSize(7)
      doc.setTextColor(100)
      doc.text(d.day, 27 + (i * 22), yPos + 25)
    })
    doc.setFontSize(9)
    doc.setTextColor(60)
    doc.text(`Avg: ${avgSteps.toLocaleString()}`, 180, yPos + 10)
    yPos += 35
    
    // Mood Distribution
    checkPageBreak(50)
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(40)
    doc.text("Mood Distribution", 20, yPos)
    yPos += 10
    
    moodDistribution.forEach((mood, i) => {
      const barWidth = (mood.value / 100) * 120
      const colors: Record<string, string> = {
        "Calm": "#60a5fa",
        "Energetic": "#4ade80",
        "Low": "#f97316",
        "Stressed": "#ef4444"
      }
      doc.setFillColor(colors[mood.name] || "#6b7280")
      doc.rect(60, yPos + (i * 10), barWidth, 7, "F")
      doc.setFontSize(8)
      doc.setTextColor(80)
      doc.text(mood.name, 25, yPos + (i * 10) + 5)
      doc.text(`${mood.value}%`, 60 + barWidth + 5, yPos + (i * 10) + 5)
    })
    
    // Footer on last page
    const finalY = pageHeight - 20
    doc.setFontSize(9)
    doc.setTextColor(150)
    doc.text("This report is generated from your personal wellness data. Keep journaling for more accurate insights.", pageWidth / 2, finalY, { align: "center" })
    doc.setFontSize(8)
    doc.text("The Silent Spiral - Your Mental Wellness Companion", pageWidth / 2, finalY + 6, { align: "center" })
    
    // Save
    doc.save(`${userName.replace(/\s+/g, "-").toLowerCase()}-wellness-report.pdf`)
    setIsDownloading(false)
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-4">
      {/* Header with Download */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground">Insights</h1>
        <Button
          variant="outline"
          size="sm"
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          {isDownloading ? "Generating..." : "Download PDF"}
        </Button>
      </div>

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

          {/* Trend-based Insights */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" />
              <p className="font-semibold text-foreground">Trend Insights</p>
            </div>
            {trendInsights.map((insight) => (
              <Card 
                key={insight.id} 
                className={cn(
                  "border-l-4 border-border/50",
                  insight.color === "primary" && "border-l-primary",
                  insight.color === "secondary" && "border-l-secondary",
                  insight.color === "accent" && "border-l-accent",
                  insight.color === "orange" && "border-l-orange-500"
                )}
              >
                <CardContent className="p-4">
                  <div className="mb-2 flex items-center gap-2">
                    {insight.trend === "up" && <TrendingUp className="h-4 w-4 text-green-500" />}
                    {insight.trend === "down" && <TrendingDown className="h-4 w-4 text-orange-500" />}
                    {insight.trend === "neutral" && <div className="h-4 w-4 rounded-full bg-muted-foreground/50" />}
                    <p className="text-sm font-medium text-foreground">{insight.title}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {insight.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
