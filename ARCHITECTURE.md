# 🏗️ Project Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                    WEATHER ADVISORY APP                             │
└─────────────────────────────────────────────────────────────────────┘

                         ┌─────────────────┐
                         │   FRONTEND      │
                         │  (React/Vue)    │
                         │   Port: 3000    │
                         └────────┬────────┘
                                  │
                   ┌──────────────┴──────────────┐
                   │ HTTP Requests (JSON)        │
                   │ GET /api/weather/*          │
                   │ POST /api/weather/getWeather│
                   └──────────────┬──────────────┘
                                  │
                         ┌────────▼────────┐
                         │   BACKEND       │
                         │  Express.js     │
                         │   Port: 4000    │
                         └────────┬────────┘
                                  │
                 ┌────────────────┼────────────────┐
                 │                │                │
        ┌────────▼────────┐  ┌───▼────────┐  ┌────▼───────────┐
        │  MongoDB Atlas  │  │ OpenWeather│  │  Request from  │
        │  (Database)     │  │   API      │  │    Frontend    │
        │                 │  │            │  │                │
        │ • Searches      │  │ • Weather  │  │ • Location     │
        │ • User data     │  │ • Forecast │  │ • Save request │
        │                 │  │ • Alerts   │  │                │
        └─────────────────┘  └────────────┘  └────────────────┘
```

---

## Data Flow

```
USER INTERACTION
       │
       ▼
┌─────────────────────────────────────────┐
│  Frontend (React/Vue)                   │
│  - Search Box: "London"                 │
│  - Click: "Get Weather"                 │
└────────────┬────────────────────────────┘
             │
             │ HTTP POST
             │ /api/weather/getWeather
             │ { location: "London" }
             │
             ▼
┌─────────────────────────────────────────┐
│  Backend (Express.js)                   │
│  routes/weather.js                      │
│  - Receive request                      │
│  - Validate location                    │
│  - Check API_KEY exists                 │
└────────────┬────────────────────────────┘
             │
             ├─────────────────┬──────────────────┐
             │                 │                  │
      ┌──────▼──────┐   ┌──────▼──────┐   ┌──────▼──────┐
      │ Check if    │   │ Call        │   │ Save to     │
      │ MONGO_URI   │   │ OpenWeather │   │ MongoDB     │
      │ exists      │   │ API         │   │ (if enabled)│
      └──────┬──────┘   └──────┬──────┘   └──────┬──────┘
             │                 │                  │
      ┌──────▼──────┐   ┌──────▼──────┐   ┌──────▼──────┐
      │ YES: Later  │   │ ✅ Get 40   │   │ Create      │
      │ save search │   │    forecasts│   │ Search doc  │
      │             │   │ 5-day data  │   │ + Timestamp │
      │ NO: Skip    │   │ 3hr gaps    │   │             │
      └─────────────┘   └──────┬──────┘   └──────┬──────┘
                                │                  │
                         ┌──────▴──────┬───────────┴───┐
                         │             │               │
                  ┌──────▼──────┐ ┌───▼────────┐ ┌───▼────────┐
                  │ Combine all │ │ Return all │ │ Keep only  │
                  │ data        │ │ to backend │ │ 5 most     │
                  │             │ │            │ │ recent     │
                  └──────┬──────┘ └───┬────────┘ └────────────┘
                         │            │
                         └────────┬───┘
                                  │
                          ┌───────▼────────┐
                          │ Response JSON  │
                          │ (40 forecasts) │
                          └───────┬────────┘
                                  │
                    HTTP 200 OK (40 items)
                    {
                      "cod": "200",
                      "list": [...],
                      "city": {...}
                    }
                                  │
                                  ▼
                          ┌────────────────┐
                          │ Frontend       │
                          │ Display data   │
                          │ in UI          │
                          └────────────────┘
```

---

## File Organization

```
weather-advisory-app/
│
├── 📄 README.md                    # Main project README
├── 📄 QUICK_START.md               # Fast 5-minute setup
├── 📄 PROJECT_SETUP.md             # Detailed setup guide
├── 📄 HOW_TO_RUN.md                # This guide
├── 📄 ARCHITECTURE.md              # System design
│
├── 📁 backend/                     # Node.js + Express server
│   │
│   ├── 📄 server.js                # Main app entry point
│   │   ├─ require dotenv
│   │   ├─ create Express app
│   │   ├─ connect MongoDB
│   │   └─ listen on PORT
│   │
│   ├── 📁 routes/
│   │   └── 📄 weather.js           # Weather API routes
│   │       ├─ POST /getWeather
│   │       ├─ GET /lastSearches
│   │       └─ Error handling
│   │
│   ├── 📁 models/
│   │   └── 📄 Search.js            # MongoDB schema
│   │       └─ location, createdAt
│   │
│   ├── 📄 package.json             # Dependencies list
│   ├── 📄 package-lock.json        # Locked versions
│   ├── 📄 .env.example             # Credentials template
│   ├── 📄 .env                     # Real credentials ⚠️
│   ├── 📄 .gitignore               # Ignore secrets
│   ├── 📄 README_backend.md        # Backend docs
│   └── 📄 setup.ps1                # Quick setup script
│
├── 📁 frontend/                    # (To be built)
│   ├── React / Vue / Angular
│   ├── Components for weather UI
│   └── Connected to backend API
│
└── 📁 node_modules/                # Dependencies (gitignored)
```

---

## Request Response Cycle

```
FRONTEND                          BACKEND                    EXTERNAL APIs
   │                                 │                            │
   │ 1. User enters "London"         │                            │
   │    clicks "Search"              │                            │
   │                                 │                            │
   │─────────────────────────────────>                            │
   │  POST /api/weather/getWeather   │                            │
   │  { location: "London" }         │                            │
   │                                 │                            │
   │                          2. Check env vars                   │
   │                             ✅ API_KEY set                   │
   │                             ✅ MONGO_URI set                 │
   │                                 │                            │
   │                                 │─────────────────────────────>
   │                                 │ 3. Call OpenWeatherMap API │
   │                                 │    q=London                │
   │                                 │    appid=API_KEY           │
   │                                 │                            │
   │                                 │<─────────────────────────────
   │                                 │ 4. Get forecast (40 items)
   │                                 │    status: 200             │
   │                                 │                            │
   │                          5. Connect MongoDB
   │                             db: weather-db
   │                             save: {
   │                               location: "London",
   │                               createdAt: now
   │                             }
   │                                 │
   │                          6. Keep only 5 recent
   │                             Delete old entries
   │                                 │
   │<─────────────────────────────────
   │  Response 200 OK (forecast JSON)│
   │  {cod, list, city}              │
   │                                 │
   │ 7. Parse JSON                   │
   │    Display in UI                │
   │    Charts, Tables               │
```

---

## API Endpoint Flow

```
┌─────────────────────────────────────────────────────────────┐
│               API ENDPOINTS                                 │
└─────────────────────────────────────────────────────────────┘

GET / (Server Status)
├─ Input: (none)
├─ Process: Return static text
├─ Output: "Backend running"
└─ Status: 200 OK

─────────────────────────────────────────────────────────────

POST /api/weather/getWeather (Get Forecast)
├─ Input: { location, save? }
├─ Validation:
│  ├─ location required
│  ├─ API_KEY must exist
│  └─ location must be non-empty
├─ Process:
│  ├─ Call OpenWeatherMap API
│  ├─ Get 40-item forecast
│  ├─ If MONGO_URI + save=true:
│  │  ├─ Save search to MongoDB
│  │  ├─ Keep only 5 recent
│  │  └─ Delete older entries
│  └─ Return all data
├─ Output: 40 forecast objects
├─ Success: 200 OK
└─ Errors:
   ├─ 400: Location missing
   ├─ 401: Invalid API key
   ├─ 404: Location not found
   └─ 500: Server error

─────────────────────────────────────────────────────────────

GET /api/weather/lastSearches (Get History)
├─ Input: (none)
├─ Process:
│  ├─ If no MONGO_URI: return []
│  ├─ Query MongoDB
│  └─ Sort by createdAt (newest first)
├─ Output: Array of searches (max 5)
├─ Success: 200 OK
└─ Error: 500 on DB error
   (still returns [])
```

---

## Database Schema

```
MongoDB Collection: "searches"

┌─────────────────────────────────────┐
│ Document                            │
├─────────────────────────────────────┤
│ {                                   │
│   "_id": ObjectId,                  │
│   "location": "London",             │
│   "createdAt": ISODate(...)         │
│ }                                   │
└─────────────────────────────────────┘

Example Documents:
┌─────────────────────────────────────┐
│ { _id: ..., location: "London",     │
│   createdAt: 2025-12-12T10:30:00Z } │
├─────────────────────────────────────┤
│ { _id: ..., location: "Paris",      │
│   createdAt: 2025-12-12T10:25:00Z } │
├─────────────────────────────────────┤
│ { _id: ..., location: "Tokyo",      │
│   createdAt: 2025-12-12T10:20:00Z } │
├─────────────────────────────────────┤
│ { _id: ..., location: "Berlin",     │
│   createdAt: 2025-12-12T10:15:00Z } │
├─────────────────────────────────────┤
│ { _id: ..., location: "Sydney",     │
│   createdAt: 2025-12-12T10:10:00Z } │
└─────────────────────────────────────┘

Note: Only 5 most recent kept (oldest auto-deleted)
```

---

## Environment Configuration

```
.env File (Sensitive - NOT Committed)
├─ MONGO_URI
│  └─ mongodb+srv://user:pass@cluster.mongodb.net/db
├─ API_KEY
│  └─ abc123def456...
└─ PORT
   └─ 4000 (or custom)

.env.example (Template - Safe to Commit)
├─ MONGO_URI=mongodb+srv://<username>:<password>@...
├─ API_KEY=your_api_key
└─ PORT=4000
```

---

## Error Handling Flow

```
Request comes in
       │
       ▼
Validate input
       │
    ┌──┴──┐
    │     │
   YES   NO
    │     │
    │     └─> Return 400 Bad Request
    │        (invalid location, missing params)
    │
    ▼
Check environment
       │
    ┌──┴──┐
    │     │
   OK   MISSING
    │     │
    │     └─> Return 500 (API_KEY missing)
    │
    ▼
Call external API (OpenWeatherMap)
       │
    ┌──┴──┐
    │     │
   200   ERROR
    │     │
    │     └─> Pass error to frontend (401, 404, etc)
    │
    ▼
Try save to MongoDB (if enabled)
       │
    ┌──┴──┐
    │     │
   OK   ERROR
    │     │
    │     └─> Log warning (don't fail request)
    │        Still return forecast data
    │
    ▼
Return 200 OK
    with forecast data
```

---

## Performance Considerations

```
Caching (Optional)
├─ Cache forecast for 30 min per location
└─ Reduce API calls

Rate Limiting (Optional)
├─ Limit to 60 requests/min per IP
└─ Free tier: 60 calls/min

Database Optimization
├─ Index on createdAt (for sorting)
└─ Delete old entries (keep 5)

API Limits (OpenWeatherMap)
├─ Free: 60 calls/min, 1M/month
└─ Monitor usage in dashboard
```

---

## Deployment Checklist

```
Before Deploy:
├─ [ ] All errors fixed
├─ [ ] .env file created and filled
├─ [ ] npm install successful
├─ [ ] Local testing passes
├─ [ ] API endpoints working
├─ [ ] MongoDB connection stable
└─ [ ] No credentials in code

Deploy To (Examples):
├─ Heroku
│  ├─ Set env vars in config
│  └─ Push to git
├─ AWS
│  ├─ EC2 instance
│  └─ Set .env on server
├─ DigitalOcean
│  ├─ App Platform
│  └─ Link GitHub repo
└─ Render
   ├─ Connect GitHub
   └─ Auto deploy on push
```

---

**Last Updated:** December 12, 2025  
**Architecture Version:** 1.0
