"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Home, 
  BookOpen, 
  BarChart3, 
  Settings,
  MessageCircle,
  Bell
} from "lucide-react"

// Mobile Phone Frame Component
function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative w-[320px] h-[680px] bg-gradient-to-br from-[#8B7CF6] via-[#A594F9] to-[#6EC3F4] rounded-[40px] p-3 shadow-2xl ${className}`}>
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-10" />
      {/* Status Bar */}
      <div className="absolute top-2 left-8 right-8 flex justify-between items-center text-white text-xs z-20">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <span>5G</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-4 h-2 bg-white m-0.5 rounded-sm" />
          </div>
        </div>
      </div>
      {/* Screen Content */}
      <div className="w-full h-full bg-gradient-to-br from-[#8B7CF6]/90 via-[#A594F9]/90 to-[#6EC3F4]/80 rounded-[32px] overflow-hidden pt-8">
        {children}
      </div>
    </div>
  )
}

// Mood Emoji Component
function MoodEmoji({ 
  emoji, 
  isSelected = false, 
  size = "md",
  onClick 
}: { 
  emoji: string
  isSelected?: boolean
  size?: "sm" | "md" | "lg" | "xl"
  onClick?: () => void 
}) {
  const sizeClasses = {
    sm: "w-10 h-10 text-lg",
    md: "w-12 h-12 text-2xl",
    lg: "w-16 h-16 text-3xl",
    xl: "w-24 h-24 text-5xl"
  }
  
  return (
    <button
      onClick={onClick}
      className={`
        ${sizeClasses[size]} 
        rounded-full flex items-center justify-center transition-all duration-200
        ${isSelected 
          ? 'bg-white shadow-lg scale-110' 
          : 'bg-white/30 hover:bg-white/50'
        }
      `}
    >
      {emoji}
    </button>
  )
}

