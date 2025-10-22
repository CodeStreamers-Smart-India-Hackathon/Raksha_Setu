"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { getCurrentUser } from "@/lib/auth"
import { useRouter } from "next/navigation"

export default function TouristProfile() {
  const [user, setUser] = useState<any>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isNewUser, setIsNewUser] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    nationality: "",
    passportNumber: "",
    emergencyContacts: [
      { name: "", phone: "", relationship: "", isPrimary: true },
      { name: "", phone: "", relationship: "", isPrimary: false },
    ],
    medicalInfo: "",
    allergies: "",
    preferences: {
      locationSharing: true,
      pushNotifications: true,
      emergencyAutoCall: false,
      riskLevelAlerts: "high",
    },
  })
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }

    // Check if user profile is complete
    if (!currentUser.profileComplete) {
      setIsNewUser(true)
      setIsEditing(true)
    }

    setUser(currentUser)
    // Pre-fill form with existing data
    setFormData((prev) => ({
      ...prev,
      name: currentUser.name || "",
      email: currentUser.email || "",
    }))
  }, [router])

  const handleSave = async () => {
    // Simulate saving profile
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsEditing(false)
    setIsNewUser(false)
    // Update user object
    setUser((prev) => ({ ...prev, profileComplete: true, ...formData }))
  }

  const addEmergencyContact = () => {
    setFormData((prev) => ({
      ...prev,
      emergencyContacts: [...prev.emergencyContacts, { name: "", phone: "", relationship: "", isPrimary: false }],
    }))
  }

  const removeEmergencyContact = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.filter((_, i) => i !== index),
    }))
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (isNewUser) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Welcome to Raksha Setu!</h1>
          <p className="text-muted-foreground mt-2">Let's set up your safety profile to keep you protected</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Complete Your Profile</CardTitle>
            <CardDescription>This information helps us provide better safety assistance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nationality">Nationality *</Label>
                <Select
                  value={formData.nationality}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, nationality: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your nationality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="au">Australia</SelectItem>
                    <SelectItem value="de">Germany</SelectItem>
                    <SelectItem value="fr">France</SelectItem>
                    <SelectItem value="in">India</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="passport">Passport Number (Optional)</Label>
                <Input
                  id="passport"
                  value={formData.passportNumber}
                  onChange={(e) => setFormData((prev) => ({ ...prev, passportNumber: e.target.value }))}
                  placeholder="Enter passport number"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Emergency Contacts</h3>
              {formData.emergencyContacts.map((contact, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">
                      Contact {index + 1} {contact.isPrimary && "(Primary)"}
                    </h4>
                    {index > 1 && (
                      <Button variant="outline" size="sm" onClick={() => removeEmergencyContact(index)}>
                        Remove
                      </Button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-3 gap-3">
                    <Input
                      placeholder="Full Name"
                      value={contact.name}
                      onChange={(e) => {
                        const newContacts = [...formData.emergencyContacts]
                        newContacts[index].name = e.target.value
                        setFormData((prev) => ({ ...prev, emergencyContacts: newContacts }))
                      }}
                    />
                    <Input
                      placeholder="Phone Number"
                      value={contact.phone}
                      onChange={(e) => {
                        const newContacts = [...formData.emergencyContacts]
                        newContacts[index].phone = e.target.value
                        setFormData((prev) => ({ ...prev, emergencyContacts: newContacts }))
                      }}
                    />
                    <Select
                      value={contact.relationship}
                      onValueChange={(value) => {
                        const newContacts = [...formData.emergencyContacts]
                        newContacts[index].relationship = value
                        setFormData((prev) => ({ ...prev, emergencyContacts: newContacts }))
                      }}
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
              ))}
              <Button variant="outline" onClick={addEmergencyContact} className="w-full bg-transparent">
                Add Another Contact
              </Button>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Medical Information (Optional)</h3>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="medical">Medical Conditions</Label>
                  <Textarea
                    id="medical"
                    placeholder="List any medical conditions, medications, or important health information..."
                    value={formData.medicalInfo}
                    onChange={(e) => setFormData((prev) => ({ ...prev, medicalInfo: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="allergies">Allergies</Label>
                  <Input
                    id="allergies"
                    placeholder="Food allergies, drug allergies, etc."
                    value={formData.allergies}
                    onChange={(e) => setFormData((prev) => ({ ...prev, allergies: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Safety Preferences</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Location Sharing</Label>
                    <p className="text-sm text-muted-foreground">Allow authorities to track your location</p>
                  </div>
                  <Switch
                    checked={formData.preferences.locationSharing}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({
                        ...prev,
                        preferences: { ...prev.preferences, locationSharing: checked },
                      }))
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive safety alerts and updates</p>
                  </div>
                  <Switch
                    checked={formData.preferences.pushNotifications}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({
                        ...prev,
                        preferences: { ...prev.preferences, pushNotifications: checked },
                      }))
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Emergency Auto-Call</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically call emergency services in critical situations
                    </p>
                  </div>
                  <Switch
                    checked={formData.preferences.emergencyAutoCall}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({
                        ...prev,
                        preferences: { ...prev.preferences, emergencyAutoCall: checked },
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            <Button onClick={handleSave} className="w-full" size="lg">
              Complete Profile Setup
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">Manage your account and safety preferences</p>
        </div>
        <Button variant={isEditing ? "default" : "outline"} onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "Save Changes" : "Edit Profile"}
        </Button>
      </div>

      {/* Profile Info */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Your basic profile details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={user.name} disabled={!isEditing} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={user.email || "tourist@example.com"} disabled={!isEditing} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" defaultValue="+1 (555) 123-4567" disabled={!isEditing} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality</Label>
              <Input id="nationality" defaultValue="United States" disabled={!isEditing} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="passport">Passport Number (Optional)</Label>
              <Input id="passport" defaultValue="" disabled={!isEditing} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Safety Status */}
      <Card>
        <CardHeader>
          <CardTitle>Safety Status</CardTitle>
          <CardDescription>Current safety information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">✅</span>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Safe Location
            </Badge>
            <p className="text-sm text-muted-foreground mt-2">Last updated: 2 minutes ago</p>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Risk Level:</span>
              <span className="text-green-600 font-medium">Low</span>
            </div>
            <div className="flex justify-between">
              <span>Alerts Active:</span>
              <span className="font-medium">0</span>
            </div>
            <div className="flex justify-between">
              <span>Emergency Contacts:</span>
              <span className="font-medium">3</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Emergency Contacts</CardTitle>
          <CardDescription>People to contact in case of emergency</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {user.emergencyContacts.map((contact: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">
                    {contact.name} ({contact.relationship})
                  </p>
                  <p className="text-sm text-muted-foreground">{contact.phone}</p>
                </div>
                <Badge variant="outline">{contact.isPrimary ? "Primary" : "Secondary"}</Badge>
              </div>
            ))}
          </div>
          {isEditing && (
            <Button variant="outline" className="w-full bg-transparent">
              Add Emergency Contact
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Safety Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Safety Preferences</CardTitle>
          <CardDescription>Customize your safety settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Location Sharing</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {user.preferences.locationSharing ? "ON" : "OFF"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Push Notifications</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {user.preferences.pushNotifications ? "ON" : "OFF"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Emergency Auto-Call</span>
              <Badge variant="outline">{user.preferences.emergencyAutoCall ? "ON" : "OFF"}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Risk Level Alerts</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {user.preferences.riskLevelAlerts.toUpperCase()}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
