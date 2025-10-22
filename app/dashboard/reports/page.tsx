"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, FileText, Plus, Search, Eye, Download } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

interface Report {
  id: string
  title: string
  type: "incident" | "safety" | "tourist" | "general"
  status: "draft" | "submitted" | "reviewed" | "approved"
  priority: "low" | "medium" | "high" | "critical"
  createdBy: string
  createdAt: string
  description: string
  location?: string
  touristId?: string
  attachments?: string[]
}

const mockReports: Report[] = [
  {
    id: "R001",
    title: "Tourist Safety Incident - Connaught Place",
    type: "incident",
    status: "submitted",
    priority: "high",
    createdBy: "Officer Smith",
    createdAt: "2024-01-15T09:30:00Z",
    description: "Tourist reported harassment by local vendors",
    location: "Connaught Place, New Delhi",
    touristId: "T001",
  },
  {
    id: "R002",
    title: "Weekly Safety Assessment Report",
    type: "safety",
    status: "approved",
    priority: "medium",
    createdBy: "Officer Johnson",
    createdAt: "2024-01-14T16:45:00Z",
    description: "Comprehensive safety assessment for tourist areas",
  },
  {
    id: "R003",
    title: "Missing Tourist Case - Emma Johnson",
    type: "tourist",
    status: "reviewed",
    priority: "critical",
    createdBy: "Officer Davis",
    createdAt: "2024-01-15T08:15:00Z",
    description: "Tourist reported missing, last seen in Noida area",
    touristId: "T002",
  },
]

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>(mockReports)
  const [filteredReports, setFilteredReports] = useState<Report[]>(mockReports)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [newReport, setNewReport] = useState({
    title: "",
    type: "",
    priority: "",
    description: "",
    location: "",
    touristId: "",
    incidentDate: undefined as Date | undefined,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleCreateReport = async () => {
    if (!newReport.title || !newReport.type || !newReport.description) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const report: Report = {
      id: `R${String(reports.length + 1).padStart(3, "0")}`,
      title: newReport.title,
      type: newReport.type as Report["type"],
      status: "draft",
      priority: newReport.priority as Report["priority"],
      createdBy: "Current Officer",
      createdAt: new Date().toISOString(),
      description: newReport.description,
      location: newReport.location || undefined,
      touristId: newReport.touristId || undefined,
    }

    setReports((prev) => [report, ...prev])
    setFilteredReports((prev) => [report, ...prev])

    // Reset form
    setNewReport({
      title: "",
      type: "",
      priority: "",
      description: "",
      location: "",
      touristId: "",
      incidentDate: undefined,
    })

    setIsSubmitting(false)
    toast({
      title: "Report Created",
      description: `Report ${report.id} has been created successfully.`,
    })
  }

  const filterReports = () => {
    let filtered = reports

    if (searchTerm) {
      filtered = filtered.filter(
        (report) =>
          report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          report.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          report.createdBy.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((report) => report.type === typeFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((report) => report.status === statusFilter)
    }

    setFilteredReports(filtered)
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      draft: "outline",
      submitted: "secondary",
      reviewed: "default",
      approved: "default",
    } as const

    const colors = {
      draft: "text-gray-600",
      submitted: "text-blue-600",
      reviewed: "text-yellow-600",
      approved: "text-green-600",
    }

    return (
      <Badge
        variant={variants[status as keyof typeof variants] || "outline"}
        className={colors[status as keyof typeof colors]}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const getPriorityBadge = (priority: string) => {
    const colors = {
      low: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-orange-100 text-orange-800",
      critical: "bg-red-100 text-red-800",
    }

    return <Badge className={`${colors[priority as keyof typeof colors]} capitalize`}>{priority}</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Report Management</h1>
          <p className="text-muted-foreground">Create and manage safety reports</p>
        </div>
      </div>

      <Tabs defaultValue="create" className="space-y-6">
        <TabsList>
          <TabsTrigger value="create">Create Report</TabsTrigger>
          <TabsTrigger value="view">View Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Report</CardTitle>
              <CardDescription>File a new safety or incident report</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Report Title *</Label>
                  <Input
                    id="title"
                    value={newReport.title}
                    onChange={(e) => setNewReport((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter report title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Report Type *</Label>
                  <Select
                    value={newReport.type}
                    onValueChange={(value) => setNewReport((prev) => ({ ...prev, type: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="incident">Incident Report</SelectItem>
                      <SelectItem value="safety">Safety Assessment</SelectItem>
                      <SelectItem value="tourist">Tourist Related</SelectItem>
                      <SelectItem value="general">General Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority Level *</Label>
                  <Select
                    value={newReport.priority}
                    onValueChange={(value) => setNewReport((prev) => ({ ...prev, priority: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="incident-date">Incident Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !newReport.incidentDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {newReport.incidentDate ? format(newReport.incidentDate, "PPP") : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={newReport.incidentDate}
                        onSelect={(date) => setNewReport((prev) => ({ ...prev, incidentDate: date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={newReport.location}
                    onChange={(e) => setNewReport((prev) => ({ ...prev, location: e.target.value }))}
                    placeholder="Incident or report location"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tourist-id">Tourist ID (if applicable)</Label>
                  <Input
                    id="tourist-id"
                    value={newReport.touristId}
                    onChange={(e) => setNewReport((prev) => ({ ...prev, touristId: e.target.value }))}
                    placeholder="e.g., T001"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Report Description *</Label>
                <Textarea
                  id="description"
                  value={newReport.description}
                  onChange={(e) => setNewReport((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Provide detailed description of the incident or situation..."
                  rows={6}
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleCreateReport} disabled={isSubmitting} className="flex-1">
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                      Creating Report...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Report
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setNewReport({
                      title: "",
                      type: "",
                      priority: "",
                      description: "",
                      location: "",
                      touristId: "",
                      incidentDate: undefined,
                    })
                  }}
                >
                  Clear Form
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="view" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium">Total Reports</p>
                    <p className="text-2xl font-bold">{reports.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium">Submitted</p>
                    <p className="text-2xl font-bold">{reports.filter((r) => r.status === "submitted").length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium">Approved</p>
                    <p className="text-2xl font-bold">{reports.filter((r) => r.status === "approved").length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium">Critical</p>
                    <p className="text-2xl font-bold">{reports.filter((r) => r.priority === "critical").length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search reports by title, ID, description, or officer..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                      filterReports()
                    }}
                    className="pl-10"
                  />
                </div>
                <Select
                  value={typeFilter}
                  onValueChange={(value) => {
                    setTypeFilter(value)
                    filterReports()
                  }}
                >
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="incident">Incident</SelectItem>
                    <SelectItem value="safety">Safety</SelectItem>
                    <SelectItem value="tourist">Tourist</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={statusFilter}
                  onValueChange={(value) => {
                    setStatusFilter(value)
                    filterReports()
                  }}
                >
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Reports List */}
          <div className="grid gap-4">
            {filteredReports.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No reports found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm || typeFilter !== "all" || statusFilter !== "all"
                      ? "Try adjusting your search or filter criteria."
                      : "No reports have been created yet."}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredReports.map((report) => (
                <Card key={report.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{report.title}</CardTitle>
                        <CardDescription>
                          {report.id} • Created by {report.createdBy} •{" "}
                          {new Date(report.createdAt).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(report.status)}
                        {getPriorityBadge(report.priority)}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <p className="text-sm line-clamp-2">{report.description}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="capitalize">{report.type} Report</span>
                        {report.location && <span>📍 {report.location}</span>}
                        {report.touristId && <span>👤 Tourist: {report.touristId}</span>}
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
