"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, FileText, AlertTriangle } from "lucide-react"
import { apiClient } from "@/lib/api"
import { mockAlerts, isDevelopmentMode } from "@/lib/mock-data"
import type { Alert as AlertType } from "@/types/api"
import { useToast } from "@/hooks/use-toast"

export default function NewIncidentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [alerts, setAlerts] = useState<AlertType[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    alert_id: searchParams.get("alert_id") || "",
    description: "",
    action_taken: "",
  })

  useEffect(() => {
    fetchAlerts()
  }, [])

  const fetchAlerts = async () => {
    try {
      if (isDevelopmentMode) {
        setAlerts(mockAlerts)
      } else {
        const data = await apiClient.getAlerts()
        setAlerts(data)
      }
    } catch (err) {
      console.error("Failed to fetch alerts:", err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      if (!formData.alert_id || !formData.description || !formData.action_taken) {
        throw new Error("All fields are required")
      }

      if (isDevelopmentMode) {
        // Mock submission in development
        await new Promise((resolve) => setTimeout(resolve, 1000))
        toast({
          title: "Incident Logged",
          description: "The incident has been successfully logged.",
        })
        router.push("/dashboard/incidents")
      } else {
        const result = await apiClient.logIncident(formData.alert_id, {
          description: formData.description,
          action_taken: formData.action_taken,
        })

        toast({
          title: "Incident Logged",
          description: "The incident has been successfully logged.",
        })
        router.push("/dashboard/incidents")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to log incident")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const selectedAlert = alerts.find((alert) => alert.event_id === formData.alert_id)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/incidents">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Incidents
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Log New Incident</h1>
          <p className="text-muted-foreground">Record incident details and actions taken</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Incident Details
            </CardTitle>
            <CardDescription>Fill out the form to log a new incident</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="alert-id">Related Alert</Label>
                <Select value={formData.alert_id} onValueChange={(value) => handleInputChange("alert_id", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an alert" />
                  </SelectTrigger>
                  <SelectContent>
                    {alerts.map((alert) => (
                      <SelectItem key={alert.event_id} value={alert.event_id}>
                        {alert.event_id} - Risk: {alert.risk_score}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Incident Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what happened and the situation encountered..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="action-taken">Action Taken</Label>
                <Textarea
                  id="action-taken"
                  placeholder="Describe the actions taken to address the incident..."
                  value={formData.action_taken}
                  onChange={(e) => handleInputChange("action_taken", e.target.value)}
                  rows={4}
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2 pt-4">
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Logging Incident..." : "Log Incident"}
                </Button>
                <Button type="button" variant="outline" asChild>
                  <Link href="/dashboard/incidents">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Alert Preview */}
        {selectedAlert && (
          <Card>
            <CardHeader>
              <CardTitle>Related Alert Details</CardTitle>
              <CardDescription>Information about the selected alert</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Alert ID</p>
                  <p className="text-sm font-semibold">{selectedAlert.event_id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Risk Score</p>
                  <p className="text-sm font-semibold">{selectedAlert.risk_score}/100</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Status</p>
                  <p className="text-sm font-semibold capitalize">{selectedAlert.status}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tourist ID</p>
                  <p className="text-sm font-semibold">{selectedAlert.tourist_id}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Description</p>
                <p className="text-sm">{selectedAlert.description}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Location</p>
                <p className="text-sm">
                  {selectedAlert.location.lat.toFixed(4)}, {selectedAlert.location.lng.toFixed(4)}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Timestamp</p>
                <p className="text-sm">{new Date(selectedAlert.timestamp).toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {isDevelopmentMode && (
        <Card className="border-dashed">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Development Mode:</strong> Form submission will be simulated. In production, this will submit to
              the API endpoint.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
