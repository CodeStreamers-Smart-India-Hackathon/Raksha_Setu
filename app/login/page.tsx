"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

const TEST_USERS = [
  {
    id: "1",
    username: "admin",
    password: "admin123",
    role: "authority" as const,
    name: "Authority Admin",
  },
  {
    id: "2",
    username: "tourist",
    password: "tourist123",
    role: "tourist" as const,
    name: "Tourist User",
  },
  {
    id: "3",
    username: "demo",
    password: "demo",
    role: "authority" as const,
    name: "Demo Authority",
  },
]

export default function LoginPage() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleTestUserLogin = (user: (typeof TEST_USERS)[0]) => {
    localStorage.setItem("auth_token", `mock_token_${user.id}`)
    localStorage.setItem("current_user", JSON.stringify(user))

    if (user.role === "tourist") {
      router.push("/tourist")
    } else {
      router.push("/dashboard/alerts")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const testUser = TEST_USERS.find(
        (user) => user.username === credentials.username && user.password === credentials.password,
      )

      if (testUser) {
        handleTestUserLogin(testUser)
        return
      }

      // Fallback for any credentials in development
      localStorage.setItem("auth_token", "mock_token_123")
      localStorage.setItem(
        "current_user",
        JSON.stringify({
          id: "fallback",
          username: credentials.username,
          password: "",
          role: "authority",
          name: credentials.username,
        }),
      )
      router.push("/dashboard/alerts")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground text-2xl">🛡️</span>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">System Login</CardTitle>
          <CardDescription>Smart Tourist Safety System</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "👁️" : "🙈"}
                </Button>
              </div>
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 space-y-3">
            <div className="text-center">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Quick Test Login</span>
                </div>
              </div>
            </div>

            <div className="grid gap-2">
              {TEST_USERS.map((user) => (
                <Button
                  key={user.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleTestUserLogin(user)}
                  className="justify-start"
                >
                  <span className="mr-2">👤</span>
                  <div className="text-left">
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {user.username} • {user.role}
                    </div>
                  </div>
                </Button>
              ))}
            </div>

            <div className="p-3 bg-muted rounded-md">
              <p className="text-sm text-muted-foreground">
                <strong>Development Mode:</strong> Click any test user above or use any credentials
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
