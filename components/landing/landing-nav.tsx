"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SpiralLogo } from "@/components/ui/spiral-logo"

export function LandingNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <SpiralLogo className="h-8 w-8" />
          <span className="text-lg font-semibold text-foreground">The Silent Spiral</span>
        </Link>
        
        <nav className="hidden items-center gap-6 md:flex">
          <Link 
            href="#features" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Features
          </Link>
          <Link 
            href="#privacy" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Privacy
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/dashboard">Sign In</Link>
          </Button>
          <Button size="sm" asChild className="bg-primary hover:bg-primary/90">
            <Link href="/dashboard">Start Reflecting</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
