# ⚡ Quick Start - 5 Minutes

## 1️⃣ Open Terminal
Go to project root:
```powershell
cd "D:\payal projects\weather-advisory-app"
```

## 2️⃣ Setup Backend
```powershell
cd backend
cp .env.example .env
```

## 3️⃣ Edit `.env` with Your Credentials
Open `backend\.env` and add:
```env
MONGO_URI=mongodb+srv://weatherUser:PayalMahure29@cluster0.xgu29vd.mongodb.net/weather-db?retryWrites=true&w=majority
API_KEY=b9b4987724b480f534d5d9235a28f233
PORT=4000
```

## 4️⃣ Install & Start
```powershell
npm install
npm start
```

## 5️⃣ Test API
Open browser and go to:
```
http://localhost:4000/
```

Should show: `Backend running`

---

## 📝 Test Weather Endpoint

**Using PowerShell:**
```powershell
$body = @{
    location = "London"
    save = $true
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:4000/api/weather/getWeather" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body | ConvertTo-Json | Out-String
```

**Expected Response:**
```json
{
  "cod": "200",
  "list": [...],
  "city": {
    "name": "London",
    "country": "GB"
  }
}
```

---

## 🚨 Common Issues

| Issue | Fix |
|-------|-----|
| `Cannot find module` | Run `npm install` |
| `No MONGO_URI found` | Add MONGO_URI to `.env` |
| `MongoDB connection error` | Check credentials + IP whitelist in Atlas |
| `API_KEY not set` | Add API_KEY to `.env` |
| `Port 4000 in use` | Change PORT in `.env` or stop other app |

---

## 📚 Full Docs
See `PROJECT_SETUP.md` for complete guide.

## 🔧 Development Mode
Auto-reload on file changes:
```powershell
npm run dev
```

## 🛑 Stop Server
```powershell
Ctrl+C
```
