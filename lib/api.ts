// API client for Smart Tourist Safety System

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001"

interface Alert {
  id: string
  // other alert properties
}

interface AlertDetail {
  id: string
  // other alert detail properties
}

interface IncidentLog {
  id: string
  // other incident log properties
}

type HeatmapFilters = {}

type HeatmapPoint = {}

class ApiClient {
  private baseUrl: string
  private authToken: string | null = null

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  setAuthToken(token: string) {
    this.authToken = token
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (this.authToken) {
      headers.Authorization = `Bearer ${this.authToken}`
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }

  // Alert endpoints
  async getAlerts() {
    return this.request<Alert[]>("/api/alerts")
  }

  async getAlert(id: string) {
    return this.request<AlertDetail>(`/api/alerts/${id}`)
  }

  async verifyAlert(eventId: string) {
    return this.request<{ success: boolean; message: string }>(`/api/verify?event_id=${eventId}`, {
      method: "POST",
    })
  }

  async logIncident(alertId: string, data: { description: string; action_taken: string }) {
    return this.request<IncidentLog>(`/api/alerts/${alertId}/log`, {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // Heatmap endpoint
  async getHeatmapData(filters: HeatmapFilters) {
    return this.request<HeatmapPoint[]>("/api/map/heatmap", {
      method: "POST",
      body: JSON.stringify(filters),
    })
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
