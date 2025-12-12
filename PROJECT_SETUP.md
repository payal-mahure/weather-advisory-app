# Weather Advisory App - Complete Setup Guide

A full-stack weather application with:
- **Backend**: Node.js + Express + MongoDB Atlas + OpenWeatherMap API
- **Frontend**: (To be set up)

---

## 📋 Prerequisites

Ensure you have installed:
- **Node.js** (v16 or higher) — [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for version control)

Verify installation:
```powershell
node --version
npm --version
```

---

## 🚀 Quick Start (Backend Only)

### Step 1: Navigate to Backend Folder
```powershell
cd "D:\payal projects\weather-advisory-app\backend"
```

### Step 2: Create `.env` File from Example
```powershell
cp .env.example .env
```

### Step 3: Fill in `.env` with Your Credentials

Open `.env` in VS Code and update:

```env
# MongoDB Atlas connection string
MONGO_URI=mongodb+srv://weatherUser:PayalMahure29@cluster0.xgu29vd.mongodb.net/weather-db?retryWrites=true&w=majority

# OpenWeatherMap API key
API_KEY=b9b4987724b480f534d5d9235a28f233

# Server port (optional)
PORT=4000
```

**Note:** Replace placeholders with your actual credentials:
- `weatherUser` — your MongoDB username
- `PayalMahure29` — your MongoDB password
- `weather-db` — your database name
- `b9b4987724b480f534d5d9235a28f233` — your OpenWeatherMap API key

### Step 4: Install Dependencies
```powershell
npm install
```

### Step 5: Start the Server

**Production mode:**
```powershell
npm start
```

**Development mode (with auto-reload):**
```powershell
npm run dev
```

**Expected output:**
```
✅ MongoDB Atlas connected
✅ Server listening on port 4000
```

---

## 🌐 API Endpoints

Once the server is running, you can test endpoints:

### 1. Get Weather Forecast
**POST** `http://localhost:4000/api/weather/getWeather`

**Request body:**
```json
{
  "location": "London",
  "save": true
}
```

**Response:**
```json
{
  "cod": "200",
  "message": 0,
  "cnt": 40,
  "list": [
    {
      "dt": 1702332000,
      "main": {
        "temp": 8.5,
        "feels_like": 5.2,
        "humidity": 75
      },
      "weather": [
        {
          "main": "Cloudy",
          "description": "overcast clouds"
        }
      ],
      "clouds": {"all": 90},
      "wind": {"speed": 4.2}
    }
    // ... 39 more forecasts (5 days, 3-hour intervals)
  ],
  "city": {
    "name": "London",
    "country": "GB"
  }
}
```

**Parameters:**
- `location` (required) — city name or coordinates
- `save` (optional, default: `true`) — save search to database (only if MONGO_URI is set)

---

### 2. Get Recent Searches
**GET** `http://localhost:4000/api/weather/lastSearches`

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "location": "London",
    "createdAt": "2025-12-12T10:30:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "location": "Paris",
    "createdAt": "2025-12-12T10:25:00.000Z"
  }
]
```

**Notes:**
- Returns max 5 recent searches
- Only available if `MONGO_URI` is configured
- Returns empty array `[]` if database is disabled

---

### 3. Server Status
**GET** `http://localhost:4000/`

**Response:**
```
Backend running
```

---

## 🔧 Environment Variables Explained

