"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Users, Search, Plus, Eye, Trash2, MapPin, Phone, Mail, AlertTriangle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Tourist {
  id: string
  name: string
  email: string
  phone: string
  nationality: string
  passportNumber?: string
  status: "active" | "inactive" | "emergency"
  riskLevel: "low" | "medium" | "high"
  location: {
    lat: number
    lng: number
    address: string
  }
  lastSeen: string
  emergencyContacts: Array<{
    name: string
    phone: string
    relationship: string
  }>
  registrationDate: string
}

const mockTourists: Tourist[] = [
  {
    id: "T001",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1-555-0123",
    nationality: "United States",
    passportNumber: "US123456789",
    status: "active",
    riskLevel: "low",
    location: {
      lat: 28.6139,
      lng: 77.209,
      address: "Connaught Place, New Delhi",
    },
    lastSeen: "2024-01-15T10:30:00Z",
    emergencyContacts: [{ name: "Jane Smith", phone: "+1-555-0124", relationship: "Spouse" }],
    registrationDate: "2024-01-10T09:00:00Z",
  },
  {
    id: "T002",
    name: "Emma Johnson",
    email: "emma.j@email.com",
    phone: "+44-20-7946-0958",
    nationality: "United Kingdom",
    status: "emergency",
    riskLevel: "high",
    location: {
      lat: 28.5355,
      lng: 77.391,
      address: "Noida, Uttar Pradesh",
    },
    lastSeen: "2024-01-15T08:45:00Z",
    emergencyContacts: [{ name: "Robert Johnson", phone: "+44-20-7946-0959", relationship: "Father" }],
    registrationDate: "2024-01-12T14:20:00Z",
  },
  {
    id: "T003",
    name: "Hans Mueller",
    email: "h.mueller@email.de",
    phone: "+49-30-12345678",
    nationality: "Germany",
    status: "active",
    riskLevel: "medium",
    location: {
      lat: 28.7041,
      lng: 77.1025,
      address: "Rohini, New Delhi",
    },
    lastSeen: "2024-01-15T11:15:00Z",
    emergencyContacts: [{ name: "Anna Mueller", phone: "+49-30-12345679", relationship: "Wife" }],
    registrationDate: "2024-01-08T16:45:00Z",
  },
]

