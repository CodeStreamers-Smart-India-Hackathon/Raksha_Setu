"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle } from "lucide-react"
import { apiClient } from "@/lib/api"
import { mockHeatmapData, isDevelopmentMode } from "@/lib/mock-data"
import type { HeatmapPoint, HeatmapFilters } from "@/types/api"
import { Heatmap } from "@/components/maps/heatmap"

export default function HeatmapPage() {
  const [heatmapData, setHeatmapData] = useState<HeatmapPoint[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    // Load initial data with default filters
    const defaultFilters: HeatmapFilters = {
      start_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      end_date: new Date().toISOString().split("T")[0],
      risk_level: [],
    }
    fetchHeatmapData(defaultFilters)
  }, [])

  const fetchHeatmapData = async (filters: HeatmapFilters) => {
    try {
      setIsLoading(true)
      setError("")

      if (isDevelopmentMode) {
        // Use mock data in development
        await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate loading
        let filteredData = mockHeatmapData

        // Apply risk level filter if specified
        if (filters.risk_level && filters.risk_level.length > 0) {
          filteredData = filteredData.filter((point) => filters.risk_level!.includes(point.risk_level))
        }

        // Apply date filter (simplified for mock data)
        const startDate = new Date(filters.start_date)
        const endDate = new Date(filters.end_date)
        filteredData = filteredData.filter((point) => {
          const pointDate = new Date(point.timestamp)
          return pointDate >= startDate && pointDate <= endDate
        })

        setHeatmapData(filteredData)
      } else {
        const data = await apiClient.getHeatmapData(filters)
        setHeatmapData(data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch heatmap data")
    } finally {
      setIsLoading(false)
    }
  }

  const handleFiltersChange = (filters: HeatmapFilters) => {
    fetchHeatmapData(filters)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Risk Heatmap</h1>
        <p className="text-muted-foreground">
          Visualize tourist safety risks across different locations and time periods
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Heatmap data={heatmapData} onFiltersChange={handleFiltersChange} isLoading={isLoading} />

      {isDevelopmentMode && (
        <Card className="border-dashed">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Development Mode:</strong> Using mock heatmap data. In production, this will fetch real data from
              the API with your selected filters.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
