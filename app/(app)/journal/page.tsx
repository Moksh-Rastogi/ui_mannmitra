"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Mic, MicOff, Wand2, Save, ChevronRight, Plus, X, Hash, Wind } from "lucide-react"
import { cn } from "@/lib/utils"
import { BreathingExercise } from "@/components/journal/breathing-exercise"

const emotionChips = [
  { label: "melancholy", category: "low" },
  { label: "drained", category: "low" },
  { label: "overwhelmed", category: "stressed" },
  { label: "anxious", category: "stressed" },
  { label: "content", category: "calm" },
  { label: "peaceful", category: "calm" },
  { label: "energized", category: "energetic" },
  { label: "hopeful", category: "energetic" },
  { label: "grateful", category: "calm" },
  { label: "frustrated", category: "stressed" },
]

const predefinedHashtags = [
  "work",
  "exam",
  "relationship",
  "family",
  "health",
  "finance",
  "selfcare",
  "travel",
  "friends",
  "goals",
]

const categoryColors: Record<string, string> = {
  low: "bg-[var(--mood-low)]/20 text-[var(--mood-low)] border-[var(--mood-low)]/30",
  stressed: "bg-[var(--mood-stressed)]/20 text-[var(--mood-stressed)] border-[var(--mood-stressed)]/30",
  calm: "bg-[var(--mood-calm)]/20 text-[var(--mood-calm)] border-[var(--mood-calm)]/30",
  energetic: "bg-[var(--mood-energetic)]/20 text-[var(--mood-energetic)] border-[var(--mood-energetic)]/30",
}

const moodLevels = [
  { value: 0, label: "Terrible", emoji: "😢" },
  { value: 25, label: "Low", emoji: "😔" },
  { value: 50, label: "Okay", emoji: "😐" },
  { value: 75, label: "Good", emoji: "😊" },
  { value: 100, label: "Amazing", emoji: "😄" },
]

function getMoodFromValue(value: number) {
  if (value <= 12) return moodLevels[0]
  if (value <= 37) return moodLevels[1]
  if (value <= 62) return moodLevels[2]
  if (value <= 87) return moodLevels[3]
  return moodLevels[4]
}

