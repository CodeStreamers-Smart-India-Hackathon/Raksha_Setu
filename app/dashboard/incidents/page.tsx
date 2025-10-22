"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { FileText, Plus, Search, Calendar } from "lucide-react"
import { mockIncidentLogs, isDevelopmentMode } from "@/lib/mock-data"
import type { IncidentLog } from "@/types/api"

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<IncidentLog[]>([])
  const [filteredIncidents, setFilteredIncidents] = useState<IncidentLog[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchIncidents()
  }, [])

  useEffect(() => {
    filterIncidents()
  }, [incidents, searchTerm])

  const fetchIncidents = async () => {
    try {
      setIsLoading(true)

      if (isDevelopmentMode) {
        // Use mock data in development
        await new Promise((resolve) => setTimeout(resolve, 500))
        setIncidents(mockIncidentLogs)
      } else {
        // In production, fetch from API
        // const data = await apiClient.getIncidents()
        // setIncidents(data)
      }
    } catch (err) {
      console.error("Failed to fetch incidents:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const filterIncidents = () => {
    let filtered = incidents

    if (searchTerm) {
      filtered = filtered.filter(
        (incident) =>
          incident.alert_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          incident.logged_by.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredIncidents(filtered)
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-muted animate-pulse rounded" />
        <div className="grid gap-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="h-4 bg-muted animate-pulse rounded w-1/3" />
                  <div className="h-4 bg-muted animate-pulse rounded w-2/3" />
                  <div className="h-4 bg-muted animate-pulse rounded w-1/2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Incident Logs</h1>
          <p className="text-muted-foreground">Track and manage incident reports</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/incidents/new">
            <Plus className="h-4 w-4 mr-1" />
            Log New Incident
          </Link>
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search incidents by alert ID, description, or officer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Incidents List */}
      <div className="grid gap-4">
        {filteredIncidents.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No incidents found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Try adjusting your search criteria." : "No incident logs have been created yet."}
              </p>
              <Button asChild>
                <Link href="/dashboard/incidents/new">Log Your First Incident</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredIncidents.map((incident) => (
            <Card key={incident.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Incident {incident.id}
                    </CardTitle>
                    <CardDescription>Alert ID: {incident.alert_id}</CardDescription>
                  </div>
                  <Badge variant="outline">Logged</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Description</p>
                    <p className="text-sm">{incident.description}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Action Taken</p>
                    <p className="text-sm">{incident.action_taken}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2 border-t">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(incident.logged_at).toLocaleString()}
                    </div>
                    <div>Logged by: {incident.logged_by}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {isDevelopmentMode && (
        <Card className="border-dashed">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Development Mode:</strong> Using mock incident data. In production, this will fetch real incident
              logs from the API.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