// Screen 1: Track Your Feelings
function TrackFeelingsScreen() {
  const [moodLevel, setMoodLevel] = useState(70)
  const moodLabel = moodLevel > 66 ? "Happy" : moodLevel > 33 ? "Neutral" : "Sad"
  const moodEmoji = moodLevel > 66 ? "😊" : moodLevel > 33 ? "😐" : "😢"
  
  return (
    <PhoneFrame>
      <div className="flex flex-col h-full px-6 py-4">
        {/* Header */}
        <div className="text-white mb-8">
          <h1 className="text-xl font-bold">Track Your Feelings</h1>
          <p className="text-white/70 text-sm">And Emotional Disturbances</p>
        </div>
        
        {/* Main Emoji Display */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="relative">
            {/* Vertical slider track */}
            <div className="absolute left-1/2 -translate-x-1/2 w-1 h-48 bg-white/20 rounded-full" />
            
            {/* Emoji container */}
            <div className="relative z-10 w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl">
              <span className="text-6xl">{moodEmoji}</span>
            </div>
            
            {/* Mood label */}
            <p className="text-center text-white text-lg font-medium mt-4">{moodLabel}</p>
          </div>
          
          {/* Slider */}
          <div className="mt-8 w-full max-w-[200px]">
            <input
              type="range"
              min="0"
              max="100"
              value={moodLevel}
              onChange={(e) => setMoodLevel(Number(e.target.value))}
              className="w-full h-2 bg-white/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg"
            />
          </div>
        </div>
        
        {/* FAB */}
        <div className="flex justify-center pb-4">
          <Button className="w-14 h-14 rounded-full bg-[#2D2D3A] hover:bg-[#3D3D4A] shadow-lg">
            <span className="text-2xl">+</span>
          </Button>
        </div>
      </div>
    </PhoneFrame>
  )
}

// Screen 2: Home Dashboard
function HomeDashboardScreen() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const moods = ["😐", "😊", "😢", "😴", "😠"]
  
  return (
    <PhoneFrame>
      <div className="flex flex-col h-full px-5 py-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👋</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-white" />
            </button>
            <button className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
              <Bell className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
        
        {/* Greeting */}
        <div className="text-white mb-4">
          <h1 className="text-xl font-bold">Hello John!</h1>
          <p className="text-white/70">How <span className="italic">Feeling</span> right now?</p>
        </div>
        
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <Input 
            placeholder="Search" 
            className="bg-white/20 border-0 text-white placeholder:text-white/50 pl-10 rounded-full"
          />
        </div>
        
        {/* Mood Selector */}
        <div className="flex justify-between mb-6">
          {moods.map((emoji) => (
            <MoodEmoji
              key={emoji}
              emoji={emoji}
              isSelected={selectedMood === emoji}
              onClick={() => setSelectedMood(emoji)}
            />
          ))}
        </div>
        
        {/* Today's Reflection */}
        <div className="mb-4">
          <h3 className="text-white font-medium mb-3">Today&apos;s Reflection</h3>
          <Card className="bg-white/20 border-0 backdrop-blur-sm">
            <CardContent className="p-3">
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-[#8B7CF6] rounded-lg flex items-center justify-center">
                  <span className="text-xl">😮</span>
                </div>
                <div className="flex-1">
                  <p className="text-white/70 text-xs">Aiysh</p>
                  <p className="text-white font-medium text-sm">Why Do I Still Feel Tired After Sleeping All Night?</p>
                  <p className="text-white/50 text-xs mt-1">5 minutes . 678 views</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Bottom Nav */}
        <div className="mt-auto">
          <div className="flex justify-between items-center bg-white/20 rounded-full px-6 py-3">
            <button className="flex flex-col items-center gap-1 text-white">
              <Home className="w-5 h-5" />
            </button>
            <button className="flex flex-col items-center gap-1 text-white/50">
              <BookOpen className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 -mt-6 bg-[#8B7CF6] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">+</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-white/50">
              <BarChart3 className="w-5 h-5" />
            </button>
            <button className="flex flex-col items-center gap-1 text-white/50">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  )
}

// Screen 3: Daily Reflection
function DailyReflectionScreen() {
  const orbitingEmojis = ["😊", "😢", "😮", "😴", "😠"]
  
  return (
    <PhoneFrame>
      <div className="flex flex-col h-full px-5 py-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-bold">Daily Reflection</h2>
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-white" />
            </button>
            <button className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
              <Bell className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
        
        {/* Circular Mood Visualization */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative w-56 h-56">
            {/* Outer ring */}
            <div className="absolute inset-0 border-4 border-white/20 rounded-full" />
            
            {/* Orbiting emojis */}
            {orbitingEmojis.map((emoji, index) => {
              const angle = (index * 72 - 90) * (Math.PI / 180)
              const x = 50 + 45 * Math.cos(angle)
              const y = 50 + 45 * Math.sin(angle)
              return (
                <div
                  key={index}
                  className="absolute w-10 h-10 bg-white/30 rounded-full flex items-center justify-center text-xl"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {emoji}
                </div>
              )
            })}
            
            {/* Center mood */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-[#8B7CF6] rounded-full flex flex-col items-center justify-center shadow-xl">
                <span className="text-3xl">😊</span>
                <span className="text-white text-xs mt-1">Today&apos;s</span>
                <span className="text-white font-bold text-sm">Mood</span>
              </div>
            </div>
            
            {/* "Good" label */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white/30 px-4 py-1 rounded-full">
              <span className="text-white text-sm font-medium">Good</span>
            </div>
          </div>
        </div>
        
        {/* Beat Summary */}
        <div className="mb-4">
          <h3 className="text-white font-medium mb-3">Beat Summary</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-white/70 text-xs w-20">High Mental Activity</span>
              <div className="flex-1 h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#FFD599] rounded-full" style={{ width: '75%' }} />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-white/70 text-xs w-20">Medium Activity</span>
              <div className="flex-1 h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#F6B8A2] rounded-full" style={{ width: '55%' }} />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-white/70 text-xs w-20">Low Activity</span>
              <div className="flex-1 h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#8B7CF6] rounded-full" style={{ width: '30%' }} />
              </div>
            </div>
          </div>
        </div>
        
        {/* Weekly Mini Chart */}
        <div className="flex justify-between items-end h-16 bg-white/10 rounded-lg p-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
            <div key={day} className="flex flex-col items-center gap-1">
              <div 
                className="w-4 bg-white/50 rounded-t"
                style={{ height: `${[60, 45, 80, 55, 70, 40, 65][i]}%` }}
              />
              <span className="text-white/50 text-[8px]">{day}</span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  )
}

export default function MoodMobilePage() {
  return (
    <div className="min-h-screen bg-[#E8E9F5] py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-2xl font-bold text-foreground mb-8 text-center">
          Mood Journal Mobile App UI
        </h1>
        
        {/* Three Phone Screens */}
        <div className="flex flex-wrap justify-center gap-8">
          <div className="flex flex-col items-center gap-4">
            <TrackFeelingsScreen />
            <p className="text-sm text-muted-foreground">Track Feelings</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <HomeDashboardScreen />
            <p className="text-sm text-muted-foreground">Home Dashboard</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <DailyReflectionScreen />
            <p className="text-sm text-muted-foreground">Daily Reflection</p>
          </div>
        </div>
      </div>
    </div>
  )
}