export default function TouristsPage() {
  const [tourists, setTourists] = useState<Tourist[]>(mockTourists)
  const [filteredTourists, setFilteredTourists] = useState<Tourist[]>(mockTourists)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [riskFilter, setRiskFilter] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newTourist, setNewTourist] = useState({
    name: "",
    email: "",
    phone: "",
    nationality: "",
    passportNumber: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelationship: "",
  })
  const { toast } = useToast()

  useEffect(() => {
    filterTourists()
  }, [tourists, searchTerm, statusFilter, riskFilter])

  const filterTourists = () => {
    let filtered = tourists

    if (searchTerm) {
      filtered = filtered.filter(
        (tourist) =>
          tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tourist.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tourist.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tourist.nationality.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((tourist) => tourist.status === statusFilter)
    }

    if (riskFilter !== "all") {
      filtered = filtered.filter((tourist) => tourist.riskLevel === riskFilter)
    }

    setFilteredTourists(filtered)
  }

  const handleCreateTourist = async () => {
    if (!newTourist.name || !newTourist.email || !newTourist.phone) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const tourist: Tourist = {
      id: `T${String(tourists.length + 1).padStart(3, "0")}`,
      name: newTourist.name,
      email: newTourist.email,
      phone: newTourist.phone,
      nationality: newTourist.nationality,
      passportNumber: newTourist.passportNumber,
      status: "active",
      riskLevel: "low",
      location: {
        lat: 28.6139,
        lng: 77.209,
        address: "New Delhi, India",
      },
      lastSeen: new Date().toISOString(),
      emergencyContacts: newTourist.emergencyContactName
        ? [
            {
              name: newTourist.emergencyContactName,
              phone: newTourist.emergencyContactPhone,
              relationship: newTourist.emergencyContactRelationship,
            },
          ]
        : [],
      registrationDate: new Date().toISOString(),
    }

    setTourists((prev) => [...prev, tourist])
    setIsCreateDialogOpen(false)
    setNewTourist({
      name: "",
      email: "",
      phone: "",
      nationality: "",
      passportNumber: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      emergencyContactRelationship: "",
    })

    toast({
      title: "Tourist Added",
      description: `${tourist.name} has been successfully registered.`,
    })
  }

  const handleDeleteTourist = (touristId: string) => {
    const tourist = tourists.find((t) => t.id === touristId)
    setTourists((prev) => prev.filter((t) => t.id !== touristId))
    toast({
      title: "Tourist Removed",
      description: `${tourist?.name} has been removed from the system.`,
    })
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      inactive: "secondary",
      emergency: "destructive",
    } as const

    return (
      <Badge variant={variants[status as keyof typeof variants] || "outline"} className="capitalize">
        {status}
      </Badge>
    )
  }

  const getRiskBadge = (risk: string) => {
    const colors = {
      low: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-red-100 text-red-800",
    }

    return <Badge className={`${colors[risk as keyof typeof colors]} capitalize`}>{risk} Risk</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tourist Management</h1>
          <p className="text-muted-foreground">Monitor and manage registered tourists</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Tourist
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Register New Tourist</DialogTitle>
              <DialogDescription>Add a new tourist to the safety monitoring system</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={newTourist.name}
                    onChange={(e) => setNewTourist((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newTourist.email}
                    onChange={(e) => setNewTourist((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="email@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={newTourist.phone}
                    onChange={(e) => setNewTourist((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+1-555-0123"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nationality">Nationality</Label>
                  <Input
                    id="nationality"
                    value={newTourist.nationality}
                    onChange={(e) => setNewTourist((prev) => ({ ...prev, nationality: e.target.value }))}
                    placeholder="Country"
                  />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="passport">Passport Number</Label>
                  <Input
                    id="passport"
                    value={newTourist.passportNumber}
                    onChange={(e) => setNewTourist((prev) => ({ ...prev, passportNumber: e.target.value }))}
                    placeholder="Passport number (optional)"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-medium">Emergency Contact</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="emergency-name">Name</Label>
                    <Input
                      id="emergency-name"
                      value={newTourist.emergencyContactName}
                      onChange={(e) => setNewTourist((prev) => ({ ...prev, emergencyContactName: e.target.value }))}
                      placeholder="Contact name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergency-phone">Phone</Label>
                    <Input
                      id="emergency-phone"
                      value={newTourist.emergencyContactPhone}
                      onChange={(e) => setNewTourist((prev) => ({ ...prev, emergencyContactPhone: e.target.value }))}
                      placeholder="Contact phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergency-relationship">Relationship</Label>
                    <Select
                      value={newTourist.emergencyContactRelationship}
                      onValueChange={(value) =>
                        setNewTourist((prev) => ({ ...prev, emergencyContactRelationship: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Relationship" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spouse">Spouse</SelectItem>
                        <SelectItem value="parent">Parent</SelectItem>
                        <SelectItem value="sibling">Sibling</SelectItem>
                        <SelectItem value="child">Child</SelectItem>
                        <SelectItem value="friend">Friend</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateTourist}>Register Tourist</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Total Tourists</p>
                <p className="text-2xl font-bold">{tourists.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium">Active</p>
                <p className="text-2xl font-bold">{tourists.filter((t) => t.status === "active").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-sm font-medium">Emergency</p>
                <p className="text-2xl font-bold">{tourists.filter((t) => t.status === "emergency").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium">High Risk</p>
                <p className="text-2xl font-bold">{tourists.filter((t) => t.riskLevel === "high").length}</p>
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
                placeholder="Search tourists by name, ID, email, or nationality..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by risk" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Levels</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tourists List */}
      <div className="grid gap-4">
        {filteredTourists.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No tourists found</h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== "all" || riskFilter !== "all"
                  ? "Try adjusting your search or filter criteria."
                  : "No tourists registered yet."}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredTourists.map((tourist) => (
            <Card key={tourist.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{tourist.name}</CardTitle>
                    <CardDescription>
                      ID: {tourist.id} • {tourist.nationality}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(tourist.status)}
                    {getRiskBadge(tourist.riskLevel)}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3 text-muted-foreground" />
                      {tourist.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3 w-3 text-muted-foreground" />
                      {tourist.phone}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      {tourist.location.address}
                    </div>
                    <div className="text-muted-foreground">
                      Last seen: {new Date(tourist.lastSeen).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/dashboard/tourists/${tourist.id}`}>
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteTourist(tourist.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Remove
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
