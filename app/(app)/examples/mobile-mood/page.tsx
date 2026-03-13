"use client"

import { useState } from "react"
import { Search, Bell, User, Home, BookOpen, BarChart3, Heart, MessageCircle, Calendar, Settings } from "lucide-react"

const emojis = [
  { id: "neutral", icon: "😐", label: "Neutral" },
  { id: "happy", icon: "😊", label: "Happy" },
  { id: "sad", icon: "😢", label: "Sad" },
  { id: "tired", icon: "😴", label: "Tired" },
  { id: "angry", icon: "😠", label: "Angry" },
]

const moodLevels = ["Awful", "Bad", "Okay", "Good", "Great"]

export default function MobileMoodJournal() {
  const [selectedMood, setSelectedMood] = useState("happy")
  const [moodLevel, setMoodLevel] = useState(3)

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E8E4FF] to-[#D4E4FF] flex items-start justify-center gap-6 p-8 overflow-x-auto">
      {/* Screen 1: Track Your Feelings */}
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#9B8BF4] to-[#7B9CF4] text-white">
          {/* Content */}
          <div className="flex-1 flex flex-col items-center justify-center px-6">
            <h1 className="text-xl font-semibold mb-1">Track Your Feelings</h1>
            <p className="text-sm text-white/70 mb-8">Find Emotional Equilibrium</p>

            {/* Large Mood Face */}
            <div className="relative mb-4">
              <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <div className="flex justify-center gap-4 mb-2">
                    <div className="w-4 h-4 bg-[#2D2D3A] rounded-full" />
                    <div className="w-4 h-4 bg-[#2D2D3A] rounded-full" />
                  </div>
                  <div className="w-12 h-6 border-b-4 border-[#2D2D3A] rounded-b-full mx-auto" />
                </div>
              </div>
              {/* Decorative H */}
              <div className="absolute -bottom-2 -left-4 w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center text-lg font-bold">
                H
              </div>
            </div>

            <p className="text-lg font-medium mb-8">{moodLevels[moodLevel]}</p>

            {/* Vertical Slider */}
            <div className="h-32 w-2 bg-white/30 rounded-full relative mb-8">
              <input
                type="range"
                min="0"
                max="4"
                value={moodLevel}
                onChange={(e) => setMoodLevel(parseInt(e.target.value))}
                className="absolute -left-4 w-10 h-32 opacity-0 cursor-pointer"
                style={{ writingMode: "vertical-lr", direction: "rtl" }}
              />
              <div
                className="absolute w-4 h-4 bg-white rounded-full -left-1 shadow-lg transition-all"
                style={{ top: `${(4 - moodLevel) * 25}%` }}
              />
            </div>
          </div>

          {/* FAB */}
          <div className="pb-8 flex justify-center">
            <button className="w-14 h-14 bg-[#2D2D3A] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl">+</span>
            </button>
          </div>
        </div>
      </PhoneFrame>

      {/* Screen 2: Home Dashboard */}
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#B8B4F8] to-[#A8C4F8]">
          {/* Header */}
          <div className="px-4 pt-4 pb-2 flex items-center justify-between">
            <span className="text-2xl">👋</span>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 bg-white/50 rounded-full flex items-center justify-center">
                <Bell className="w-4 h-4 text-[#2D2D3A]" />
              </button>
              <button className="w-8 h-8 bg-white/50 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-[#2D2D3A]" />
              </button>
            </div>
          </div>

          {/* Greeting */}
          <div className="px-4 pb-4">
            <h1 className="text-xl font-semibold text-[#2D2D3A]">Hello John!</h1>
            <p className="text-sm text-[#2D2D3A]/70">How are you <span className="text-primary font-medium">Feeling</span> right now?</p>
          </div>

          {/* Search */}
          <div className="px-4 pb-4">
            <div className="flex items-center gap-2 bg-white/60 rounded-full px-4 py-2">
              <Search className="w-4 h-4 text-[#2D2D3A]/50" />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent text-sm flex-1 outline-none placeholder:text-[#2D2D3A]/50"
              />
            </div>
          </div>

          {/* Emoji Row */}
          <div className="px-4 pb-4">
            <div className="flex justify-between">
              {emojis.map((emoji) => (
                <button
                  key={emoji.id}
                  onClick={() => setSelectedMood(emoji.id)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all ${
                    selectedMood === emoji.id
                      ? "bg-white shadow-lg scale-110"
                      : "bg-white/40"
                  }`}
                >
                  {emoji.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Section Title */}
          <div className="px-4 pb-2">
            <h2 className="text-sm font-semibold text-[#2D2D3A]">Today's Reflection</h2>
          </div>

          {/* Reflection Card */}
          <div className="px-4 flex-1">
            <div className="bg-white rounded-2xl p-3 shadow-sm">
              <div className="flex gap-3">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFB88C] to-[#FF6B6B] rounded-xl flex items-center justify-center">
                  <span className="text-white text-xs font-medium">Ayzen</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-[#2D2D3A] leading-tight">
                    Why Do I Still Feel Tired After Sleeping All Night?
                  </h3>
                  <p className="text-[10px] text-muted-foreground mt-1">5 minutes read</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Heart className="w-3 h-3" /> 245
                    </button>
                    <button className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <MessageCircle className="w-3 h-3" /> 18
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Nav */}
          <div className="px-4 py-3 pb-6">
            <div className="flex items-center justify-around bg-white/80 rounded-full py-2">
              <button className="flex flex-col items-center">
                <Home className="w-5 h-5 text-primary" />
              </button>
              <button className="flex flex-col items-center">
                <BookOpen className="w-5 h-5 text-[#2D2D3A]/40" />
              </button>
              <button className="w-10 h-10 bg-primary rounded-full flex items-center justify-center -mt-4">
                <span className="text-white text-xl">+</span>
              </button>
              <button className="flex flex-col items-center">
                <BarChart3 className="w-5 h-5 text-[#2D2D3A]/40" />
              </button>
              <button className="flex flex-col items-center">
                <User className="w-5 h-5 text-[#2D2D3A]/40" />
              </button>
            </div>
          </div>
        </div>
      </PhoneFrame>

      {/* Screen 3: Daily Reflection */}
      <PhoneFrame>
        <div className="h-full flex flex-col bg-gradient-to-b from-[#B8B4F8] to-[#A8C4F8]">
          {/* Header */}
          <div className="px-4 pt-4 pb-2 flex items-center justify-between">
            <h1 className="text-lg font-semibold text-[#2D2D3A]">Daily Reflection</h1>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 bg-white/50 rounded-full flex items-center justify-center">
                <Calendar className="w-4 h-4 text-[#2D2D3A]" />
              </button>
              <button className="w-8 h-8 bg-white/50 rounded-full flex items-center justify-center">
                <Settings className="w-4 h-4 text-[#2D2D3A]" />
              </button>
            </div>
          </div>

          {/* Orbital Mood Ring */}
          <div className="flex-1 flex items-center justify-center px-4">
            <div className="relative w-56 h-56">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border-4 border-[#8B7CF6]/30" />
              
              {/* Inner Circle */}
              <div className="absolute inset-8 bg-gradient-to-br from-[#8B7CF6] to-[#6B5CF6] rounded-full flex flex-col items-center justify-center text-white shadow-lg">
                <span className="text-xs opacity-80">Good</span>
                <span className="text-lg font-semibold">Today's</span>
                <span className="text-sm">Mood</span>
              </div>

              {/* Orbiting Emojis */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-lg">
                😊
              </div>
              <div className="absolute top-1/2 right-0 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-lg">
                😢
              </div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-lg">
                😠
              </div>
              <div className="absolute top-1/2 left-0 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-lg">
                😴
              </div>
            </div>
          </div>

          {/* Beat Summary */}
          <div className="px-4 pb-4">
            <h2 className="text-sm font-semibold text-[#2D2D3A] mb-3">Beat Summary</h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#2D2D3A]/70">High Mental Activity</span>
                </div>
                <div className="h-3 bg-white/50 rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-gradient-to-r from-[#FFB347] to-[#FFD700] rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#2D2D3A]/70">Medium Energy</span>
                </div>
                <div className="h-3 bg-white/50 rounded-full overflow-hidden">
                  <div className="h-full w-3/5 bg-gradient-to-r from-[#8B7CF6] to-[#A594F9] rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#2D2D3A]/70">Low Stress</span>
                </div>
                <div className="h-3 bg-white/50 rounded-full overflow-hidden">
                  <div className="h-full w-2/5 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Mini Week Chart */}
          <div className="px-4 pb-6">
            <div className="flex justify-between items-end gap-1">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                <div key={day} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full bg-white/60 rounded-t-sm"
                    style={{ height: `${20 + Math.random() * 30}px` }}
                  />
                  <span className="text-[8px] text-[#2D2D3A]/60">{day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  )
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-shrink-0 w-[280px] h-[580px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-8 border-[#2D2D3A]/10 relative">
      {/* Status Bar */}
      <div className="absolute top-0 left-0 right-0 h-10 bg-transparent z-10 flex items-center justify-between px-6 pt-1">
        <span className="text-[10px] font-medium text-[#2D2D3A]">9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-3 h-1.5 rounded-sm bg-[#2D2D3A]/60" />
          <div className="w-3 h-1.5 rounded-sm bg-[#2D2D3A]/60" />
          <div className="w-5 h-2 rounded-sm bg-[#2D2D3A]/60" />
        </div>
      </div>

      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#2D2D3A] rounded-b-2xl z-20" />

      {/* Content */}
      <div className="h-full pt-10">
        {children}
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#2D2D3A]/30 rounded-full z-20" />
    </div>
  )
}
