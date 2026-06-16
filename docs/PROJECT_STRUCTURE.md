# CyberShield Project Structure

This document outlines the directory structure and responsibilities of modules in the CyberShield platform.

```text
cybershield/
├── frontend/             # React (Vite) frontend application
│   ├── public/           # Static assets
│   ├── src/
│   │   ├── components/   # Reusable UI components (AnalyzerDashboard)
│   │   ├── services/     # API integration services
│   │   ├── App.jsx       # Main application entry point
│   │   └── main.jsx      # React DOM rendering
├── backend/              # Node.js (Express) backend application
│   ├── controllers/      # HTTP request handlers mapping inputs to services
│   ├── routes/           # Express router definitions mapping URLs to controllers
│   ├── services/         # Core business logic and external API integrations
│   └── index.js          # Express app entry point
└── docs/                 # Project documentation
```

## Module Responsibilities

### Frontend
- **Purpose**: Provide the User Interface for the CyberShield platform.
- **Responsibilities**: Capture user input, render performance data, show loading/error states.
- **Input**: User actions (e.g., entering a URL).
- **Output**: Visual dashboards using Material UI.
- **Dependencies**: React, Vite, Material UI (@mui/material), Axios.

#### `frontend/src/components/AnalyzerDashboard.jsx`
- **Purpose**: Renders the Website Performance Analyzer.
- **Responsibilities**: Validates URLs, triggers API requests, displays response metrics.

#### `frontend/src/services/api.js`
- **Purpose**: Manages all outgoing HTTP requests from the frontend.
- **Responsibilities**: Calls backend endpoints, handles generic HTTP errors.

### Backend
- **Purpose**: Serves as the API gateway and logic layer for the platform.
- **Responsibilities**: Validate requests, orchestrate external API calls, transform data for the frontend.
- **Input**: HTTP requests from the frontend.
- **Output**: JSON responses (DTOs) tailored for the frontend.
- **Dependencies**: Express, Cors, Dotenv.

#### `backend/controllers/pagespeedController.js`
- **Purpose**: Handles PageSpeed analysis requests.
- **Responsibilities**: Validates the incoming URL, calls `pagespeedService`, maps the external response to a clean DTO, handles errors.
- **Input**: `req.body.url`
- **Output**: Transformed JSON response.

#### `backend/routes/pagespeed.js`
- **Purpose**: Defines PageSpeed endpoints.
- **Responsibilities**: Routes `POST /api/pagespeed/analyze` to the controller.

#### `backend/services/pagespeedService.js`
- **Purpose**: Integrates with Google PageSpeed Insights.
- **Responsibilities**: Makes the external HTTP call using native `fetch` (or axios), returns raw API response to the controller.
- **Dependencies**: Google PageSpeed API, `GOOGLE_PAGESPEED_API_KEY` env var.
