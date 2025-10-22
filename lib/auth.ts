// Authentication utilities
export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("auth_token")
}

export function isAuthenticated(): boolean {
  return getAuthToken() !== null
}

export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("current_user")
  }
}

export interface TestUser {
  id: string
  username: string
  password: string
  role: "authority" | "tourist"
  name: string
}

export const TEST_USERS: TestUser[] = [
  {
    id: "1",
    username: "admin",
    password: "admin123",
    role: "authority",
    name: "Authority Admin",
  },
  {
    id: "2",
    username: "tourist",
    password: "tourist123",
    role: "tourist",
    name: "Tourist User",
  },
  {
    id: "3",
    username: "demo",
    password: "demo",
    role: "authority",
    name: "Demo Authority",
  },
]

export function getCurrentUser(): TestUser | null {
  if (typeof window === "undefined") return null
  const userStr = localStorage.getItem("current_user")
  return userStr ? JSON.parse(userStr) : null
}

export function setCurrentUser(user: TestUser): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("current_user", JSON.stringify(user))
  }
}

export function initializeAuth(): void {
  const token = getAuthToken()
  if (token) {
    // Set the token in the API client
    import("@/lib/api").then(({ apiClient }) => {
      apiClient.setAuthToken(token)
    })
  }
}
