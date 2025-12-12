# 🌦️ Weather Advisory App

A full-stack weather forecasting application designed for farmers. Get real-time weather forecasts, actionable agricultural advisories, and export reports as PDF.

---

## ✨ Features

- 🌡️ **Real-time 5-day Weather Forecast** - 3-hour intervals powered by OpenWeatherMap API
- 🌾 **Farmer-Focused Advisories** - Smart recommendations based on weather conditions
- 📊 **Interactive Temperature Chart** - Visual bar chart showing temp trends & rain probability
- 📥 **PDF Export** - Download weather reports and advisories as PDF
- 🌙 **Dark Theme** - Easy on the eyes for extended use
- 💾 **Search History** - MongoDB stores your recent searches (optional)
- 🚀 **Responsive UI** - Works on desktop and mobile browsers

---

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB Atlas (cloud database)
- Mongoose ODM
- Axios (HTTP client)
- Dotenv (environment config)

**Frontend:**
- React 19
- Axios (API calls)
- jsPDF + html2canvas (PDF export)
- Custom CSS (dark theme)

---

## 📋 Prerequisites

Before you start, make sure you have:

1. **Node.js v16+** - [Download here](https://nodejs.org/)
   - Verify: Run `node --version` in terminal

2. **MongoDB Atlas Account** (free) - [Sign up here](https://cloud.mongodb.com/)
   - Free M0 cluster included
   - Create database user with password
   - Whitelist your IP address

3. **OpenWeatherMap API Key** (free) - [Get here](https://openweathermap.org/api)
   - Free tier: 60 calls/min, 1M calls/month
   - Subscribe to "5 Day / 3 Hour Forecast"

---

## 🚀 SETUP INSTRUCTIONS

### Step 1: Get MongoDB Atlas Connection String

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Sign in or create account
3. Click **"Clusters"** → **"Connect"**
4. Choose **"Drivers"** → **"Node.js"**
5. Copy the connection string (looks like):
   ```
   mongodb+srv://username:password@cluster0.xgu29vd.mongodb.net/dbname?retryWrites=true&w=majority
   ```

### Step 2: Get OpenWeatherMap API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for free account
3. Subscribe to **"5 Day / 3 Hour Forecast"** (free tier)
4. Copy your **API Key** from dashboard

### Step 3: Setup Backend

Open PowerShell/Terminal and run:

```powershell
# Navigate to backend folder
cd "D:\payal projects\weather-advisory-app\backend"

# Create .env file (copy from example)
copy .env.example .env

# Edit .env file with your credentials
# (Open in VS Code and replace placeholders)
```

**Edit `backend/.env` file:**

```env
# MongoDB Atlas connection string
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xgu29vd.mongodb.net/weather?retryWrites=true&w=majority&ssl=true

# OpenWeatherMap API key
API_KEY=YOUR_API_KEY_HERE

# Server port (optional, default: 4000)
PORT=4000
```

### Step 4: Install Backend Dependencies

```powershell
# Make sure you're in backend folder
cd "D:\payal projects\weather-advisory-app\backend"

# Install packages
npm install

# You should see:
# added 124 packages in 3s
```

### Step 5: Start Backend Server

```powershell
# In backend folder, run:
npm start

# You should see:
# ✅ Server listening on port 4000
# ✅ MongoDB Atlas connected
```

**Leave this terminal running!** (Don't close it)

---

### Step 6: Start Frontend (in NEW Terminal)

Open **another PowerShell/Terminal window** and run:

```powershell
# Navigate to frontend folder
cd "D:\payal projects\weather-advisory-app\frontend"

# Install packages (if not already done)
npm install

# Start frontend development server
npm start

# Browser will automatically open at http://localhost:3000
```

**Leave this terminal running too!**

---

## ✅ VERIFY EVERYTHING IS WORKING

1. **Backend Terminal** should show:
   ```
   ✅ Server listening on port 4000
   ✅ MongoDB Atlas connected
   ```

2. **Frontend Browser** should show:
   - 🌦️ Weather Forecast & Advisory title
   - Search box with "Get Forecast" button
   - "Made for Farmers" subtitle
   - Dark theme UI

3. **Test the App:**
   - Enter a city name (e.g., "Pune", "Mumbai", "London")
   - Click "Get Forecast"
   - You should see:
     - 📊 Temperature chart
     - ⚠️ Weather advisories
     - 📋 Detailed weather cards
     - 📥 "Download PDF" button

---

## 🧪 TROUBLESHOOTING

### ❌ Backend won't start

**Error:** `Cannot find module 'dotenv'`
- **Fix:** Run `npm install` in backend folder

**Error:** `MongoDB connection error`
- **Fix:** Check your MONGO_URI in `.env` is correct
- Make sure your IP is whitelisted in MongoDB Atlas Network Access
- Verify username and password are correct

**Error:** `Port 4000 already in use`
- **Fix:** Change PORT in `.env` to 5000 or another number
- Or close other apps using port 4000

### ❌ Frontend won't compile

**Error:** `Module not found: 'react-chartjs-2'`
- **Fix:** Run `npm install` in frontend folder

**Error:** `Cannot connect to http://localhost:4000`
- **Fix:** Make sure backend is running (check first terminal)
- Ensure proxy is set in `frontend/package.json`

### ❌ API returns errors

**Error:** `401 Unauthorized from OpenWeather`
- **Fix:** Verify API_KEY in `.env` is correct
- Wait a few minutes after creating API key
- Check key hasn't expired

**Error:** `Location not found`
- **Fix:** Make sure city name is spelled correctly
- Try "London" or "New York" (common cities)

### ❌ No weather data showing

- Open browser DevTools (F12 → Console tab)
- Check for error messages
- Verify backend is connected to MongoDB
- Check API_KEY in `.env` is valid

---

## 📊 WEATHER ADVISORIES EXPLAINED

The app generates smart farm recommendations:

| Condition | Advisory |
|-----------|----------|
| Rain > 60% | ⚠️ Avoid irrigation and pesticide spraying |
| Temp > 35°C | 🌡️ Increase irrigation for heat-sensitive crops |
| Humidity > 80% | 🍄 Watch for fungal infections |
| Wind > 15 km/h | 💨 Don't spray pesticides (drift risk) |
| Wind < 10 km/h + No rain | ✅ Good spraying window |
| Temp < 5°C | ❄️ Protect seedlings from frost |

---

## 📁 PROJECT STRUCTURE

```
weather-advisory-app/
│
├── backend/
│   ├── server.js                 # Express server
│   ├── routes/weather.js         # API endpoints
│   ├── models/Search.js          # MongoDB schema
│   ├── package.json              # Dependencies
│   ├── .env.example              # Env template
│   ├── .env                      # Your credentials (SECRET!)
│   └── .gitignore                # Ignore .env from git
│
├── frontend/
│   ├── src/
│   │   ├── App.js                # Main app component
│   │   ├── index.js              # React entry
│   │   ├── styles.css            # Global styles
│   │   └── components/
│   │       ├── ForecastChart.js  # Temperature chart
│   │       └── WeatherCard.js    # Weather details
│   ├── package.json              # Dependencies
│   └── public/
│       └── index.html            # HTML template
│
└── README.md                      # This file
```

---

## 🌐 API ENDPOINTS

### POST `/api/weather/getWeather`
Get 5-day weather forecast for a location

**Request:**
```json
{
  "location": "Pune",
  "save": true
}
```

**Response:** 40 forecast blocks (5 days × 8 per day)
```json
{
  "cod": "200",
  "list": [
    {
      "dt": 1702332000,
      "dt_txt": "2025-12-12 15:00:00",
      "main": {
        "temp": 25.5,
        "feels_like": 24.2,
        "humidity": 65
      },
      "weather": [{
        "main": "Sunny",
        "description": "clear sky"
      }],
      "wind": {"speed": 3.5},
      "pop": 0.1
    }
    // ... 39 more
  ],
  "city": {
    "name": "Pune",
    "country": "IN"
  }
}
```

### GET `/api/weather/lastSearches`
Get recent search history (requires MongoDB)

**Response:**
```json
[
  {
    "_id": "507f...",
    "location": "Pune",
    "createdAt": "2025-12-12T10:30:00.000Z"
  }
]
```

---

## 🔐 SECURITY NOTES

⚠️ **IMPORTANT:**
- **Never commit `.env` file!** It's in `.gitignore` for a reason
- Your `.env` contains sensitive credentials (passwords, API keys)
- If credentials are exposed publicly:
  1. Immediately rotate MongoDB password in Atlas
  2. Regenerate OpenWeatherMap API key
  3. Update `.env` file

---

## 🚀 RUNNING THE APP (Summary)

**Terminal 1 - Backend:**
```powershell
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm install
npm start
```

**Browser:**
- Opens at `http://localhost:3000`
- Enter city name
- Click "Get Forecast"
- View chart, advisories, details
- Export as PDF

---

## 📞 QUICK REFERENCE

| What | Command |
|------|---------|
| Start backend | `cd backend && npm start` |
| Start frontend | `cd frontend && npm start` |
| Install packages | `npm install` |
| Create .env | `copy .env.example .env` |
| View logs | Check terminal where npm is running |
| Stop server | Press `Ctrl+C` in terminal |

---

## ✅ SUCCESS CHECKLIST

- [ ] Node.js v16+ installed
- [ ] MongoDB Atlas account created & cluster running
- [ ] OpenWeatherMap API key obtained
- [ ] `.env` file created with valid credentials
- [ ] `npm install` successful in both folders
- [ ] Backend running on port 4000
- [ ] Frontend running on port 3000
- [ ] Can search for weather in browser
- [ ] Chart displays temperature data
- [ ] Advisories show for the location
- [ ] PDF download works

If all ✅, you're done! The app is fully functional!

---

## 📝 TIPS & TRICKS

💡 **Dev Mode (Auto-reload):**
```powershell
cd backend
npm run dev  # Auto-restarts on file changes
```

💡 **Test Backend API:**
```powershell
curl http://localhost:4000/
# Should return: Backend running
```

💡 **Check MongoDB Connection:**
- Look at backend terminal logs
- Should show: `✅ MongoDB Atlas connected`

💡 **Export Large Reports:**
- Scroll down to see all forecast details
- Then click "Download PDF"
- Entire page will be in PDF

---

## 📄 LICENSE

ISC

---

## 👨‍💼 ABOUT

Built for farmers to make better agricultural decisions using accurate weather forecasts and smart recommendations.

**Made with ❤️ using React, Node.js, and MongoDB**

---

**Last Updated:** December 12, 2025  
**Status:** ✅ **FULLY FUNCTIONAL - READY TO USE**

npm start
```

### Terminal 2: Start Frontend

```powershell
cd frontend
npm install
npm start
```

Open `http://localhost:3000` and start searching for weather!

---

## 🔑 Setup

### 1. Backend `.env` file
Create `backend/.env`:
```env
MONGO_URI=mongodb+srv://weatherUser:PayalMahure29@cluster0.xgu29vd.mongodb.net/weather?retryWrites=true&w=majority&ssl=true
API_KEY=b9b4987724b480f534d5d9235a28f233
PORT=4000
```

### 2. Get Credentials

**MongoDB Atlas:**
- Visit https://cloud.mongodb.com/
- Create cluster (M0 free tier)
- Create database user
- Whitelist your IP in Network Access
- Copy connection string

**OpenWeatherMap API:**
- Visit https://openweathermap.org/api
- Sign up for free
- Subscribe to "5 Day / 3 Hour Forecast"
- Copy API key

---

## � API Endpoints

### POST `/api/weather/getWeather`
Get 5-day weather forecast

**Request:**
```json
{
  "location": "Pune",
  "save": true
}
```

**Response:** 40 forecast blocks with temperature, rain %, wind, humidity

### GET `/api/weather/lastSearches`
Get recent searches (requires MongoDB)

---

## ⚠️ Smart Advisories

App generates farmer-focused recommendations:
- High rain: Avoid spraying pesticides
- High humidity: Watch for fungal diseases
- Strong wind: Don't spray (drift risk)
- Good window: Optimal time to spray
- High/low temps: Irrigation adjustments

---

## 🧪 Testing

```powershell
# Test backend
Invoke-RestMethod -Uri "http://localhost:4000/" -Method GET

# Test API
$body = @{ location = "London"; save = $true } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:4000/api/weather/getWeather" `
    -Method POST -ContentType "application/json" -Body $body
```

---

## 🐛 Troubleshooting

| Error | Solution |
|-------|----------|
| Module not found | `npm install` in both folders |
| Cannot connect to backend | Ensure `npm start` is running in backend |
| MongoDB error | Whitelist your IP in MongoDB Atlas |
| API key error | Verify API key in `.env` |
| Port in use | Change PORT in `.env` |

---

## 🔐 Security

⚠️ **Never commit `.env` file!** Contains sensitive credentials.

- `.env` is in `.gitignore`
- Keep MongoDB password confidential
- Rotate credentials if exposed

---

## 📁 Project Structure

```
weather-advisory-app/
├── backend/
│   ├── server.js
│   ├── routes/weather.js
│   ├── models/Search.js
│   └── .env (create this)
└── frontend/
    ├── src/
    │   ├── App.js
    │   ├── components/ForecastChart.js
    │   ├── components/WeatherCard.js
    │   └── styles.css
    └── package.json
```

---

## 🛠️ Tech Stack

**Backend:** Node.js, Express, MongoDB, Mongoose, Axios  
**Frontend:** React 19, Chart.js, jsPDF, Axios

### 3. Add to `.env`
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
API_KEY=your_openweather_api_key
PORT=4000
```

## 📂 Project Structure

```
weather-advisory-app/
├── backend/                  # Node.js + Express server
│   ├── models/Search.js     # MongoDB schema
│   ├── routes/weather.js    # API endpoints
│   ├── server.js            # Main server
│   ├── package.json         # Dependencies
│   ├── .env                 # Credentials (not in git ⚠️)
│   └── .env.example         # Template for .env
│
├── frontend/                # (To be built)
│
├── PROJECT_SETUP.md         # Complete setup guide
├── QUICK_START.md           # Fast 5-minute setup
└── README.md                # This file
```

## 🌐 API Endpoints

### `POST /api/weather/getWeather`
Get weather forecast for a location

**Request:**
```json
{
  "location": "London",
  "save": true
}
```

**Response:** 40-item array (5 days, 3-hour forecast)
```json
{
  "cod": "200",
  "list": [
    {
      "dt": 1702332000,
      "main": {"temp": 8.5, "humidity": 75},
      "weather": [{"main": "Cloudy"}],
      "wind": {"speed": 4.2}
    }
  ],
  "city": {"name": "London", "country": "GB"}
}
```

---

### `GET /api/weather/lastSearches`
Get last 5 searches (requires MongoDB)

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "location": "London",
    "createdAt": "2025-12-12T10:30:00.000Z"
  }
]
```

---

### `GET /`
Server status
```
Backend running
```

## 🛠️ Development

### Start with Auto-Reload
```powershell
npm run dev
```

### Run in Production
```powershell
npm start
```

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| `Cannot find module 'dotenv'` | Run `npm install` |
| MongoDB connection fails | Check credentials + IP whitelist in Atlas |
| Weather API returns 401 | Verify your OpenWeatherMap API key |
| Port 4000 already in use | Change `PORT` in `.env` |

👉 **See [`PROJECT_SETUP.md`](./PROJECT_SETUP.md) for detailed troubleshooting**

## 🔐 Security

⚠️ **Never commit `.env` file!** It's in `.gitignore` and contains:
- MongoDB credentials
- API keys
- Sensitive config

If credentials were exposed:
1. Rotate MongoDB password in Atlas
2. Regenerate OpenWeatherMap API key
3. Update `.env`

## 📚 Documentation

- **[`QUICK_START.md`](./QUICK_START.md)** — Fast 5-minute setup
- **[`PROJECT_SETUP.md`](./PROJECT_SETUP.md)** — Complete guide
- **[`backend/README_backend.md`](./backend/README_backend.md)** — Backend-specific docs

## 🎯 Next Steps

- [ ] Set up MongoDB Atlas account
- [ ] Get OpenWeatherMap API key
- [ ] Create `.env` file
- [ ] Run `npm install && npm start`
- [ ] Test API endpoints
- [ ] Build frontend (React/Vue/Angular)

## 📞 Support

**Server won't start?** Check:
1. `.env` file exists and has `MONGO_URI` + `API_KEY`
2. MongoDB credentials are correct
3. Your IP is whitelisted in MongoDB Atlas
4. Port 4000 is not in use

## 📄 License

ISC

---

**Last Updated:** December 12, 2025  
**Status:** ✅ Backend ready | ⏳ Frontend pending
