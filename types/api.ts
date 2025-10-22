// TypeScript types for Smart Tourist Safety System API responses

export interface Alert {
  event_id: string
  tourist_id: string
  risk_score: number
  status: "pending" | "verified" | "dismissed"
  timestamp: string
  location: {
    lat: number
    lng: number
  }
  description?: string
}

export interface AlertDetail extends Alert {
  event_hash: string
  anchored_tx?: string
  verification_result?: {
    verified: boolean
    verified_at: string
    verified_by: string
  }
  payload: {
    sensor_data: any
    threat_level: string
    additional_info: string
  }
}

export interface HeatmapPoint {
  lat: number
  lng: number
  intensity: number
  timestamp: string
  risk_level: "low" | "medium" | "high" | "critical"
}

export interface IncidentLog {
  id: string
  alert_id: string
  description: string
  action_taken: string
  logged_by: string
  logged_at: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface HeatmapFilters {
  start_date: string
  end_date: string
  risk_level?: string[]
}
