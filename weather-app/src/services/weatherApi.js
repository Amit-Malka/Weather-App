const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';

async function apiFetch(url) {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data.error?.message ?? `HTTP ${res.status}`);
  }
  return data;
}

export function fetchCurrentWeather(city) {
  const q = encodeURIComponent(city);
  return apiFetch(`${BASE_URL}/current.json?key=${API_KEY}&q=${q}&aqi=yes`);
}

export function fetchForecast(city) {
  const q = encodeURIComponent(city);
  return apiFetch(`${BASE_URL}/forecast.json?key=${API_KEY}&q=${q}&days=5`);
}
