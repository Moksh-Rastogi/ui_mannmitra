"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Wand2, Save } from "lucide-react"
import { cn } from "@/lib/utils"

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
  { label: "tired", category: "low" },
  { label: "joyful", category: "energetic" },
]

const categoryColors: Record<string, string> = {
  low: "bg-[var(--mood-low)]/20 text-[var(--mood-low)] hover:bg-[var(--mood-low)]/30 border-[var(--mood-low)]/30",
  stressed: "bg-[var(--mood-stressed)]/20 text-[var(--mood-stressed)] hover:bg-[var(--mood-stressed)]/30 border-[var(--mood-stressed)]/30",
  calm: "bg-[var(--mood-calm)]/20 text-[var(--mood-calm)] hover:bg-[var(--mood-calm)]/30 border-[var(--mood-calm)]/30",
  energetic: "bg-[var(--mood-energetic)]/20 text-[var(--mood-energetic)] hover:bg-[var(--mood-energetic)]/30 border-[var(--mood-energetic)]/30",
}

export default function JournalPage() {
  const [journalText, setJournalText] = useState("")
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  const [isRecording, setIsRecording] = useState(false)

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion) 
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    )
  }

  const handleRefine = () => {
    // In production, this would call an NLP API to structure the text
    console.log("Refining text...")
  }

  const handleSave = () => {
    // In production, this would save to the database
    console.log("Saving journal entry...")
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Journal</h1>
        <p className="mt-1 text-muted-foreground">Express your thoughts freely, without judgment</p>
      </div>

      {/* Date indicator */}
      <div className="text-sm text-muted-foreground">
        {new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}
      </div>

      {/* Main journal card */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-foreground">
            {"What's on your mind?"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Emotion chips */}
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              How are you feeling? Select any that resonate:
            </p>
            <div className="flex flex-wrap gap-2">
              {emotionChips.map((chip) => (
                <Badge
                  key={chip.label}
                  variant="outline"
                  className={cn(
                    "cursor-pointer border px-3 py-1.5 text-sm font-medium transition-all",
                    selectedEmotions.includes(chip.label)
                      ? categoryColors[chip.category]
                      : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  )}
                  onClick={() => toggleEmotion(chip.label)}
                >
                  {chip.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Journal text area */}
          <div className="relative">
            <Textarea
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              placeholder="Start writing your thoughts here... Let your words flow naturally. This is your private space to reflect."
              className="min-h-[300px] resize-none rounded-xl border-border/50 bg-gradient-to-br from-card to-primary/5 p-4 text-base leading-relaxed focus:border-primary/50 focus:ring-primary/20"
            />
            
            {/* Character count */}
            <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
              {journalText.length} characters
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2">
              {/* Voice recording button */}
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  "gap-2",
                  isRecording && "border-destructive bg-destructive/10 text-destructive"
                )}
                onClick={() => setIsRecording(!isRecording)}
              >
                {isRecording ? (
                  <>
                    <MicOff className="h-4 w-4" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" />
                    Voice Journal
                  </>
                )}
              </Button>

              {/* Refine button */}
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={handleRefine}
                disabled={journalText.length < 10}
              >
                <Wand2 className="h-4 w-4" />
                Refine
              </Button>
            </div>

            {/* Save button */}
            <Button
              size="sm"
              className="gap-2 bg-primary hover:bg-primary/90"
              onClick={handleSave}
              disabled={journalText.length < 1}
            >
              <Save className="h-4 w-4" />
              Save Thoughts
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Past entries preview */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">
            Recent Reflections
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { date: "March 13, 2026", preview: "Today was a mix of emotions. Started the day feeling productive but...", emotions: ["hopeful", "tired"] },
            { date: "March 12, 2026", preview: "Had a great conversation with an old friend. It reminded me how important...", emotions: ["grateful", "content"] },
            { date: "March 11, 2026", preview: "Feeling a bit overwhelmed with everything going on at work...", emotions: ["overwhelmed", "anxious"] },
          ].map((entry, i) => (
            <div 
              key={i}
              className="group cursor-pointer rounded-xl border border-border/50 bg-card p-4 transition-all hover:border-primary/30 hover:bg-primary/5"
            >
              <p className="mb-1 text-xs text-muted-foreground">{entry.date}</p>
              <p className="line-clamp-2 text-sm text-foreground">{entry.preview}</p>
              <div className="mt-2 flex gap-1.5">
                {entry.emotions.map((emotion) => {
                  const chip = emotionChips.find(c => c.label === emotion)
                  return (
                    <Badge 
                      key={emotion}
                      variant="outline" 
                      className={cn(
                        "text-xs",
                        chip ? categoryColors[chip.category] : "bg-muted"
                      )}
                    >
                      {emotion}
                    </Badge>
                  )
                })}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
