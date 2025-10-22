"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, CheckCircle, Clock, AlertTriangle, Hash, LinkIcon, Activity } from "lucide-react"
import { apiClient } from "@/lib/api"
import { mockAlertDetail, isDevelopmentMode } from "@/lib/mock-data"
import type { AlertDetail } from "@/types/api"
import { AlertMap } from "@/components/maps/alert-map"
import { useToast } from "@/hooks/use-toast"

export default function AlertDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [alert, setAlert] = useState<AlertDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)

  const alertId = params.id as string

  useEffect(() => {
    if (alertId) {
      fetchAlertDetail()
    }
  }, [alertId])

  const fetchAlertDetail = async () => {
    try {
      setIsLoading(true)
      setError("")

      if (isDevelopmentMode) {
        // Use mock data in development
        await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate loading
        setAlert({ ...mockAlertDetail, event_id: alertId })
      } else {
        const data = await apiClient.getAlert(alertId)
        setAlert(data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch alert details")
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyAlert = async () => {
    if (!alert) return

    try {
      setIsVerifying(true)

      if (isDevelopmentMode) {
        // Mock verification in development
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setAlert({
          ...alert,
          status: "verified",
          verification_result: {
            verified: true,
            verified_at: new Date().toISOString(),
            verified_by: "Current User",
          },
        })
        toast({
          title: "Alert Verified",
          description: `Alert ${alert.event_id} has been successfully verified.`,
        })
      } else {
        const result = await apiClient.verifyAlert(alert.event_id)
        if (result.success) {
          await fetchAlertDetail() // Refresh data
          toast({
            title: "Alert Verified",
            description: result.message || "Alert has been successfully verified.",
          })
        }
      }
    } catch (err) {
      toast({
        title: "Verification Failed",
        description: err instanceof Error ? err.message : "Failed to verify alert",
        variant: "destructive",
      })
    } finally {
      setIsVerifying(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-600" />
      case "dismissed":
        return <AlertTriangle className="h-5 w-5 text-gray-600" />
      default:
        return <AlertTriangle className="h-5 w-5" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      verified: "default",
      pending: "secondary",
      dismissed: "outline",
    } as const

    return (
      <Badge variant={variants[status as keyof typeof variants] || "outline"} className="capitalize">
        {status}
      </Badge>
    )
  }

  const getRiskScoreColor = (score: number) => {
    if (score >= 80) return "text-red-600"
    if (score >= 60) return "text-yellow-600"
    return "text-green-600"
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-muted animate-pulse rounded" />
          <div className="space-y-2">
            <div className="h-6 bg-muted animate-pulse rounded w-48" />
            <div className="h-4 bg-muted animate-pulse rounded w-32" />
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {[...Array(4)].map((_, i) => (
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

  if (error || !alert) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/alerts">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Alerts
            </Link>
          </Button>
        </div>
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error || "Alert not found"}</AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/alerts">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Alerts
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              {getStatusIcon(alert.status)}
              Alert {alert.event_id}
            </h1>
            <p className="text-muted-foreground">Tourist ID: {alert.tourist_id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {getStatusBadge(alert.status)}
          {alert.status === "pending" && (
            <Button onClick={handleVerifyAlert} disabled={isVerifying}>
              {isVerifying ? "Verifying..." : "Verify Alert"}
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Alert Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Alert Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Risk Score</p>
                <p className={`text-lg font-semibold ${getRiskScoreColor(alert.risk_score)}`}>{alert.risk_score}/100</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <p className="text-lg font-semibold capitalize">{alert.status}</p>
              </div>
            </div>
            <Separator />
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Description</p>
              <p className="text-sm">{alert.description}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Timestamp</p>
              <p className="text-sm">{new Date(alert.timestamp).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        {/* Blockchain Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hash className="h-5 w-5" />
              Blockchain Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Event Hash</p>
              <div className="flex items-center gap-2">
                <code className="text-xs bg-muted px-2 py-1 rounded font-mono break-all">{alert.event_hash}</code>
              </div>
            </div>
            {alert.anchored_tx && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Anchored Transaction</p>
                <div className="flex items-center gap-2">
                  <code className="text-xs bg-muted px-2 py-1 rounded font-mono break-all">{alert.anchored_tx}</code>
                  <Button variant="ghost" size="sm">
                    <LinkIcon className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Verification Status */}
        {alert.verification_result && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Verification Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Verified</p>
                  <p className="text-lg font-semibold">{alert.verification_result.verified ? "Yes" : "No"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Verified By</p>
                  <p className="text-lg font-semibold">{alert.verification_result.verified_by || "N/A"}</p>
                </div>
              </div>
              {alert.verification_result.verified_at && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Verified At</p>
                  <p className="text-sm">{new Date(alert.verification_result.verified_at).toLocaleString()}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Sensor Data */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Sensor Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Temperature</p>
                <p className="text-lg font-semibold">{alert.payload.sensor_data.temperature}°C</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Humidity</p>
                <p className="text-lg font-semibold">{alert.payload.sensor_data.humidity}%</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Noise Level</p>
                <p className="text-lg font-semibold">{alert.payload.sensor_data.noise_level} dB</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Crowd Density</p>
                <p className="text-lg font-semibold capitalize">{alert.payload.sensor_data.crowd_density}</p>
              </div>
            </div>
            <Separator />
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Threat Level</p>
              <Badge variant={alert.payload.threat_level === "high" ? "destructive" : "secondary"}>
                {alert.payload.threat_level}
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Additional Information</p>
              <p className="text-sm">{alert.payload.additional_info}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map */}
      <AlertMap location={alert.location} title="Alert Location" />

      {/* Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
          <CardDescription>Log incidents or take additional actions for this alert</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href={`/dashboard/incidents/new?alert_id=${alert.event_id}`}>Log Incident</Link>
          </Button>
        </CardContent>
      </Card>

      {isDevelopmentMode && (
        <Card className="border-dashed">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Development Mode:</strong> Using mock data. In production, this will fetch real alert details from
              the API.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
