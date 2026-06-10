# Weather App + AI Forecaster

A React weather application built during the Wix Jumpstart program, extended with an AI-powered chat assistant.

## Features

- Current weather conditions (temperature, humidity, wind, UV, pressure, visibility)
- 5-day forecast with temperature range bars
- °C / °F toggle
- City search
- **AI Forecaster** — ask Gemini questions like "What should I wear today?" or "Should I take an umbrella?" using live weather data as context

## Tech stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, Vite, plain CSS |
| Weather data | [WeatherAPI.com](https://www.weatherapi.com/) |
| AI backend | Express + `@google/genai` (Gemini) |
| Dev tooling | Vite proxy, `concurrently`, ESLint |

## Project structure

```
weather-app/        # React client (Vite)
  src/
    components/     # UI components
    hooks/          # useWeather custom hook
    services/       # weatherApi fetch service
    utils/          # conditionEmoji, convertTemp helpers
server/             # Express AI proxy
  index.js
  geminiService.js
```

## Getting started

### 1. Weather API key

Create `weather-app/.env` (copy from `.env.example`):

```env
VITE_WEATHER_API_KEY=your_weatherapi_key_here
```

Get a free key at [weatherapi.com](https://www.weatherapi.com/).

### 2. Gemini API key

Create `server/.env` (copy from `.env.example`):

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
PORT=3001
```

Get a free key at [aistudio.google.com](https://aistudio.google.com/app/apikey).

### 3. Install dependencies

```bash
# Client
cd weather-app
npm install

# Server
cd ../server
npm install
```

### 4. Run

From `weather-app/`:

```bash
# Start both client and server together
npm run dev:all

# Or separately
npm run dev       # Vite client on http://localhost:5173
npm run server    # Express server on http://localhost:3001
```

## Environment variables reference

### `weather-app/.env`

| Variable | Description |
|----------|-------------|
| `VITE_WEATHER_API_KEY` | WeatherAPI.com key |

### `server/.env`

| Variable | Default | Description |
|----------|---------|-------------|
| `GEMINI_API_KEY` | — | Required. Gemini API key |
| `GEMINI_MODEL` | `gemini-2.5-flash` | LLM model |
| `PORT` | `3001` | Server port |
