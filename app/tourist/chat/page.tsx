"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getCurrentUser } from "@/lib/auth"
import { useRouter } from "next/navigation"

const BotpressWebchat = () => {
  useEffect(() => {
    // Load Botpress webchat script
    const script = document.createElement("script")
    script.src =
      "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/09/16/04/20250916044304-C31PAPO7.json"
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup script on unmount
      document.body.removeChild(script)
    }
  }, [])

  return (
    <div className="w-full h-[600px] border rounded-lg overflow-hidden">
      <iframe
        src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/09/16/04/20250916044304-C31PAPO7.json"
        width="100%"
        height="100%"
        frameBorder="0"
        title="Raksha Setu Safety Assistant"
        className="w-full h-full"
      />
    </div>
  )
}

const QUICK_ACTIONS = [
  { text: "Emergency help", emoji: "🆘" },
  { text: "Find safe routes", emoji: "🗺️" },
  { text: "Local emergency numbers", emoji: "📞" },
  { text: "Weather updates", emoji: "🌤️" },
  { text: "Safety tips", emoji: "💡" },
  { text: "Report incident", emoji: "⚠️" },
]

export default function TouristChat() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }
    setUser(currentUser)
  }, [router])

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Safety Chat</h1>
          <p className="text-muted-foreground">Get instant help and safety information</p>
        </div>
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          🟢 Online
        </Badge>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">🤖</span>
              Raksha Setu Assistant
            </CardTitle>
            <CardDescription>AI-powered safety assistant available 24/7 - Powered by Botpress</CardDescription>
          </CardHeader>
          <CardContent>
            <BotpressWebchat />
          </CardContent>
        </Card>

        {/* Quick Actions & Info */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common safety requests</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {QUICK_ACTIONS.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start bg-transparent"
                  onClick={() => {
                    alert(`Type "${action.text}" in the chat to get help with this topic.`)
                  }}
                >
                  <span className="mr-2">{action.emoji}</span>
                  {action.text}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Emergency Contacts</CardTitle>
              <CardDescription>Quick access numbers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Police:</span>
                  <span className="font-medium">911</span>
                </div>
                <div className="flex justify-between">
                  <span>Medical:</span>
                  <span className="font-medium">911</span>
                </div>
                <div className="flex justify-between">
                  <span>Tourist Helpline:</span>
                  <span className="font-medium">1-800-HELP</span>
                </div>
                <div className="flex justify-between">
                  <span>Embassy:</span>
                  <span className="font-medium">+91-11-2419-8000</span>
                </div>
              </div>
              <Button variant="destructive" size="sm" className="w-full">
                🆘 Emergency Call
              </Button>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <div className="text-2xl">💬</div>
                <h3 className="font-semibold text-blue-800">Powered by Botpress</h3>
                <p className="text-xs text-blue-700">Advanced AI chatbot for instant safety assistance</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