export default function JournalPage() {
  const [journalText, setJournalText] = useState("")
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [moodValue, setMoodValue] = useState(50)
  const [step, setStep] = useState<"mood" | "write">("mood")
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([])
  const [customHashtags, setCustomHashtags] = useState<string[]>([])
  const [newHashtag, setNewHashtag] = useState("")
  const [showHashtagInput, setShowHashtagInput] = useState(false)
  const [showBreathingExercise, setShowBreathingExercise] = useState(false)

  const currentMood = getMoodFromValue(moodValue)

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions((prev) =>
      prev.includes(emotion)
        ? prev.filter((e) => e !== emotion)
        : [...prev, emotion]
    )
  }

  const toggleHashtag = (tag: string) => {
    setSelectedHashtags((prev) =>
      prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag]
    )
  }

  const addCustomHashtag = () => {
    const tag = newHashtag.trim().toLowerCase().replace(/[^a-z0-9]/g, "")
    if (tag && !customHashtags.includes(tag) && !predefinedHashtags.includes(tag)) {
      setCustomHashtags((prev) => [...prev, tag])
      setSelectedHashtags((prev) => [...prev, tag])
      setNewHashtag("")
      setShowHashtagInput(false)
    }
  }

  const removeCustomHashtag = (tag: string) => {
    setCustomHashtags((prev) => prev.filter((t) => t !== tag))
    setSelectedHashtags((prev) => prev.filter((t) => t !== tag))
  }

  const allHashtags = [...predefinedHashtags, ...customHashtags]

  if (step === "mood") {
    return (
      <div className="flex min-h-[calc(100vh-8rem)] flex-col px-4 py-6">
        {/* Title */}
        <div className="mb-6 text-center">
          <h2 className="text-xl font-semibold text-foreground">Track Your Feelings</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            How are you feeling right now?
          </p>
        </div>

        {/* Feeling panicked button */}
        <div className="mb-6 flex justify-center">
          <button
            onClick={() => setShowBreathingExercise(true)}
            className="flex items-center gap-2 rounded-full bg-secondary/15 px-4 py-2.5 text-secondary transition-colors hover:bg-secondary/25"
          >
            <Wind className="h-4 w-4" />
            <span className="text-sm font-medium">Feeling Panicked?</span>
          </button>
        </div>

        {/* Mood face display */}
        <div className="flex flex-1 flex-col items-center justify-center gap-8">
          {/* Animated mood face */}
          <div className="relative">
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 shadow-lg">
              <span className="text-8xl transition-all duration-300">
                {currentMood.emoji}
              </span>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 rounded-full bg-primary/20 blur-2xl" />
          </div>

          {/* Mood label */}
          <p className="text-2xl font-semibold text-foreground">{currentMood.label}</p>

          {/* Vertical slider representation */}
          <div className="w-full max-w-xs px-8">
            <Slider
              value={[moodValue]}
              onValueChange={(v) => setMoodValue(v[0])}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="mt-3 flex justify-between text-xs text-muted-foreground">
              <span>Terrible</span>
              <span>Amazing</span>
            </div>
          </div>
        </div>

        {/* Continue button */}
        <div className="mt-8">
          <Button
            onClick={() => setStep("write")}
            className="h-14 w-full rounded-full bg-primary text-lg font-semibold"
          >
            Continue
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Breathing exercise overlay */}
        {showBreathingExercise && (
          <BreathingExercise onDone={() => setShowBreathingExercise(false)} />
        )}
      </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col px-4 py-4">
      {/* Top bar with mood indicator and panic button */}
      <div className="mb-4 flex items-center justify-between">
        {/* Selected mood indicator */}
        <button
          onClick={() => setStep("mood")}
          className="flex items-center gap-3 rounded-full bg-primary/10 px-4 py-2"
        >
          <span className="text-2xl">{currentMood.emoji}</span>
          <span className="text-sm font-medium text-primary">{currentMood.label}</span>
        </button>

        {/* Feeling panicked button */}
        <button
          onClick={() => setShowBreathingExercise(true)}
          className="flex items-center gap-2 rounded-full bg-secondary/15 px-3 py-2 text-secondary transition-colors hover:bg-secondary/25"
        >
          <Wind className="h-4 w-4" />
          <span className="text-xs font-medium">Feeling Panicked?</span>
        </button>
      </div>

      {/* Emotion chips */}
      <div className="mb-4">
        <p className="mb-3 text-sm text-muted-foreground">
          What emotions resonate with you?
        </p>
        <div className="flex flex-wrap gap-2">
          {emotionChips.map((chip) => (
            <Badge
              key={chip.label}
              variant="outline"
              className={cn(
                "cursor-pointer border px-3 py-1.5 text-sm transition-all",
                selectedEmotions.includes(chip.label)
                  ? categoryColors[chip.category]
                  : "bg-muted/50 text-muted-foreground"
              )}
              onClick={() => toggleEmotion(chip.label)}
            >
              {chip.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Hashtags section */}
      <div className="mb-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Hash className="h-3.5 w-3.5" />
            Add hashtags
          </p>
          <button
            onClick={() => setShowHashtagInput(!showHashtagInput)}
            className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Custom
          </button>
        </div>

        {/* Custom hashtag input */}
        {showHashtagInput && (
          <div className="mb-3 flex gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <Input
              value={newHashtag}
              onChange={(e) => setNewHashtag(e.target.value)}
              placeholder="Enter custom hashtag..."
              className="h-9 text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addCustomHashtag()
                }
              }}
            />
            <Button
              size="sm"
              onClick={addCustomHashtag}
              disabled={!newHashtag.trim()}
              className="h-9 px-3"
            >
              Add
            </Button>
          </div>
        )}

        {/* Hashtag chips */}
        <div className="flex flex-wrap gap-2">
          {allHashtags.map((tag) => {
            const isCustom = customHashtags.includes(tag)
            const isSelected = selectedHashtags.includes(tag)
            return (
              <Badge
                key={tag}
                variant="outline"
                className={cn(
                  "cursor-pointer border px-2.5 py-1 text-xs transition-all",
                  isSelected
                    ? "bg-primary/15 text-primary border-primary/30"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                )}
                onClick={() => toggleHashtag(tag)}
              >
                #{tag}
                {isCustom && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      removeCustomHashtag(tag)
                    }}
                    className="ml-1.5 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </Badge>
            )
          })}
        </div>
      </div>

      {/* Journal text area */}
      <Card className="flex-1 border-border/50">
        <CardContent className="flex h-full flex-col p-4">
          <Textarea
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
            placeholder="Start writing your thoughts here... Let your words flow naturally."
            className="min-h-[200px] flex-1 resize-none border-0 bg-transparent p-0 text-base leading-relaxed focus-visible:ring-0"
          />

          {/* Character count */}
          <p className="mt-2 text-right text-xs text-muted-foreground">
            {journalText.length} characters
          </p>
        </CardContent>
      </Card>

      {/* Voice Recording Visualizer */}
      {isRecording && (
        <div className="mt-6 mb-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex h-14 items-center justify-center gap-[3px] rounded-lg border border-destructive/30 bg-destructive/5 px-4">
            {[...Array(24)].map((_, i) => (
              <span
                key={i}
                className="w-1 rounded-full bg-destructive/80"
                style={{
                  height: `${Math.random() * 28 + 8}px`,
                  animation: `voice-wave 0.4s ease-in-out ${i * 0.03}s infinite alternate`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="mt-4 flex items-center gap-3">
        {/* Voice button */}
        <Button
          variant="outline"
          size="icon"
          className={cn(
            "h-12 w-12 rounded-full transition-all duration-200",
            isRecording && "border-destructive bg-destructive/10 text-destructive animate-pulse"
          )}
          onClick={() => setIsRecording(!isRecording)}
        >
          {isRecording ? (
            <MicOff className="h-5 w-5" />
          ) : (
            <Mic className="h-5 w-5" />
          )}
        </Button>

        {/* Refine button */}
        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full"
          disabled={journalText.length < 10}
        >
          <Wand2 className="h-5 w-5" />
        </Button>

        {/* Save button */}
        <Button
          className="h-12 flex-1 rounded-full bg-primary text-base font-semibold"
          disabled={journalText.length < 1}
        >
          <Save className="mr-2 h-5 w-5" />
          Save Thoughts
        </Button>
      </div>

      {/* Breathing exercise overlay */}
      {showBreathingExercise && (
        <BreathingExercise onDone={() => setShowBreathingExercise(false)} />
      )}
    </div>
  )
}
