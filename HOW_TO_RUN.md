# 🎯 How to Run This Project - Step by Step

## Option 1: Fastest Way (5 minutes)

```
START
  ↓
Open PowerShell in project folder
  ↓
cd backend
  ↓
cp .env.example .env
  ↓
Edit .env file (add MongoDB URI + API Key)
  ↓
npm install
  ↓
npm start
  ↓
Open browser → http://localhost:4000
  ↓
See "Backend running" message ✅
  ↓
Test API (use QUICK_START.md example)
  ↓
END ✅
```

---

## Option 2: Using Setup Script

```
START
  ↓
Open PowerShell as Administrator
  ↓
cd "D:\payal projects\weather-advisory-app"
  ↓
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
  ↓
.\backend\setup.ps1
  ↓
Script will prompt you to edit .env
  ↓
Server starts automatically
  ↓
END ✅
```

---

## Complete Manual Setup

### Phase 1: Preparation (Before Coding)

```
1. Create MongoDB Atlas account
   → cloud.mongodb.com → Sign up

2. Create MongoDB Cluster
   → Free tier M0 is fine
   → Create in your region

3. Create Database User
   → Database Access → Add New Database User
   → Username: weatherUser
   → Password: [secure password]
   → Note username + password

4. Add Your IP
   → Network Access → Add Current IP
   → OR use 0.0.0.0 (allow all - dev only!)

5. Copy Connection String
   → Clusters → Connect → Node.js
   → Copy string like:
     mongodb+srv://username:password@cluster0.xgu29vd.mongodb.net/dbname

6. Get OpenWeatherMap API Key
   → openweathermap.org/api
   → Sign up → Dashboard → Copy API Key
```

### Phase 2: Backend Setup

```
Step 1: Navigate
└─ cd backend

Step 2: Create .env
└─ cp .env.example .env

Step 3: Edit .env
├─ MONGO_URI=mongodb+srv://weatherUser:password@cluster0.xgu29vd.mongodb.net/weather-db?retryWrites=true
├─ API_KEY=your_openweather_key
└─ PORT=4000

Step 4: Install
└─ npm install

Step 5: Start
└─ npm start

Step 6: Test
├─ Open http://localhost:4000
├─ Should see: "Backend running"
└─ ✅ Success!
```

### Phase 3: Test API

```
Method 1: Browser
├─ Go to: http://localhost:4000/
└─ See: "Backend running"

Method 2: PowerShell
├─ Run: Invoke-RestMethod -Uri "http://localhost:4000/" -Method GET
└─ See: Backend running

Method 3: Test Weather Endpoint
├─ POST http://localhost:4000/api/weather/getWeather
├─ Body: { "location": "London", "save": true }
└─ See: Full 5-day weather forecast

Method 4: Recent Searches
├─ GET http://localhost:4000/api/weather/lastSearches
└─ See: Array of recent searches
```

---

## File Reference

### What Each File Does

```
.env.example
├─ Template for credentials
└─ DON'T EDIT directly; copy to .env first

.env ⚠️
├─ Your real credentials
├─ IN .gitignore (not committed)
└─ NEVER share publicly

.gitignore
├─ Tells Git what to ignore
└─ Includes: .env, node_modules/

package.json
├─ Lists all dependencies
├─ npm install reads this
└─ Can run: npm start, npm run dev

server.js
├─ Main server file
├─ Creates Express app
├─ Connects to MongoDB
└─ Starts on PORT 4000

routes/weather.js
├─ Defines API endpoints
├─ POST /api/weather/getWeather
├─ GET /api/weather/lastSearches
└─ GET /

models/Search.js
├─ MongoDB database schema
├─ Defines "Search" collection
└─ Stores: location, createdAt
```

---

## Environment Variables Explained

```
MONGO_URI
├─ What: MongoDB connection string
├─ Example: mongodb+srv://weatherUser:pass@cluster0.xgu29vd.mongodb.net/dbname
├─ Where to get: MongoDB Atlas → Connect → Node.js
└─ Required: No (if missing, DB disabled)

API_KEY
├─ What: OpenWeatherMap API authentication
├─ Example: abc123def456...
├─ Where to get: openweathermap.org/api dashboard
└─ Required: Yes (needed for weather data)

PORT
├─ What: Server listening port
├─ Example: 4000 (or 3000, 5000, 8080, etc.)
├─ Default: 4000 if not set
└─ Required: No
```

---

## Quick Commands Reference

```powershell
# Install dependencies
npm install

# Start server (production)
npm start

# Start server (development with auto-reload)
npm run dev

# Stop server
Ctrl+C

# Check npm version
npm --version

# Check Node version
node --version

# Install single package
npm install package-name

# Check if port is in use (Windows)
netstat -ano | findstr :4000
```

---

## Troubleshooting Decision Tree

```
Server won't start?
├─ Error: "Cannot find module X"
│  └─ Solution: npm install
│
├─ Error: "ENOENT: no such file or directory '.env'"
│  └─ Solution: cp .env.example .env
│
├─ Error: "No MONGO_URI found"
│  └─ This is OK (DB optional)
│  └─ But if you want: Add MONGO_URI to .env
│
├─ Error: "MongoDB connection error: SSL"
│  └─ Check: Credentials in MONGO_URI
│  └─ Check: IP whitelisted in Atlas
│
├─ Error: "Port 4000 already in use"
│  └─ Solution: Change PORT in .env or netstat -ano | findstr :4000
│
└─ Error: "API returns 401"
   └─ Check: API_KEY is valid in .env
   └─ Check: API key hasn't expired
```

---

## Success Checklist

- [ ] Node.js installed (`node --version` works)
- [ ] MongoDB Atlas account created
- [ ] OpenWeatherMap API key obtained
- [ ] `.env` file created from `.env.example`
- [ ] `.env` has valid MONGO_URI and API_KEY
- [ ] Ran `npm install` successfully
- [ ] Server starts with `npm start`
- [ ] Can access `http://localhost:4000/`
- [ ] See "Backend running" message
- [ ] Can test weather endpoint

✅ **All checked? You're ready to go!**

---

## Next: Frontend Setup

Once backend works, build frontend:
- [ ] React / Vue / Angular
- [ ] Connect to `http://localhost:4000/api/weather`
- [ ] Display forecast in UI
- [ ] Add search history UI

---

## Pro Tips

💡 **Use development mode while coding:**
```powershell
npm run dev
```
Auto-reloads when you change files!

💡 **Test API quickly in PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:4000/" -Method GET
```

💡 **View all environment variables:**
```powershell
Get-Content .\.env
```

💡 **Kill process on port 4000:**
```powershell
Get-Process | Where-Object {$_.Port -eq 4000} | Stop-Process
```

---

**Made with ❤️ | Last Updated: December 12, 2025**
