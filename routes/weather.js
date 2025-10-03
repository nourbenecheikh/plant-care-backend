const express = require('express');
const router = express.Router();
const { fetchWeatherByCity } = require('../services/weatherService');

router.get('/:city', async (req, res) => {
  const city = req.params.city;

  try {
    const weatherData = await fetchWeatherByCity(city);
    res.json(weatherData);
  } catch (error) {
    console.error('Erreur dans /api/weather:', error.message);
    res.status(500).json({ error: 'Impossible de récupérer la météo.' });
  }
});

module.exports = router;
