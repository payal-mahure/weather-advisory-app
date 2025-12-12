const express = require('express');
const router = express.Router();
const axios = require('axios');
const Search = require('../models/Search');

const OPENWEATHER_URL = 'https://api.openweathermap.org/data/2.5/forecast';

router.post('/getWeather', async (req, res) => {
  try {
    const { location, save = true } = req.body;
    if (!location) return res.status(400).json({ error: 'location required' });
    
    if (!process.env.API_KEY) {
      return res.status(500).json({ error: 'API_KEY not configured on server' });
    }

    const response = await axios.get(OPENWEATHER_URL, {
      params: {
        q: location,
        appid: process.env.API_KEY,
        units: 'metric'
      }
    });

    if (process.env.MONGO_URI && save) {
      try {
        await Search.create({ location });
        const count = await Search.countDocuments();
        if (count > 5) {
          const toRemove = await Search.find().sort({ createdAt: 1 }).limit(count - 5);
          for (const r of toRemove) await Search.findByIdAndDelete(r._id);
        }
      } catch (e) {
        console.warn('Could not save search:', e.message);
      }
    }

    return res.json(response.data);
  } catch (err) {
    if (err.response) return res.status(err.response.status).json(err.response.data);
    return res.status(500).json({ error: err.message });
  }
});

router.get('/lastSearches', async (req, res) => {
  if (!process.env.MONGO_URI) return res.json([]);
  try {
    const items = await Search.find().sort({ createdAt: -1 }).limit(5);
    res.json(items);
  } catch (e) {
    res.status(500).json([]);
  }
});

module.exports = router;

module.exports = router;
