# CyberShield

CyberShield is a website analysis and cybersecurity intelligence platform that analyzes website performance and technical health using Google PageSpeed Insights APIs and future security assessment modules.

## Features
- **Website Performance Analyzer**: Enter a URL to get an instant breakdown of Performance, SEO, Accessibility, and Best Practices. Also provides Core Web Vitals, Opportunities, and Diagnostics.

## Architecture
The application is split into a React frontend and a Node.js Express backend. 
See [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) for detailed architecture documentation.

## Prerequisites
- Node.js (v18+)
- Google PageSpeed API Key

## Environment Variables
Create a `.env` file in the `backend` directory:
```env
PORT=5000
GOOGLE_PAGESPEED_API_KEY=your_api_key_here
```

## Setup & Installation
1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

## Running the Application
1. Start the backend:
   ```bash
   cd backend
   npm run dev
   ```
2. Start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```
3. Open http://localhost:5173 in your browser.
