# 📝 COMPLETE SETUP COMMANDS

Copy-paste these commands in order. Follow the exact steps.

---

## 🔧 PREREQUISITES CHECK

```powershell
# Check Node.js is installed
node --version

# Check npm is installed
npm --version

# Should show v16+ for Node.js
```

---

## 📦 BACKEND SETUP

```powershell
# 1. Navigate to backend
cd "D:\payal projects\weather-advisory-app\backend"

# 2. Create .env file from template
copy .env.example .env

# 3. STOP HERE! Edit .env with your credentials
# Open backend/.env in VS Code and fill:
# - MONGO_URI (from MongoDB Atlas)
# - API_KEY (from OpenWeatherMap)

# 4. Install dependencies
npm install

# 5. Start backend server
npm start

# Expected output:
# ✅ Server listening on port 4000
# ✅ MongoDB Atlas connected

# KEEP THIS TERMINAL OPEN!
```

---

## 🎨 FRONTEND SETUP (NEW TERMINAL)

Open a **NEW PowerShell/Terminal window** and run:

```powershell
# 1. Navigate to frontend
cd "D:\payal projects\weather-advisory-app\frontend"

# 2. Install dependencies
npm install

# 3. Start frontend server
npm start

# Browser will automatically open at http://localhost:3000
# You should see the Weather Advisory app

# KEEP THIS TERMINAL OPEN!
```

---

## ✅ VERIFY BOTH ARE RUNNING

**Backend Terminal (Terminal 1):**
```
✅ Server listening on port 4000
✅ MongoDB Atlas connected
```

**Frontend Terminal (Terminal 2):**
```
Compiled successfully!
Local: http://localhost:3000
```

---

## 🧪 TEST THE APP

1. **Enter a city:** Type "Pune" in the search box
2. **Click "Get Forecast"**
3. **You should see:**
   - 📊 Temperature bar chart
   - ⚠️ Weather advisories
   - 📋 Detailed weather cards
   - 📥 "Download PDF" button

---

## 🛑 TO STOP

Press `Ctrl+C` in each terminal

---

## 📞 TROUBLESHOOTING COMMANDS

### Check if port is in use
```powershell
netstat -ano | findstr :4000
```

### Kill process on port 4000
```powershell
Get-Process | Where-Object {$_.Port -eq 4000} | Stop-Process -Force
```

### Reinstall all packages
```powershell
cd backend
rm -r node_modules
npm install
```

### Clear npm cache
```powershell
npm cache clean --force
```

---

## 📄 FILES TO EDIT

Before running, make sure to edit:

**File:** `D:\payal projects\weather-advisory-app\backend\.env`

```env
MONGO_URI=mongodb+srv://weatherUser:PayalMahure29@cluster0.xgu29vd.mongodb.net/weather?retryWrites=true&w=majority&ssl=true
API_KEY=b9b4987724b480f534d5d9235a28f233
PORT=4000
```

Replace:
- `weatherUser` → Your MongoDB username
- `PayalMahure29` → Your MongoDB password
- `b9b4987724b480f534d5d9235a28f233` → Your OpenWeatherMap API key

---

## 🎯 FINAL CHECKLIST

- [ ] Node.js v16+ installed
- [ ] MongoDB Atlas cluster created
- [ ] OpenWeatherMap API key obtained
- [ ] `.env` file created and filled
- [ ] Backend `npm install` done
- [ ] Frontend `npm install` done
- [ ] Backend running on port 4000
- [ ] Frontend running on port 3000
- [ ] Can search for weather
- [ ] See temperature chart
- [ ] See weather advisories
- [ ] PDF download works

✅ All checked? **You're ready to use the app!**

---

**Made with ❤️ | Last Updated: December 12, 2025**
