"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Profile", href: "/tourist/profile", icon: "👤" },
  { name: "Risk Monitor", href: "/tourist/risk", icon: "⚠️" },
  { name: "Safety Chat", href: "/tourist/chat", icon: "💬" },
  { name: "SOS", href: "/tourist/sos", icon: "🚨" },
]

interface TouristLayoutProps {
  children: React.ReactNode
}

export default function TouristLayout({ children }: TouristLayoutProps) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                <div>
                  <h1 className="text-xl font-bold text-primary">Raksha Setu</h1>
                  <p className="text-sm text-muted-foreground">Tourist Dashboard</p>
                </div>
              </Link>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/login">Logout</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-4 text-sm font-medium border-b-2 transition-colors",
                  pathname === item.href
                    ? "border-secondary text-secondary"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground",
                )}
              >
                <span>{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="container mx-auto px-4 py-6">{children}</main>
    </div>
  )
}
