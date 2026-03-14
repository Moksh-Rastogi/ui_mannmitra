"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Shield,
  Lock,
  Database,
  Eye,
  Trash2,
  Download,
  Moon,
  Bell,
  Activity,
  Smartphone,
  ChevronRight,
  ChevronDown,
  LogOut,
  User,
  HelpCircle,
  Languages,
  Info,
  Phone,
  Globe,
  Footprints,
} from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    behavioralTracking: true,
    sleepTracking: true,
    screenTimeTracking: true,
    stepTracking: true,
    notifications: false,
    darkMode: false,
  })
  
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [aboutExpanded, setAboutExpanded] = useState(false)
  const [crisisExpanded, setCrisisExpanded] = useState(false)

  const updateSetting = (key: keyof typeof settings, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="flex flex-col gap-8 px-4 py-6">
      {/* Profile section */}
      <Card className="border-border/50 rounded-md">
        <CardContent className="flex items-center gap-4 p-5">
          <Avatar className="h-16 w-16 ring-2 ring-primary/20">
            <AvatarImage src="" alt="User" />
            <AvatarFallback className="bg-primary/10 text-xl text-primary">
              J
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold text-foreground">John Doe</p>
            <p className="text-sm text-muted-foreground">john@example.com</p>
          </div>
          <Button variant="ghost" size="icon">
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Button>
        </CardContent>
      </Card>

      {/* Privacy badges */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <div className="flex items-center gap-2 rounded-md bg-secondary/10 px-4 py-2">
          <Lock className="h-3.5 w-3.5 text-secondary" />
          <span className="whitespace-nowrap text-xs font-medium text-secondary">
            Encrypted
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-md bg-secondary/10 px-4 py-2">
          <Database className="h-3.5 w-3.5 text-secondary" />
          <span className="whitespace-nowrap text-xs font-medium text-secondary">
            Local-First
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-md bg-secondary/10 px-4 py-2">
          <Eye className="h-3.5 w-3.5 text-secondary" />
          <span className="whitespace-nowrap text-xs font-medium text-secondary">
            No Sharing
          </span>
        </div>
      </div>

      {/* Tracking settings */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-muted-foreground px-1">Tracking</p>
        <Card className="border-border/50 rounded-md">
          <CardContent className="divide-y divide-border/50 p-0">
            <SettingRow
              icon={<Activity className="h-5 w-5" />}
              iconBg="bg-primary/10"
              iconColor="text-primary"
              title="Behavioral Insights"
              subtitle="Mood predictions from habits"
              checked={settings.behavioralTracking}
              onCheckedChange={(checked) =>
                updateSetting("behavioralTracking", checked)
              }
              hasChevron
              isExpanded={settings.behavioralTracking}
            />
            {settings.behavioralTracking && (
              <>
                <SettingRow
                  icon={<Moon className="h-5 w-5" />}
                  iconBg="bg-secondary/10"
                  iconColor="text-secondary"
                  title="Sleep Data"
                  subtitle="Track sleep patterns"
                  checked={settings.sleepTracking}
                  onCheckedChange={(checked) =>
                    updateSetting("sleepTracking", checked)
                  }
                  indent
                />
                <SettingRow
                  icon={<Smartphone className="h-5 w-5" />}
                  iconBg="bg-accent/20"
                  iconColor="text-accent"
                  title="Screen Time"
                  subtitle="Monitor device usage"
                  checked={settings.screenTimeTracking}
                  onCheckedChange={(checked) =>
                    updateSetting("screenTimeTracking", checked)
                  }
                  indent
                />
                <SettingRow
                  icon={<Footprints className="h-5 w-5" />}
                  iconBg="bg-green-500/10"
                  iconColor="text-green-500"
                  title="Step Count"
                  subtitle="Track daily steps"
                  checked={settings.stepTracking}
                  onCheckedChange={(checked) =>
                    updateSetting("stepTracking", checked)
                  }
                  indent
                />
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Preferences */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-muted-foreground px-1">Preferences</p>
        <Card className="border-border/50 rounded-md">
          <CardContent className="divide-y divide-border/50 p-0">
            <SettingRow
              icon={<Bell className="h-5 w-5" />}
              iconBg="bg-muted"
              iconColor="text-muted-foreground"
              title="Gentle Reminders"
              subtitle="Soft nudges to journal"
              checked={settings.notifications}
              onCheckedChange={(checked) =>
                updateSetting("notifications", checked)
              }
            />
            <SettingRow
              icon={<Moon className="h-5 w-5" />}
              iconBg="bg-muted"
              iconColor="text-muted-foreground"
              title="Dark Mode"
              subtitle="Softer appearance"
              checked={settings.darkMode}
              onCheckedChange={(checked) => updateSetting("darkMode", checked)}
            />
          </CardContent>
        </Card>
      </div>

      {/* Language */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-primary px-1">Language / भाषा</p>
        <Card className="border-border/50 rounded-md">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                <Languages className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">
                  {language === "en" ? "English" : "हिन्दी"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {language === "en" ? "हिन्दी में बदलें" : "Switch to English"}
                </p>
              </div>
              <Switch 
                checked={language === "hi"} 
                onCheckedChange={(checked) => setLanguage(checked ? "hi" : "en")} 
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* About */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-primary px-1">About</p>
        <Card className="border-amber-500/30 bg-amber-950/20 overflow-hidden rounded-md">
          <button 
            className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-amber-950/30"
            onClick={() => setAboutExpanded(!aboutExpanded)}
          >
            <Info className="h-5 w-5 flex-shrink-0 text-amber-500" />
            <p className="flex-1 font-medium text-foreground">
              {language === "en" ? "About The Silent Spiral" : "द साइलेंट स्पाइरल के बारे में"}
            </p>
            <ChevronDown 
              className={cn(
                "h-5 w-5 text-amber-500 transition-transform duration-200",
                aboutExpanded && "rotate-180"
              )} 
            />
          </button>
          {aboutExpanded && (
            <div className="border-t border-amber-500/20 px-5 pb-5 pt-4 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium text-amber-500 uppercase tracking-wide">
                  {language === "en" ? "Disclaimer" : "अस्वीकरण"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {language === "en" 
                    ? "The Silent Spiral is a reflection tool — not a clinical diagnostic application. It does not provide medical advice, diagnoses, or treatment recommendations."
                    : "द साइलेंट स्पाइरल एक आत्मचिंतन उपकरण है — यह कोई नैदानिक निदान एप्लिकेशन नहीं है। यह चिकित्सा सलाह, निदान या उपचार की सिफारिशें प्रदान नहीं करता है।"
                  }
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-amber-500 uppercase tracking-wide">
                  {language === "en" ? "Your Privacy" : "आपकी गोपनीयता"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {language === "en" 
                    ? "Your data stays on your device. We do not collect, store, or share any personal information or journal entries."
                    : "आपका डेटा आपके डिवाइस पर ही रहता है। हम कोई भी व्यक्तिगत जानकारी या जर्नल प्रविष्टियाँ एकत्र, संग्रहीत या साझा नहीं करते हैं।"
                  }
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-amber-500/10">
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "Version" : "संस्करण"}
                </p>
                <p className="text-xs font-medium text-foreground">1.0.0</p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Data & Account */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-muted-foreground px-1">Data & Account</p>
        <Card className="border-border/50 rounded-md">
          <CardContent className="divide-y divide-border/50 p-0">
            <LinkRow
              icon={<Download className="h-5 w-5" />}
              iconBg="bg-muted"
              iconColor="text-muted-foreground"
              title="Export All Data"
            />
            <LinkRow
              icon={<Shield className="h-5 w-5" />}
              iconBg="bg-muted"
              iconColor="text-muted-foreground"
              title="Privacy Policy"
            />
            <LinkRow
              icon={<HelpCircle className="h-5 w-5" />}
              iconBg="bg-muted"
              iconColor="text-muted-foreground"
              title="Help & Support"
            />
          </CardContent>
        </Card>
      </div>

      {/* Crisis Resources */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-destructive px-1">
          {language === "en" ? "Crisis Resources" : "संकट संसाधन"}
        </p>
        <Card className="border-destructive/30 bg-destructive/5 overflow-hidden rounded-md">
          <button 
            className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-destructive/10"
            onClick={() => setCrisisExpanded(!crisisExpanded)}
          >
            <Phone className="h-5 w-5 flex-shrink-0 text-destructive" />
            <p className="flex-1 font-medium text-foreground">
              {language === "en" ? "Emergency Helplines" : "आपातकालीन हेल्पलाइन"}
            </p>
            <ChevronDown 
              className={cn(
                "h-5 w-5 text-destructive transition-transform duration-200",
                crisisExpanded && "rotate-180"
              )} 
            />
          </button>
          {crisisExpanded && (
            <div className="border-t border-destructive/20 px-5 pb-5 pt-4 space-y-5">
              <p className="text-sm text-muted-foreground">
                {language === "en" 
                  ? "If you are in immediate danger or thinking about harming yourself, please reach out for help now."
                  : "यदि आप तत्काल खतरे में हैं या खुद को नुकसान पहुंचाने के बारे में सोच रहे हैं, तो कृपया अभी मदद के लिए संपर्क करें।"
                }
              </p>
              
              <div className="space-y-4">
                {/* iCall India */}
                <a 
                  href="tel:9152987821" 
                  className="flex items-center gap-4 p-4 rounded-md bg-background/50 hover:bg-background transition-colors"
                >
                  <Phone className="h-4 w-4 text-destructive" />
                  <span className="text-base" suppressHydrationWarning>🇮🇳</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">iCall (India)</p>
                    <p className="text-xs text-muted-foreground">9152987821</p>
                  </div>
                </a>
                
                {/* Vandrevala Foundation */}
                <a 
                  href="tel:1860-2662-345" 
                  className="flex items-center gap-4 p-4 rounded-md bg-background/50 hover:bg-background transition-colors"
                >
                  <Phone className="h-4 w-4 text-destructive" />
                  <span className="text-base" suppressHydrationWarning>🇮🇳</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Vandrevala Foundation</p>
                    <p className="text-xs text-muted-foreground">1860-2662-345</p>
                  </div>
                </a>
                
                {/* Crisis Text Line */}
                <div className="flex items-center gap-4 p-4 rounded-md bg-background/50">
                  <Phone className="h-4 w-4 text-destructive" />
                  <Globe className="h-4 w-4 text-green-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Crisis Text Line</p>
                    <p className="text-xs text-muted-foreground">
                      {language === "en" ? "Text HOME to 741741" : "741741 पर HOME भेजें"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Danger zone */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-destructive px-1">
          {language === "en" ? "Danger Zone" : "खतरनाक क्षेत्र"}
        </p>
        <Card className="border-destructive/20 rounded-md">
          <CardContent className="divide-y divide-border/50 p-0">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-destructive/5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-destructive/10">
                    <Trash2 className="h-5 w-5 text-destructive" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-destructive">Delete All Data</p>
                    <p className="text-sm text-muted-foreground">
                      Remove all entries and data
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-destructive/50" />
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete All Data?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all your journal entries,
                    behavioral data, and insights. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction className="bg-destructive hover:bg-destructive/90">
                    Delete Everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>

      {/* Logout button */}
      <Button
        variant="outline"
        className="h-14 w-full gap-3 rounded-md border-border/50 mt-2"
      >
        <LogOut className="h-5 w-5" />
        Sign Out
      </Button>

      {/* Version */}
      <p className="text-center text-xs text-muted-foreground py-4">
        The Silent Spiral v1.0.0
      </p>
    </div>
  )
}

function SettingRow({
  icon,
  iconBg,
  iconColor,
  title,
  subtitle,
  checked,
  onCheckedChange,
  indent,
}: {
  icon: React.ReactNode
  iconBg: string
  iconColor: string
  title: string
  subtitle: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  indent?: boolean
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 p-5",
        indent && "ml-4 border-l-2 border-border/50 pl-5"
      )}
    >
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-md",
          iconBg
        )}
      >
        <span className={iconColor}>{icon}</span>
      </div>
      <div className="flex-1">
        <p className="font-medium text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  )
}

function LinkRow({
  icon,
  iconBg,
  iconColor,
  title,
}: {
  icon: React.ReactNode
  iconBg: string
  iconColor: string
  title: string
}) {
  return (
    <button className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-muted/50">
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-md",
          iconBg
        )}
      >
        <span className={iconColor}>{icon}</span>
      </div>
      <p className="flex-1 font-medium text-foreground">{title}</p>
      <ChevronRight className="h-5 w-5 text-muted-foreground" />
    </button>
  )
}
