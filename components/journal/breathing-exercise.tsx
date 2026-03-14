"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface BreathingExerciseProps {
  onDone: () => void
}

type BreathingPhase = "breathe-in" | "breathe-out"

const BREATHE_IN_DURATION = 4000 // 4 seconds
const BREATHE_OUT_DURATION = 4000 // 4 seconds

export function BreathingExercise({ onDone }: BreathingExerciseProps) {
  const [phase, setPhase] = useState<BreathingPhase>("breathe-in")
  const [cycleCount, setCycleCount] = useState(0)
  const [isActive, setIsActive] = useState(true)

  const handlePhaseChange = useCallback(() => {
    if (!isActive) return

    if (phase === "breathe-in") {
      setPhase("breathe-out")
    } else {
      setPhase("breathe-in")
      setCycleCount((prev) => prev + 1)
    }
  }, [phase, isActive])

  useEffect(() => {
    if (!isActive) return

    const duration = phase === "breathe-in" ? BREATHE_IN_DURATION : BREATHE_OUT_DURATION
    const timer = setTimeout(handlePhaseChange, duration)

    return () => clearTimeout(timer)
  }, [phase, isActive, handlePhaseChange])

  const handleDone = () => {
    setIsActive(false)
    onDone()
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      {/* Close button */}
      <button
        onClick={handleDone}
        className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        aria-label="Close breathing exercise"
      >
        <X className="h-6 w-6" />
      </button>

      {/* Title */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold text-foreground">Take a moment to breathe</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Follow the circle and calm your mind
        </p>
      </div>

      {/* Breathing circle animation */}
      <div className="relative flex items-center justify-center">
        {/* Outer glow */}
        <div
          className={`absolute rounded-full bg-primary/20 blur-2xl transition-all duration-[4000ms] ease-in-out ${
            phase === "breathe-in" ? "h-64 w-64" : "h-40 w-40"
          }`}
        />

        {/* Main breathing circle */}
        <div
          className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 shadow-lg transition-all duration-[4000ms] ease-in-out ${
            phase === "breathe-in" ? "h-56 w-56" : "h-32 w-32"
          }`}
        >
          {/* Inner circle */}
          <div
            className={`flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary transition-all duration-[4000ms] ease-in-out ${
              phase === "breathe-in" ? "h-44 w-44" : "h-24 w-24"
            }`}
          >
            {/* Phase text */}
            <span className="text-center text-lg font-semibold text-primary-foreground">
              {phase === "breathe-in" ? "Breathe In" : "Breathe Out"}
            </span>
          </div>
        </div>
      </div>

      {/* Cycle counter */}
      <div className="mt-12 text-center">
        <p className="text-sm text-muted-foreground">Cycles Completed</p>
        <p className="mt-1 text-4xl font-bold text-foreground">{cycleCount}</p>
      </div>

      {/* Done button */}
      <div className="mt-8">
        <Button
          onClick={handleDone}
          className="h-12 rounded-full bg-primary px-8 text-base font-semibold"
        >
          Done
        </Button>
      </div>

      {/* Tip */}
      <p className="mt-6 max-w-xs text-center text-xs text-muted-foreground">
        Try to complete at least 3-5 cycles for best results. Take as long as you need.
      </p>
    </div>
  )
}
