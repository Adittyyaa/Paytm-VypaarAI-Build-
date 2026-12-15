# Paytm Vyapaar AI - Frontend Dashboard

A professional AI-powered business intelligence dashboard for Indian merchants, designed with Paytm's brand identity.

## Features

- **Modern Dashboard**: Clean, professional fintech UI with Paytm theme
- **Real-time Analytics**: Sales trends and transaction analytics with interactive charts
- **KPI Tracking**: Key performance indicators with trend indicators
- **Transaction Management**: Search and filter recent transactions
- **Business Insights**: AI-powered insights preview (demo)
- **Vyapaar Pulse**: Early warning system preview (demo)
- **Responsive Design**: Desktop-first responsive layout

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── layout/          # Layout components (Sidebar, TopNav, MainLayout)
│   │   ├── dashboard/       # Dashboard-specific components
│   │   ├── charts/          # Chart components
│   │   └── common/          # Reusable components (Button, Badge)
│   ├── pages/               # Page components
│   ├── data/                # Mock data and data utilities
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main App component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles with Tailwind
├── package.json
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Design Guidelines

### Color Palette
- Primary Blue: `#00BAF2`
- Navy: `#002970`
- Light Background: `#F5F8FC`
- Text: `#172B4D`
- Border: `#E5EAF1`

### Design Principles
- Clean, structured layouts
- Professional fintech aesthetic
- Consistent spacing and typography
- Subtle shadows and borders
- Lucide icons throughout
- Minimal, purposeful animations

## Mock Data

The dashboard currently uses realistic mock data defined in `src/data/mockData.ts`:
- 30 days of sales data with realistic patterns
- Sample transactions
- Business insights
- Pulse alerts

This data simulates real merchant transaction patterns for demonstration purposes.

## Next Steps

Future phases will include:
1. Backend integration with FastAPI
2. Real-time data from SQLite database
3. AI features using Gemini API
4. Voice interface
5. What-If Simulator
6. Full transaction history
7. Advanced reporting

## Notes

- This is a demo/prototype application
- All data shown is fictional and for demonstration only
- Not connected to real Paytm infrastructure
- Designed for desktop-first experience

## License

This project is a hackathon prototype.
