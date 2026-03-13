"use client"

import { usePathname } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { SpiralLogo } from "@/components/ui/spiral-logo"
import { Bell, ChevronLeft } from "lucide-react"
import Link from "next/link"

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/journal": "Journal",
  "/insights": "Insights",
  "/settings": "Settings",
}

export function MobileHeader() {
  const pathname = usePathname()
  const title = pageTitles[pathname] || "Silent Spiral"
  const showBackButton = pathname !== "/dashboard"

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-4">
        {/* Left section */}
        <div className="flex items-center gap-2">
          {showBackButton ? (
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <SpiralLogo className="h-8 w-8" />
          )}
        </div>

        {/* Center title */}
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>

        {/* Right section */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative h-9 w-9">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
          </Button>
          <Avatar className="h-8 w-8 ring-2 ring-primary/20">
            <AvatarImage src="" alt="User" />
            <AvatarFallback className="bg-primary/10 text-sm text-primary">J</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
