"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { HeatmapPoint, HeatmapFilters } from "@/types/api"

interface HeatmapProps {
  data: HeatmapPoint[]
  onFiltersChange: (filters: HeatmapFilters) => void
  isLoading?: boolean
}

export function Heatmap({ data, onFiltersChange, isLoading = false }: HeatmapProps) {
  const [filters, setFilters] = useState<HeatmapFilters>({
    start_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 7 days ago
    end_date: new Date().toISOString().split("T")[0], // today
    risk_level: [],
  })

  const handleFilterChange = (key: keyof HeatmapFilters, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  const handleRiskLevelToggle = (level: string) => {
    const currentLevels = filters.risk_level || []
    const newLevels = currentLevels.includes(level)
      ? currentLevels.filter((l) => l !== level)
      : [...currentLevels, level]

    handleFilterChange("risk_level", newLevels)
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "critical":
        return "bg-red-500 hover:bg-red-600"
      case "high":
        return "bg-orange-500 hover:bg-orange-600"
      case "medium":
        return "bg-yellow-500 hover:bg-yellow-600"
      case "low":
        return "bg-green-500 hover:bg-green-600"
      default:
        return "bg-gray-500 hover:bg-gray-600"
    }
  }

  const getDataStats = () => {
    const stats = {
      total: data.length,
      critical: data.filter((p) => p.risk_level === "critical").length,
      high: data.filter((p) => p.risk_level === "high").length,
      medium: data.filter((p) => p.risk_level === "medium").length,
      low: data.filter((p) => p.risk_level === "low").length,
    }
    return stats
  }

  const stats = getDataStats()

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">🔍 Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                value={filters.start_date}
                onChange={(e) => handleFilterChange("start_date", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">End Date</Label>
              <Input
                id="end-date"
                type="date"
                value={filters.end_date}
                onChange={(e) => handleFilterChange("end_date", e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Risk Levels</Label>
            <div className="flex flex-wrap gap-2">
              {["low", "medium", "high", "critical"].map((level) => (
                <Button
                  key={level}
                  variant={filters.risk_level?.includes(level) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleRiskLevelToggle(level)}
                  className={filters.risk_level?.includes(level) ? getRiskLevelColor(level) : ""}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-sm text-muted-foreground">Total Points</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">{stats.critical}</p>
              <p className="text-sm text-muted-foreground">Critical</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{stats.high}</p>
              <p className="text-sm text-muted-foreground">High</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">{stats.medium}</p>
              <p className="text-sm text-muted-foreground">Medium</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{stats.low}</p>
              <p className="text-sm text-muted-foreground">Low</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mock Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">📈 Risk Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full h-96 bg-muted rounded-md flex items-center justify-center relative overflow-hidden">
            {isLoading ? (
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Loading heatmap data...</p>
              </div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900/20 dark:to-green-900/20">
                {/* Grid pattern to simulate map */}
                <div className="absolute inset-0 opacity-20">
                  <div className="grid grid-cols-12 grid-rows-8 h-full w-full">
                    {Array.from({ length: 96 }).map((_, i) => (
                      <div key={i} className="border border-gray-300 dark:border-gray-600" />
                    ))}
                  </div>
                </div>

                {/* Mock heatmap points */}
                {data.slice(0, 8).map((point, index) => {
                  const intensity = point.intensity
                  const size = Math.max(20, intensity * 60)
                  const opacity = Math.max(0.3, intensity)

                  return (
                    <div
                      key={index}
                      className="absolute rounded-full animate-pulse"
                      style={{
                        left: `${20 + (index % 4) * 20}%`,
                        top: `${20 + Math.floor(index / 4) * 30}%`,
                        width: `${size}px`,
                        height: `${size}px`,
                        backgroundColor:
                          point.risk_level === "critical"
                            ? "#ef4444"
                            : point.risk_level === "high"
                              ? "#f97316"
                              : point.risk_level === "medium"
                                ? "#eab308"
                                : "#22c55e",
                        opacity: opacity,
                      }}
                    />
                  )
                })}

                {/* Mock streets */}
                <div className="absolute top-1/4 left-0 right-0 h-1 bg-gray-400/30" />
                <div className="absolute top-3/4 left-0 right-0 h-1 bg-gray-400/30" />
                <div className="absolute top-0 bottom-0 left-1/3 w-1 bg-gray-400/30" />
                <div className="absolute top-0 bottom-0 right-1/3 w-1 bg-gray-400/30" />

                <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-black/90 px-2 py-1 rounded text-xs">
                  Mock Heatmap View
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 text-xs text-muted-foreground">
            🗺️ This is a mock heatmap visualization. In production, this would show an interactive Google Maps heatmap
            with real risk data overlays.
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm">Low Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-sm">Medium Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded"></div>
              <span className="text-sm">High Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm">Critical Risk</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
