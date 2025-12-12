# Backend Setup & Run Guide

## Quick Start

1. **Copy the environment template:**
   ```powershell
   cp .env.example .env
   ```

2. **Fill in your credentials in `.env`:**
   - `MONGO_URI` — Your MongoDB Atlas connection string
   - `API_KEY` — Your OpenWeatherMap API key
   - `PORT` (optional) — Server port (default: 4000)

3. **Install dependencies:**
   ```powershell
   npm install
   ```

4. **Start the server:**
   ```powershell
   npm start
   ```
   Or for development with auto-reload:
   ```powershell
   npm run dev
   ```

## Environment Variables

- **MONGO_URI** — MongoDB Atlas connection string (optional; if missing, DB features disabled)
  - Format: `mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority`
- **API_KEY** — OpenWeatherMap API key (required for weather data)
- **PORT** — Server port (default: 4000)

## API Endpoints

### POST `/api/weather/getWeather`
Get weather forecast for a location.
- **Body:** `{ "location": "London", "save": true }`
- **Response:** OpenWeatherMap forecast data (5-day/3-hour)
- **Notes:** If `save=true` and MONGO_URI is set, the search is saved to DB (max 5 recent searches kept)

### GET `/api/weather/lastSearches`
Retrieve last 5 searches (requires MONGO_URI).
- **Response:** Array of search objects with `location` and `createdAt`

## Security

⚠️ **Do NOT commit `.env`** — it's listed in `.gitignore` and contains credentials.

If you accidentally expose your MongoDB credentials:
1. Go to MongoDB Atlas console
2. Rotate the user's password immediately
3. Update `.env` with new credentials

## Troubleshooting

- **"No MONGO_URI found in .env"** → DB disabled; searches won't be saved. Set `MONGO_URI` in `.env` to enable.
- **"API_KEY not set"** → Weather API calls will fail. Add your OpenWeatherMap API key to `.env`.
- **MongoDB connection error** → Check your connection string and network access in Atlas.

