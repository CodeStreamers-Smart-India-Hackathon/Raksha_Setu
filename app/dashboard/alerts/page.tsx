"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, CheckCircle, Clock, Search, MapPin, Eye } from "lucide-react"
import { apiClient } from "@/lib/api"
import { mockAlerts, isDevelopmentMode } from "@/lib/mock-data"
import type { Alert as AlertType } from "@/types/api"
import { useToast } from "@/hooks/use-toast"

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertType[]>([])
  const [filteredAlerts, setFilteredAlerts] = useState<AlertType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [verifyingAlerts, setVerifyingAlerts] = useState<Set<string>>(new Set())
  const { toast } = useToast()

  useEffect(() => {
    fetchAlerts()
  }, [])

  useEffect(() => {
    filterAlerts()
  }, [alerts, searchTerm, statusFilter])

  const fetchAlerts = async () => {
    try {
      setIsLoading(true)
      setError("")

      if (isDevelopmentMode) {
        // Use mock data in development
        setAlerts(mockAlerts)
      } else {
        const data = await apiClient.getAlerts()
        setAlerts(data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch alerts")
    } finally {
      setIsLoading(false)
    }
  }

  const filterAlerts = () => {
    let filtered = alerts

    if (searchTerm) {
      filtered = filtered.filter(
        (alert) =>
          alert.event_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          alert.tourist_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          alert.description?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((alert) => alert.status === statusFilter)
    }

    setFilteredAlerts(filtered)
  }

  const handleVerifyAlert = async (eventId: string) => {
    try {
      setVerifyingAlerts((prev) => new Set(prev).add(eventId))

      if (isDevelopmentMode) {
        // Mock verification in development
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setAlerts((prev) =>
          prev.map((alert) => (alert.event_id === eventId ? { ...alert, status: "verified" } : alert)),
        )
        toast({
          title: "Alert Verified",
          description: `Alert ${eventId} has been successfully verified.`,
        })
      } else {
        const result = await apiClient.verifyAlert(eventId)
        if (result.success) {
          setAlerts((prev) =>
            prev.map((alert) => (alert.event_id === eventId ? { ...alert, status: "verified" } : alert)),
          )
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
      setVerifyingAlerts((prev) => {
        const newSet = new Set(prev)
        newSet.delete(eventId)
        return newSet
      })
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "dismissed":
        return <AlertTriangle className="h-4 w-4 text-gray-600" />
      default:
        return <AlertTriangle className="h-4 w-4" />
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
          <h1 className="text-2xl font-bold">Security Alerts</h1>
          <p className="text-muted-foreground">Monitor and verify tourist safety alerts</p>
        </div>
        <Button onClick={fetchAlerts} variant="outline">
          Refresh
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search alerts by ID, tourist ID, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="dismissed">Dismissed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Alerts List */}
      <div className="grid gap-4">
        {filteredAlerts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No alerts found</h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria."
                  : "No security alerts at this time."}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredAlerts.map((alert) => (
            <Card key={alert.event_id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      {getStatusIcon(alert.status)}
                      Alert {alert.event_id}
                    </CardTitle>
                    <CardDescription>Tourist ID: {alert.tourist_id}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(alert.status)}
                    <span className={`text-sm font-semibold ${getRiskScoreColor(alert.risk_score)}`}>
                      Risk: {alert.risk_score}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <p className="text-sm">{alert.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}
                    </div>
                    <div>{new Date(alert.timestamp).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/dashboard/alerts/${alert.event_id}`}>
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Link>
                    </Button>
                    {alert.status === "pending" && (
                      <Button
                        size="sm"
                        onClick={() => handleVerifyAlert(alert.event_id)}
                        disabled={verifyingAlerts.has(alert.event_id)}
                      >
                        {verifyingAlerts.has(alert.event_id) ? "Verifying..." : "Verify Alert"}
                      </Button>
                    )}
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
              <strong>Development Mode:</strong> Using mock data. In production, this will fetch real alerts from the
              API.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
