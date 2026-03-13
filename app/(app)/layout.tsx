"use client"

import { MobileNav } from "@/components/app/mobile-nav"
import { MobileHeader } from "@/components/app/mobile-header"

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <MobileHeader />
      <main className="flex-1 overflow-auto pb-20">
        {children}
      </main>
      <MobileNav />
    </div>
  )
}
