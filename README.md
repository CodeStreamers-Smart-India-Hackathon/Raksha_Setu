# Smart Tourist Safety System - Authority Dashboard

A comprehensive Next.js dashboard for authority users to monitor and manage tourist safety alerts in real-time.

## Features

- **Authentication System**: Secure login for authority users
- **Alerts Management**: View, filter, and verify security alerts
- **Alert Details**: Detailed view with GPS location, sensor data, and blockchain information
- **Risk Heatmap**: Interactive map showing risk distribution with filtering
- **Incident Logging**: Form to log incidents and actions taken
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **Maps**: Google Maps JavaScript API
- **State Management**: React hooks with SWR for data fetching
- **Authentication**: JWT token-based authentication

## Project Structure

\`\`\`
├── app/
│   ├── dashboard/
│   │   ├── alerts/
│   │   │   ├── [id]/page.tsx      # Alert detail page
│   │   │   └── page.tsx           # Alerts list page
│   │   ├── heatmap/
│   │   │   └── page.tsx           # Risk heatmap page
│   │   ├── incidents/
│   │   │   ├── new/page.tsx       # New incident form
│   │   │   └── page.tsx           # Incidents list page
│   │   └── layout.tsx             # Dashboard layout with auth guard
│   ├── login/
│   │   └── page.tsx               # Login page
│   └── page.tsx                   # Root redirect to login
├── components/
│   ├── auth/
│   │   └── auth-guard.tsx         # Authentication guard component
│   ├── layout/
│   │   └── dashboard-layout.tsx   # Main dashboard layout
│   ├── maps/
│   │   ├── alert-map.tsx          # Single alert map component
│   │   └── heatmap.tsx            # Risk heatmap component
│   └── ui/                        # shadcn/ui components
├── lib/
│   ├── api.ts                     # API client
│   ├── auth.ts                    # Authentication utilities
│   ├── mock-data.ts               # Mock data for development
│   └── utils.ts                   # Utility functions
└── types/
    └── api.ts                     # TypeScript type definitions
\`\`\`

## Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001

# Google Maps API Key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# Development mode (optional)
NODE_ENV=development
\`\`\`

## API Endpoints

The dashboard expects these backend endpoints to be available:

- `GET /api/alerts` - Fetch all alerts
- `GET /api/alerts/:id` - Fetch specific alert details
- `POST /api/verify?event_id=<id>` - Verify an alert
- `POST /api/map/heatmap` - Fetch heatmap data with filters
- `POST /api/alerts/:id/log` - Log incident for an alert
- `POST /api/auth/login` - User authentication

## Development Mode

The application includes comprehensive mock data for development:

- **Mock Alerts**: Sample security alerts with various risk levels
- **Mock Heatmap Data**: Sample location-based risk data
- **Mock Incident Logs**: Sample incident reports
- **Simulated API Calls**: All API interactions work with mock data

To run in development mode:

\`\`\`bash
npm install
npm run dev
\`\`\`

The app will be available at `http://localhost:3000`

## Production Setup

1. **Environment Variables**: Set all required environment variables
2. **API Backend**: Ensure all API endpoints are available and functional
3. **Google Maps**: Configure Google Maps API key with proper restrictions
4. **Authentication**: Set up proper JWT token handling
5. **Database**: Ensure database connections are configured for the backend

## Key Features

### Authentication
- JWT token-based authentication
- Automatic token refresh
- Protected routes with auth guards
- Development mode bypass for testing

### Alerts Management
- Real-time alert monitoring
- Risk score visualization
- Status tracking (pending, verified, dismissed)
- Search and filtering capabilities
- One-click alert verification

### Interactive Maps
- Google Maps integration
- Alert location visualization
- Risk heatmap with intensity levels
- Date/time filtering for heatmap data
- Responsive map controls

### Incident Logging
- Structured incident reporting
- Link incidents to specific alerts
- Action tracking and documentation
- Search and filter incident logs

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Follow TypeScript best practices
2. Use the existing component patterns
3. Maintain responsive design principles
4. Add proper error handling
5. Include loading states for async operations

## License

This project is part of the Smart Tourist Safety System and is proprietary software.
