require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const weatherRoute = require('./routes/weather');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Warn if critical env vars are missing
if (!process.env.API_KEY) {
  console.warn('⚠️  API_KEY not set in .env — weather API calls may fail');
}

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI, { 
    ssl: true,
    tlsAllowInvalidCertificates: false,
    connectTimeoutMS: 10000,
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10
  })
    .then(() => console.log('✅ MongoDB Atlas connected'))
    .catch(err => {
      console.warn('⚠️  MongoDB connection failed (DB disabled):', err.message);
      console.warn('💡 To fix: Whitelist your IP in MongoDB Atlas Network Access');
    });
} else {
  console.log('ℹ️  No MONGO_URI found in .env — database disabled');
}

app.use('/api/weather', weatherRoute);

app.get('/', (req, res) => res.send('Backend running'));

app.listen(PORT, () => console.log(`✅ Server listening on port ${PORT}`));
