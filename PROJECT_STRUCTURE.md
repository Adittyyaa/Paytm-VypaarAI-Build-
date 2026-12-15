# Paytm Vyapaar AI - Project Structure

## Overview
This is a professional AI-powered business intelligence dashboard for Indian merchants, designed with Paytm's brand identity. Currently implementing Phase 1: Frontend Dashboard.

## Directory Structure

```
PaytmVypaarAI/
├── frontend/                        # React + Vite + TypeScript frontend
│   ├── dist/                       # Production build output
│   ├── node_modules/               # Dependencies
│   ├── public/                     # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/            # Layout components
│   │   │   │   ├── Sidebar.tsx    # Left navigation sidebar
│   │   │   │   ├── TopNav.tsx     # Top navigation bar
│   │   │   │   └── MainLayout.tsx # Main layout wrapper
│   │   │   ├── dashboard/         # Dashboard-specific components
│   │   │   │   ├── KPICard.tsx                # KPI metric cards
│   │   │   │   ├── SalesAnalytics.tsx         # Sales analytics section
│   │   │   │   ├── TransactionTable.tsx       # Transaction list table
│   │   │   │   ├── BusinessInsights.tsx       # AI insights preview
│   │   │   │   └── VyapaarPulsePreview.tsx    # Pulse alerts preview
│   │   │   ├── charts/            # Chart components
│   │   │   │   └── SalesChart.tsx # Recharts implementation
│   │   │   └── common/            # Reusable UI components
│   │   │       ├── Button.tsx     # Button component
│   │   │       └── Badge.tsx      # Badge/status component
│   │   ├── pages/
│   │   │   └── Dashboard.tsx      # Main dashboard page
│   │   ├── data/
│   │   │   └── mockData.ts        # Realistic mock data
│   │   ├── types/
│   │   │   └── index.ts           # TypeScript type definitions
│   │   ├── App.tsx                # Root app component
│   │   ├── main.tsx               # Application entry point
│   │   └── index.css              # Global styles with Tailwind
│   ├── package.json               # Dependencies and scripts
│   ├── postcss.config.js          # PostCSS configuration
│   ├── tsconfig.json              # TypeScript configuration
│   ├── vite.config.ts             # Vite bundler configuration
│   └── README.md                  # Frontend documentation
├── PROJECT_STRUCTURE.md           # This file
└── README.md                      # Project overview (to be created)
```

## Technology Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS v4** - Utility-first styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Design System
- **Primary Color:** #00BAF2 (Paytm Blue)
- **Navy:** #002970
- **Light Background:** #F5F8FC
- **Text:** #172B4D
- **Border:** #E5EAF1

## Current Features (Phase 1)

### ✅ Implemented
1. **Professional Layout**
   - Sidebar navigation with 9 menu items
   - Top navigation with date range selector
   - Notification and profile dropdowns
   - Responsive desktop design

2. **Dashboard Overview**
   - Personalized greeting
   - Business overview summary
   - Date range filtering

3. **KPI Cards** (4 metrics)
   - Total Sales
   - Total Transactions
   - Average Transaction Value
   - Sales Growth
   - Trend indicators with percentage changes

4. **Sales Analytics**
   - Interactive line/bar charts
   - Revenue and transaction volume views
   - Daily/weekly/monthly period toggles
   - 30-day sales data visualization

5. **Transaction Table**
   - Recent transactions list
   - Search functionality
   - Status filtering
   - Payment method display
   - Status badges

6. **Business Insights**
   - 3 AI-powered insight cards
   - Positive/neutral/negative indicators
   - Based on transaction patterns

7. **Vyapaar Pulse Preview**
   - 3 early-warning alert cards
   - Severity indicators (info/warning/success)
   - Suggested actions

### Mock Data
- 30 days of realistic sales data with patterns
- Weekend sales spikes
- Day-of-week variations
- 8 sample transactions
- 3 business insights
- 3 pulse alerts

## Development Commands

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## URLs
- **Development:** http://localhost:5173/
- **Production Preview:** http://localhost:4173/

## Future Phases

### Phase 2: Backend Setup
- SQLite database with SQLAlchemy
- Transaction data models
- Merchant profiles

### Phase 3: API Development
- FastAPI backend
- REST API endpoints
- Database integration
- Connect React frontend to backend

### Phase 4: AI Assistant
- Gemini API integration
- Natural language query processing
- Context-aware responses

### Phase 5: Vyapaar Pulse
- Real-time transaction analysis
- Pattern detection algorithms
- Anomaly detection
- Proactive alerts

### Phase 6: Sales Forecasting
- Time series analysis
- Predictive models
- Scenario planning

### Phase 7: Voice Interface
- Browser Speech Recognition
- Text-to-Speech
- Hindi/English/Hinglish support

### Phase 8: What-If Simulator
- Interactive scenario modeling
- Revenue projections
- Business planning tools

### Phase 9: Production
- Testing
- Bug fixes
- Performance optimization
- Deployment

## Design Principles

✅ **Do:**
- Use Paytm blue (#00BAF2) as primary brand color
- Maintain professional fintech aesthetic
- Keep layouts clean and structured
- Use consistent spacing (Tailwind utilities)
- Use Lucide icons throughout
- Implement subtle shadows and borders
- Maintain excellent visual hierarchy

❌ **Avoid:**
- Excessive gradients
- Random decorative graphics
- Oversized headings
- Too many floating cards
- Unnecessary animations
- Generic AI dashboard layouts
- Fake metrics without data

## Notes

- This is a **demo/prototype** application
- All data is **fictional** for demonstration
- **Not connected** to real Paytm infrastructure
- Designed for **desktop-first** experience
- Built for **hackathon** demonstration

## Status

**Current Phase:** Phase 1 Complete ✅  
**Next Phase:** Backend Development (Phase 2)  
**Last Updated:** December 15, 2026