| Variable | Required | Example | Notes |
|----------|----------|---------|-------|
| `MONGO_URI` | No | `mongodb+srv://user:pass@cluster.mongodb.net/dbname?retryWrites=true` | MongoDB Atlas connection. If missing, searches won't be saved. |
| `API_KEY` | Yes | `b9b4987724b480...` | OpenWeatherMap API key. Get it from [openweathermap.org](https://openweathermap.org/api) |
| `PORT` | No | `4000` | Server port. Defaults to 4000 if not set. |

---

## 🛠️ Troubleshooting

### Error: "ENOENT: Cannot find module 'dotenv'"
**Solution:** Install dependencies first:
```powershell
npm install
```

### Error: "No MONGO_URI found in .env — database disabled"
**Solution:** This is normal! Your `.env` file doesn't have `MONGO_URI` set.
- Either leave it disabled (searches won't be saved)
- Or add your MongoDB Atlas connection string to `.env`

### Error: "API_KEY not set in .env"
**Solution:** Add your OpenWeatherMap API key to `.env`:
```env
API_KEY=your_api_key_here
```

### Error: "MongoDB connection error: SSL alert"
**Causes & Solutions:**
1. **Wrong credentials** → Check username/password in `MONGO_URI`
2. **Database doesn't exist** → Create DB in MongoDB Atlas
3. **IP not whitelisted** → Go to MongoDB Atlas → Network Access → Add your IP
4. **SSL/TLS issue** → Ensure connection string includes `?retryWrites=true&w=majority`

**Example valid URI:**
```
mongodb+srv://weatherUser:PayalMahure29@cluster0.xgu29vd.mongodb.net/weather-db?retryWrites=true&w=majority
```

### Error: "API returns 401 Unauthorized"
**Solution:** Your OpenWeatherMap API key is wrong or rate-limited.
- Get free API key: [openweathermap.org/api](https://openweathermap.org/api)
- Check API limits on your account dashboard

### Port Already in Use
**Solution:** Change port in `.env`:
```env
PORT=5000
```

---

## 📁 Project Structure

```
weather-advisory-app/
├── backend/
│   ├── models/
│   │   └── Search.js          # MongoDB Search schema
│   ├── routes/
│   │   └── weather.js         # Weather API routes
│   ├── .env.example           # Example environment variables
│   ├── .env                   # Real credentials (NOT in git)
│   ├── .gitignore             # Prevent committing secrets
│   ├── package.json           # Dependencies
│   ├── server.js              # Main app file
│   └── README_backend.md      # Backend docs
│
├── frontend/                  # React/Vue/Angular app (to be built)
│
└── PROJECT_SETUP.md           # This file
```

---

## 🔐 Security Best Practices

### ⚠️ CRITICAL: Never Commit `.env`

Your `.env` file contains:
- MongoDB credentials
- API keys
- Sensitive configuration

**Do NOT commit it!** It's already in `.gitignore`.

### If You Accidentally Exposed Credentials:

1. **Rotate MongoDB password immediately:**
   - Go to [MongoDB Atlas](https://cloud.mongodb.com/)
   - Database Access → Edit user password
   - Update `.env` with new password

2. **Regenerate API keys:**
   - Visit [OpenWeatherMap API dashboard](https://openweathermap.org/api)
   - Regenerate your API key
   - Update `.env`

---

## 📝 Common Tasks

### Restart Server
```powershell
# If running, press Ctrl+C to stop
# Then restart:
npm start
```

### View Server Logs
```powershell
npm run dev  # Shows live logs + auto-reload
```

### Test API Endpoint (in PowerShell)
```powershell
$location = "London"
$body = @{"location" = $location; "save" = $true} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:4000/api/weather/getWeather" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

### Stop Server
```powershell
Ctrl+C
```

---

## 🎯 Next Steps

1. ✅ **Backend running?** → Move to frontend setup (when ready)
2. ✅ **API working?** → Build React/Vue/Angular frontend
3. ✅ **Need more features?** → Add authentication, advanced filtering, etc.

---

## 📞 Support

| Issue | Solution |
|-------|----------|
| Server won't start | Check `.env` file exists and has valid values |
| MongoDB error | Verify IP is whitelisted in MongoDB Atlas |
| API returns `null` | Check your OpenWeatherMap API key is active |
| Port already in use | Change `PORT` in `.env` or close other apps |

---

**Last Updated:** December 12, 2025
