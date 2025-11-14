import { createFileRoute } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import { useWeatherForecast, useSearchLocation } from '../hooks/useWeather'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { Search, MapPin, Wind, Droplets, Eye, Gauge, Sun, Moon, CloudRain } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: WeatherApp,
})

function WeatherApp() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('Jakarta')
  const [debouncedQuery, setDebouncedQuery] = useState('')

  // Debounce search query
  useMemo(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, 500)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const { data: searchResults } = useSearchLocation(debouncedQuery)
  const { data: weatherData, isLoading: weatherLoading, error } = useWeatherForecast(selectedLocation, 3)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setSelectedLocation(searchQuery)
      setSearchQuery('')
    }
  }

  const handleLocationSelect = (locationName: string) => {
    setSelectedLocation(locationName)
    setSearchQuery('')
  }

  return (
    <div className="min-h-screen relative overflow-hidden p-4 md:p-8">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="/videoplayback.mp4" type="video/mp4" />
      </video>
      
      {/* Gradient Overlay - Dark top to transparent bottom */}
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-black/70 via-black/40 to-transparent -z-10" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">Weather App</h1>
          <p className="text-blue-100 drop-shadow-md">Informasi Cuaca Terkini & Akurat</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Cari lokasi... (contoh: Jakarta, London, New York)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
            <Button type="submit" size="lg" className="px-6">
              Cari
            </Button>
          </form>

          {/* Search Results Dropdown */}
          {searchQuery && searchResults && searchResults.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
              {searchResults.map((location) => (
                <button
                  key={location.id}
                  type="button"
                  onClick={() => handleLocationSelect(location.name)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-100 flex items-center gap-2 border-b last:border-b-0"
                >
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <div>
                    <div className="font-medium">{location.name}</div>
                    <div className="text-sm text-gray-500">
                      {location.region}, {location.country}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading State */}
        {weatherLoading && (
          <div className="text-center text-white text-xl">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4" />
            Memuat data cuaca...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-500 text-white p-4 rounded-lg text-center">
            Gagal memuat data cuaca. Silakan coba lagi.
          </div>
        )}

        {/* Weather Data */}
        {weatherData && !weatherLoading && (
          <div className="space-y-6">
            {/* Current Weather Card */}
            <div className="bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-6 md:p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    <MapPin className="h-8 w-8 text-blue-500" />
                    {weatherData.location.name}
                  </h2>
                  <p className="text-gray-600 text-lg">
                    {weatherData.location.region}, {weatherData.location.country}
                  </p>
                  <p className="text-gray-500 text-sm">{weatherData.location.localtime}</p>
                </div>
                <img
                  src={`https:${weatherData.current.condition.icon}`}
                  alt={weatherData.current.condition.text}
                  className="w-24 h-24"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Temperature */}
                <div className="text-center md:text-left">
                  <div className="text-6xl font-bold text-gray-800">
                    {Math.round(weatherData.current.temp_c)}°C
                  </div>
                  <div className="text-xl text-gray-600 mt-2">
                    {weatherData.current.condition.text}
                  </div>
                  <div className="text-gray-500 mt-1">
                    Terasa seperti {Math.round(weatherData.current.feelslike_c)}°C
                  </div>
                </div>

                {/* Weather Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Wind className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-sm text-gray-500">Angin</div>
                      <div className="font-semibold">{weatherData.current.wind_kph} km/h</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-sm text-gray-500">Kelembaban</div>
                      <div className="font-semibold">{weatherData.current.humidity}%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-sm text-gray-500">Jarak Pandang</div>
                      <div className="font-semibold">{weatherData.current.vis_km} km</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-sm text-gray-500">Tekanan</div>
                      <div className="font-semibold">{weatherData.current.pressure_mb} mb</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-sm text-gray-500">UV Index</div>
                      <div className="font-semibold">{weatherData.current.uv}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CloudRain className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-sm text-gray-500">Curah Hujan</div>
                      <div className="font-semibold">{weatherData.current.precip_mm} mm</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Forecast Cards */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Prakiraan 3 Hari</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {weatherData.forecast.forecastday.map((day) => (
                  <div key={day.date} className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
                    <div className="text-center">
                      <div className="font-semibold text-gray-700 mb-2">
                        {new Date(day.date).toLocaleDateString('id-ID', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}
                      </div>
                      <img
                        src={`https:${day.day.condition.icon}`}
                        alt={day.day.condition.text}
                        className="w-16 h-16 mx-auto"
                      />
                      <div className="text-lg font-medium text-gray-800 mt-2">
                        {day.day.condition.text}
                      </div>
                      <div className="flex justify-center items-center gap-3 mt-3">
                        <span className="text-2xl font-bold text-gray-800">
                          {Math.round(day.day.maxtemp_c)}°
                        </span>
                        <span className="text-xl text-gray-500">
                          {Math.round(day.day.mintemp_c)}°
                        </span>
                      </div>
                      <div className="mt-4 pt-4 border-t space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Hujan</span>
                          <span className="font-medium">{day.day.daily_chance_of_rain}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Kelembaban</span>
                          <span className="font-medium">{day.day.avghumidity}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 flex items-center gap-1">
                            <Sun className="h-3 w-3" /> Terbit
                          </span>
                          <span className="font-medium">{day.astro.sunrise}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 flex items-center gap-1">
                            <Moon className="h-3 w-3" /> Terbenam
                          </span>
                          <span className="font-medium">{day.astro.sunset}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-white/80 text-sm">
          <p>Powered by WeatherAPI.com | Tech Solutions</p>
        </div>
      </div>
    </div>
  )
}
