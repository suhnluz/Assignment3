# Climate-Driven Infectious Disease Prediction Platform

An AI-powered web system designed to forecast the spread of climate-sensitive infectious diseases (malaria and dengue) 1-2 weeks in advance.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling with earth-tone color palette
- **SQLite** - Database for storing risk predictions
- **better-sqlite3** - SQLite driver for Node.js

## Project Structure

```
├── app/
│   ├── about/          # About page
│   ├── contact/        # Contact page with form validation
│   ├── globals.css     # Global styles with Tailwind
│   ├── layout.tsx      # Root layout with Header/Footer
│   └── page.tsx        # Home page with risk map
├── components/
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Footer component
│   ├── RiskMap.tsx     # Interactive risk map dashboard
│   ├── KeyFeatures.tsx # Key features section
│   └── QuickStats.tsx  # Quick statistics cards
├── lib/
│   └── db.ts           # Database utilities and queries
├── scripts/
│   └── init-db.js      # Database initialization script
└── database/
    └── predictions.db  # SQLite database (generated)
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Initialize the database:
```bash
npm run db:init
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Must-Have Features (Implemented)

✅ **Interactive Risk Map Dashboard**
- Displays predicted hotspots with color-coded overlays
- Shows risk levels (Low, Medium, High, Critical)
- Displays detailed information for each region

✅ **Three-Page Website Structure**
- **Home**: Overview, risk map, key features, quick stats
- **About**: Technical description, model inputs, system architecture
- **Contact**: Contact form with JavaScript validation

✅ **JavaScript-Based Interaction**
- Form validation on Contact page
- Real-time error messages
- Success feedback

✅ **Sample Data Display**
- 10 sample risk predictions from SQLite database
- Quick statistics cards
- Climate data (temperature, humidity, rainfall)

## Database Schema

### risk_predictions
- `id` - Primary key
- `region` - Geographic region name
- `disease_type` - Disease (Malaria/Dengue)
- `risk_level` - Risk level (Low/Medium/High/Critical)
- `risk_score` - Risk score (0-100)
- `forecast_date` - Forecast date
- `temperature` - Temperature in Celsius
- `humidity` - Humidity percentage
- `rainfall` - Rainfall in mm
- `created_at` - Timestamp

### quick_stats
- `id` - Primary key (always 1)
- `total_hotspots` - Total number of hotspots
- `high_risk_areas` - Number of high-risk areas
- `forecast_days` - Forecast period in days
- `diseases_tracked` - Number of diseases tracked

## Design Guidelines

- **Color Palette**: Earth-tone colors (browns, tans, greens)
- **Layout**: Clean, minimal design
- **Typography**: Clear visual hierarchy
- **Accessibility**: Accessible font sizes, keyboard navigation

## Development

### Build for Production

```bash
npm run build
npm start
```

### Database Management

The database is automatically initialized on first run. To reset the database:

```bash
npm run db:init
```

## Notes

- The AI model is mocked with static JSON data stored in SQLite
- No backend API required - all data is served from SQLite
- Form submissions are logged to console (no actual email sending)

## License

This project is created for educational purposes as part of Assignment 3.


