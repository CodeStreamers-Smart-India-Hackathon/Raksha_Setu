"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AlertMapProps {
  location: {
    lat: number
    lng: number
  }
  title?: string
}

export function AlertMap({ location, title = "Alert Location" }: AlertMapProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">📍 {title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Coordinates: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
          </div>
          <div className="w-full h-64 bg-muted rounded-md flex items-center justify-center relative overflow-hidden">
            {/* Mock map visualization */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20">
              {/* Grid pattern to simulate map */}
              <div className="absolute inset-0 opacity-20">
                <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <div key={i} className="border border-gray-300 dark:border-gray-600" />
                  ))}
                </div>
              </div>

              {/* Alert marker */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  {/* Alert circle */}
                  <div className="w-16 h-16 bg-red-500/30 rounded-full animate-pulse" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 bg-red-500 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Mock streets */}
              <div className="absolute top-1/3 left-0 right-0 h-1 bg-gray-400/50" />
              <div className="absolute top-2/3 left-0 right-0 h-1 bg-gray-400/50" />
              <div className="absolute top-0 bottom-0 left-1/4 w-1 bg-gray-400/50" />
              <div className="absolute top-0 bottom-0 right-1/4 w-1 bg-gray-400/50" />
            </div>

            <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-black/90 px-2 py-1 rounded text-xs">
              Mock Map View
            </div>
          </div>

          <div className="text-xs text-muted-foreground">
            🗺️ This is a mock map visualization. In production, this would show an interactive Google Maps view with the
            alert location marked.
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
