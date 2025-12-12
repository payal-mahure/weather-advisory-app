# 🚀 QUICK SETUP GUIDE

## 📋 What You Need (Before Starting)

- ✅ Node.js v16+ installed
- ✅ MongoDB Atlas account (free)
- ✅ OpenWeatherMap API key (free)

---

## ⚡ 3-STEP QUICK START

### STEP 1: Get Your Credentials

**MongoDB Atlas:**
1. Go to https://cloud.mongodb.com/
2. Sign in → Clusters → Connect → Drivers → Node.js
3. Copy connection string
4. Replace `<username>`, `<password>`, `<dbname>`

**OpenWeatherMap:**
1. Go to https://openweathermap.org/api
2. Sign up → Dashboard → Copy API Key

---

### STEP 2: Configure Backend

**Edit `backend/.env`:**

```env
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xgu29vd.mongodb.net/weather-db?retryWrites=true&w=majority&ssl=true
API_KEY=YOUR_API_KEY_HERE
PORT=4000
```

---

### STEP 3: Run Both Servers

**Terminal 1 (Backend):**
```powershell
cd backend
npm install
npm start
```

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm install
npm start
```

**Browser:** Opens at http://localhost:3000

---

## ✅ YOU'RE DONE!

- Enter city name
- Click "Get Forecast"
- See weather chart, advisories, and details
- Download as PDF

---

## 🆘 Stuck?

| Problem | Solution |
|---------|----------|
| `Cannot find module` | Run `npm install` |
| `MongoDB error` | Check credentials in `.env` |
| `Can't connect to backend` | Ensure `npm start` is running |
| `401 API error` | Verify OpenWeatherMap API key |

See full **README.md** for detailed troubleshooting!
