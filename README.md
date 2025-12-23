# Weather App 🌤️

A modern, real-time weather application built with React and TanStack ecosystem. Get accurate weather forecasts, search locations worldwide, and view detailed weather information with a beautiful video background interface.

## 🌐 Live Preview

Check out the live application: **[https://weather-app.faizmuttaqin.com/](https://weather-app.faizmuttaqin.com/)**

## ✨ Features

- **Real-time Weather Data** - Get current weather conditions and 3-day forecasts
- **Location Search** - Search for any city worldwide with autocomplete suggestions
- **Detailed Weather Info** - View temperature, humidity, wind speed, visibility, pressure, and UV index
- **Air Quality Index** - Monitor air quality with AQI readings
- **Hourly Forecast** - See hour-by-hour weather predictions
- **Beautiful UI** - Video background with glassmorphism design
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Indonesian Language** - Interface in Bahasa Indonesia

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **TanStack Router** - File-based routing
- **TanStack Query** - Data fetching and caching
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **Shadcn UI** - UI components
- **Lucide React** - Icons
- **WeatherAPI.com** - Weather data provider

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/faiz-muttaqin/weather-app.git
cd weather-app
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env` file in the root directory:
```bash
VITE_API_KEY=your_weatherapi_key_here
```

Get your free API key from [WeatherAPI.com](https://www.weatherapi.com/)

4. Run the development server:
```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## 📦 Available Scripts

```bash
pnpm dev          # Start development server on port 3000
pnpm build        # Build for production (outputs to docs/)
pnpm serve        # Preview production build
pnpm test         # Run tests with Vitest
pnpm lint         # Lint code with Biome
pnpm format       # Format code with Biome
pnpm check        # Check code quality with Biome
```

## 🏗️ Project Structure

```
src/
├── components/        # React components
│   ├── ui/           # Shadcn UI components
│   └── Header.tsx    # Header component
├── hooks/            # Custom React hooks
│   └── useWeather.ts # Weather API hooks
├── routes/           # TanStack Router pages
│   ├── __root.tsx    # Root layout
│   ├── index.tsx     # Home page (weather app)
│   └── demo/         # Demo routes (can be deleted)
├── types/            # TypeScript type definitions
│   └── weather.ts    # Weather API types
├── lib/              # Utility functions
└── main.tsx          # App entry point
```

## 🔑 Key Features Explained

### Weather Data Fetching

The app uses TanStack Query for efficient data fetching with automatic caching and background updates:

```typescript
// Fetch 3-day weather forecast
const { data, isLoading, error } = useWeatherForecast('Jakarta', 3)

// Search locations with debouncing
const { data: searchResults } = useSearchLocation(query)
```

### Location Search

- Debounced search input (500ms delay)
- Minimum 3 characters to trigger search
- Autocomplete dropdown with location suggestions
- Shows city, region, and country information

### Responsive Design

- Mobile-first approach
- Adaptive layouts for different screen sizes
- Touch-friendly interface
- Optimized video background for performance

## 🎨 Styling

The app uses:
- **Tailwind CSS 4** - Utility-first CSS framework
- **Shadcn UI** - Pre-built accessible components
- **Custom animations** - Smooth transitions and effects
- **Glassmorphism** - Modern frosted glass effect

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_KEY` | WeatherAPI.com API key | Yes |

## 🧹 Demo Files

The `src/routes/demo/` directory contains example files demonstrating TanStack features:
- `form.simple.tsx` - Simple form example
- `form.address.tsx` - Address form example
- `table.tsx` - TanStack Table example
- `tanstack-query.tsx` - TanStack Query example

These can be safely deleted if not needed.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Faiz Muttaqin**
- Website: [faizmuttaqin.com](https://faizmuttaqin.com)
- GitHub: [@faiz-muttaqin](https://github.com/faiz-muttaqin)

## 🙏 Acknowledgments

- [WeatherAPI.com](https://www.weatherapi.com/) for weather data
- [TanStack](https://tanstack.com/) for amazing React tools
- [Shadcn](https://ui.shadcn.com/) for beautiful UI components
