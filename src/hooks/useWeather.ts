import { useQuery } from '@tanstack/react-query'
import type { ForecastResponse, SearchLocation } from '../types/weather'

const API_KEY = import.meta.env.VITE_API_KEY
const BASE_URL = 'https://api.weatherapi.com/v1'

export function useWeatherForecast(location: string, days = 3) {
  return useQuery<ForecastResponse>({
    queryKey: ['weather', location, days],
    queryFn: async () => {
      const response = await fetch(
        `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(location)}&days=${days}&aqi=yes&alerts=no`
      )
      if (!response.ok) {
        throw new Error('Failed to fetch weather data')
      }
      return response.json()
    },
    enabled: !!location,
    staleTime: 1000 * 60 * 10, // 10 minutes
  })
}

export function useSearchLocation(query: string) {
  return useQuery<SearchLocation[]>({
    queryKey: ['search', query],
    queryFn: async () => {
      const response = await fetch(
        `${BASE_URL}/search.json?key=${API_KEY}&q=${encodeURIComponent(query)}`
      )
      if (!response.ok) {
        throw new Error('Failed to search location')
      }
      return response.json()
    },
    enabled: query.length >= 3,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}
