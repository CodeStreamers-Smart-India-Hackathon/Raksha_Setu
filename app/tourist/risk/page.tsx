"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getCurrentUser } from "@/lib/auth"
import { useRouter } from "next/navigation"

const RISK_AREAS = [
  {
    id: "1",
    name: "Downtown District",
    riskLevel: "high",
    distance: "0.2 km",
    incidents: 12,
    type: "Crime",
    description: "Increased pickpocket activity reported",
    lastUpdate: "5 minutes ago",
  },
  {
    id: "2",
    name: "Tourist Market",
    riskLevel: "medium",
    distance: "0.8 km",
    incidents: 3,
    type: "Scam",
    description: "Tourist-targeted scams reported",
    lastUpdate: "1 hour ago",
  },
  {
    id: "3",
    name: "Beach Area",
    riskLevel: "low",
    distance: "2.1 km",
    incidents: 1,
    type: "Weather",
    description: "Strong currents warning",
    lastUpdate: "3 hours ago",
  },
]

const SAFETY_TIPS = [
  "Avoid displaying expensive items in high-risk areas",
  "Stay in groups when possible, especially at night",
  "Keep emergency contacts easily accessible",
  "Trust your instincts - if something feels wrong, leave",
  "Stay updated on local weather and traffic conditions",
]

export default function TouristRisk() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }
    setUser(currentUser)
  }, [router])

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "default"
    }
  }

  const getRiskEmoji = (level: string) => {
    switch (level) {
      case "high":
        return "🔴"
      case "medium":
        return "🟡"
      case "low":
        return "🟢"
      default:
        return "⚪"
    }
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Risk Monitor</h1>
          <p className="text-muted-foreground">Real-time safety information for your area</p>
        </div>
        <Button variant="outline">📍 Update Location</Button>
      </div>

      {/* Current Status */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✅</span>
              </div>
              <div>
                <h3 className="font-semibold text-green-800">Current Location: Safe</h3>
                <p className="text-sm text-green-700">No immediate risks detected in your area</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              All Clear
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Risk Areas */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Nearby Risk Areas</CardTitle>
              <CardDescription>Areas with elevated safety concerns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {RISK_AREAS.map((area) => (
                <Alert key={area.id} className="border-l-4 border-l-orange-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-lg">{getRiskEmoji(area.riskLevel)}</span>
                        <h4 className="font-medium">{area.name}</h4>
                        <Badge variant={getRiskColor(area.riskLevel) as any}>{area.riskLevel}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <span>📍 {area.distance} away</span>
                        <span>⚠️ {area.incidents} incidents</span>
                        <span>🕒 {area.lastUpdate}</span>
                      </div>
                      <AlertDescription className="text-sm">
                        <strong>{area.type}:</strong> {area.description}
                      </AlertDescription>
                    </div>
                  </div>
                </Alert>
              ))}
            </CardContent>
          </Card>

          {/* Mock Risk Heatmap */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Heatmap</CardTitle>
              <CardDescription>Visual representation of safety levels in your area</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative bg-muted rounded-lg p-8 min-h-[300px] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🗺️</div>
                  <div>
                    <h3 className="font-semibold mb-2">Interactive Risk Map</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Visual heatmap showing risk levels across different areas
                    </p>
                    <div className="flex items-center justify-center gap-4 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Low Risk</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span>Medium Risk</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span>High Risk</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Safety Tips & Stats */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Safety Statistics</CardTitle>
              <CardDescription>Your area overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Overall Safety Score</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    85/100
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Alerts</span>
                  <span className="font-medium">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Safe Zones Nearby</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Emergency Services</span>
                  <span className="font-medium">Available</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Safety Tips</CardTitle>
              <CardDescription>Stay safe while exploring</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {SAFETY_TIPS.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm">{tip}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="text-center space-y-3">
                <div className="text-3xl">🆘</div>
                <h3 className="font-semibold text-red-800">Emergency</h3>
                <p className="text-sm text-red-700">Need immediate help? Contact emergency services</p>
                <Button variant="destructive" size="sm" className="w-full">
                  Emergency Call
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
