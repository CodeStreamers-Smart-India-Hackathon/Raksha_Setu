// Mock data for development mode
import type { Alert, AlertDetail, HeatmapPoint, IncidentLog } from "@/types/api"

export const mockAlerts: Alert[] = [
  {
    event_id: "evt_001",
    tourist_id: "tourist_123",
    risk_score: 85,
    status: "pending",
    timestamp: "2024-01-15T10:30:00Z",
    location: { lat: 40.7128, lng: -74.006 },
    description: "High risk area detected near Times Square",
  },
  {
    event_id: "evt_002",
    tourist_id: "tourist_456",
    risk_score: 65,
    status: "verified",
    timestamp: "2024-01-15T09:15:00Z",
    location: { lat: 40.7589, lng: -73.9851 },
    description: "Suspicious activity reported in Central Park",
  },
  {
    event_id: "evt_003",
    tourist_id: "tourist_789",
    risk_score: 92,
    status: "pending",
    timestamp: "2024-01-15T11:45:00Z",
    location: { lat: 40.7505, lng: -73.9934 },
    description: "Emergency situation detected near Broadway",
  },
]

export const mockAlertDetail: AlertDetail = {
  ...mockAlerts[0],
  event_hash: "hash_abc123def456",
  anchored_tx: "tx_789xyz012",
  verification_result: {
    verified: false,
    verified_at: "",
    verified_by: "",
  },
  payload: {
    sensor_data: {
      temperature: 25.5,
      humidity: 60,
      noise_level: 75,
      crowd_density: "high",
    },
    threat_level: "high",
    additional_info: "Multiple sensors triggered simultaneously",
  },
}

export const mockHeatmapData: HeatmapPoint[] = [
  {
    lat: 40.7128,
    lng: -74.006,
    intensity: 0.8,
    timestamp: "2024-01-15T10:30:00Z",
    risk_level: "high",
  },
  {
    lat: 40.7589,
    lng: -73.9851,
    intensity: 0.6,
    timestamp: "2024-01-15T09:15:00Z",
    risk_level: "medium",
  },
  {
    lat: 40.7505,
    lng: -73.9934,
    intensity: 0.9,
    timestamp: "2024-01-15T11:45:00Z",
    risk_level: "critical",
  },
]

export const mockIncidentLogs: IncidentLog[] = [
  {
    id: "log_001",
    alert_id: "evt_001",
    description: "Investigated the reported high-risk area",
    action_taken: "Deployed additional security personnel",
    logged_by: "Officer Smith",
    logged_at: "2024-01-15T12:00:00Z",
  },
]

// Development mode flag
export const isDevelopmentMode = process.env.NODE_ENV === "development"
