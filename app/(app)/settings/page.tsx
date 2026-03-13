"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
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
  AlertTriangle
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

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    behavioralTracking: true,
    sleepTracking: true,
    screenTimeTracking: true,
    stepTracking: true,
    notifications: false,
    darkMode: false,
  })

  const updateSetting = (key: keyof typeof settings, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Settings</h1>
        <p className="mt-1 text-muted-foreground">Manage your privacy and preferences</p>
      </div>

      {/* Privacy Badges */}
      <Card className="border-border/50 bg-gradient-to-br from-card to-secondary/5 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Shield className="h-5 w-5 text-secondary" />
            Privacy First
          </CardTitle>
          <CardDescription>
            Your data is protected by design
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Badge variant="outline" className="gap-1.5 border-secondary/30 bg-secondary/10 px-3 py-1.5 text-secondary">
              <Lock className="h-3.5 w-3.5" />
              End-to-End Encrypted
            </Badge>
            <Badge variant="outline" className="gap-1.5 border-secondary/30 bg-secondary/10 px-3 py-1.5 text-secondary">
              <Database className="h-3.5 w-3.5" />
              Local-First Storage
            </Badge>
            <Badge variant="outline" className="gap-1.5 border-secondary/30 bg-secondary/10 px-3 py-1.5 text-secondary">
              <Eye className="h-3.5 w-3.5" />
              No Third-Party Sharing
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Behavioral Tracking Settings */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="h-5 w-5 text-primary" />
            Behavioral Tracking
          </CardTitle>
          <CardDescription>
            Control what behavioral data is used for mood insights
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-border/50 bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">Enable Behavioral Insights</p>
                <p className="text-sm text-muted-foreground">Allow mood predictions based on your habits</p>
              </div>
            </div>
            <Switch
              checked={settings.behavioralTracking}
              onCheckedChange={(checked) => updateSetting('behavioralTracking', checked)}
            />
          </div>

          {settings.behavioralTracking && (
            <div className="space-y-3 pl-4">
              <div className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                <div className="flex items-center gap-2">
                  <Moon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">Sleep Data</span>
                </div>
                <Switch
                  checked={settings.sleepTracking}
                  onCheckedChange={(checked) => updateSetting('sleepTracking', checked)}
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">Screen Time</span>
                </div>
                <Switch
                  checked={settings.screenTimeTracking}
                  onCheckedChange={(checked) => updateSetting('screenTimeTracking', checked)}
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">Step Count</span>
                </div>
                <Switch
                  checked={settings.stepTracking}
                  onCheckedChange={(checked) => updateSetting('stepTracking', checked)}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Preferences</CardTitle>
          <CardDescription>
            Customize your experience
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-border/50 bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <Bell className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Gentle Reminders</p>
                <p className="text-sm text-muted-foreground">Soft nudges to journal (never intrusive)</p>
              </div>
            </div>
            <Switch
              checked={settings.notifications}
              onCheckedChange={(checked) => updateSetting('notifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border/50 bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <Moon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Dark Mode</p>
                <p className="text-sm text-muted-foreground">A softer appearance for nighttime use</p>
              </div>
            </div>
            <Switch
              checked={settings.darkMode}
              onCheckedChange={(checked) => updateSetting('darkMode', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Your Data</CardTitle>
          <CardDescription>
            Full control over your reflections
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="flex-1 gap-2">
              <Download className="h-4 w-4" />
              Export All Data
            </Button>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Delete Data</h4>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                  Delete All Journal Entries
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Delete All Journal Entries?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. All your journal entries and associated 
                    mood data will be permanently deleted.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction className="bg-destructive hover:bg-destructive/90">
                    Delete All Entries
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                  Delete All Behavioral Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Delete Behavioral Data?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This will remove all sleep, screen time, and activity data. 
                    Your mood predictions will reset.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction className="bg-destructive hover:bg-destructive/90">
                    Delete Behavioral Data
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full justify-start gap-2 border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                  Delete Account & All Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Delete Your Account?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete your account and all associated data 
                    including journal entries, behavioral data, and insights. This action 
                    cannot be undone.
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
          </div>
        </CardContent>
      </Card>

      {/* Privacy policy link */}
      <div className="text-center text-sm text-muted-foreground">
        <p>
          By using The Silent Spiral, you agree to our{' '}
          <a href="#" className="text-primary underline-offset-4 hover:underline">Privacy Policy</a>
          {' '}and{' '}
          <a href="#" className="text-primary underline-offset-4 hover:underline">Terms of Service</a>
        </p>
      </div>
    </div>
  )
}
