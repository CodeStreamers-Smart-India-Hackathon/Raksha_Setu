"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const emergencyTypes = [
  { value: "medical", label: "Medical Emergency", color: "bg-red-500" },
  { value: "security", label: "Security Threat", color: "bg-orange-500" },
  { value: "accident", label: "Accident", color: "bg-yellow-500" },
  { value: "lost", label: "Lost/Stranded", color: "bg-blue-500" },
  { value: "harassment", label: "Harassment", color: "bg-purple-500" },
  { value: "other", label: "Other Emergency", color: "bg-gray-500" },
]

export default function SOSPage() {
  const [isEmergency, setIsEmergency] = useState(false)
  const [formData, setFormData] = useState({
    type: "",
    location: "",
    description: "",
    contact: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleEmergencyAlert = async () => {
    setIsSubmitting(true)
    // Simulate emergency alert
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsEmergency(true)
    setIsSubmitting(false)
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    // Reset form or show success message
  }

  if (isEmergency) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="border-red-200 bg-red-50">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-2xl">🚨</span>
            </div>
            <CardTitle className="text-red-700">Emergency Alert Sent!</CardTitle>
            <CardDescription className="text-red-600">
              Your emergency alert has been sent to nearby authorities and emergency services.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white p-4 rounded-lg border">
              <h3 className="font-semibold mb-2">What happens next:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Emergency services have been notified
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Your location has been shared with authorities
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  Help is on the way - stay calm and safe
                </li>
              </ul>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEmergency(false)} className="flex-1">
                Report Another Issue
              </Button>
              <Button asChild className="flex-1">
                <a href="tel:911">Call Emergency Services</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Emergency SOS</h1>
        <p className="text-muted-foreground">Get immediate help in emergency situations</p>
      </div>

      {/* Emergency Button */}
      <Card className="border-red-200">
        <CardHeader className="text-center">
          <CardTitle className="text-red-700">Immediate Emergency</CardTitle>
          <CardDescription>Press this button if you need immediate help</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button
            size="lg"
            className="w-32 h-32 rounded-full bg-red-500 hover:bg-red-600 text-white text-xl font-bold"
            onClick={handleEmergencyAlert}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="animate-spin w-8 h-8 border-4 border-white border-t-transparent rounded-full"></div>
            ) : (
              <>
                🚨<br />
                SOS
              </>
            )}
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            This will immediately alert authorities with your location
          </p>
        </CardContent>
      </Card>

      {/* Report Form */}
      <Card>
        <CardHeader>
          <CardTitle>Report an Issue</CardTitle>
          <CardDescription>Provide details about your situation for appropriate assistance</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <Label htmlFor="emergency-type">Type of Emergency</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select emergency type" />
                </SelectTrigger>
                <SelectContent>
                  {emergencyTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${type.color}`}></div>
                        {type.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="location">Current Location</Label>
              <Input
                id="location"
                placeholder="Enter your current location or address"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="contact">Contact Number</Label>
              <Input
                id="contact"
                type="tel"
                placeholder="Your phone number"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your situation in detail..."
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                  Sending Report...
                </>
              ) : (
                "Send Report"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4">
          <Button variant="outline" className="w-full bg-transparent" asChild>
            <a href="tel:911">📞 Call 911</a>
          </Button>
        </Card>
        <Card className="p-4">
          <Button variant="outline" className="w-full bg-transparent" asChild>
            <a href="sms:911">💬 Text 911</a>
          </Button>
        </Card>
      </div>
    </div>
  )
}
