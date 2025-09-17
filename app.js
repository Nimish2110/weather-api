const express = require('express');
const app = express();

// Static weather data for multiple cities
const weatherData = {
  Rohtak: { temperature: "30°C", condition: "Sunny" },
  Patna: { temperature: "28°C", condition: "Cloudy" },
  Delhi: { temperature: "32°C", condition: "Hot" }
};

// Route to get weather of a city (case insensitive)
app.get('/weather/:city', (req, res) => {
  const inputCity = req.params.city;
  const city = inputCity.charAt(0).toUpperCase() + inputCity.slice(1).toLowerCase();

  console.log(`Received request for city: ${inputCity}, normalized to: ${city}`);

  const weather = weatherData[city];

  if (weather) {
    res.json({ city, ...weather });
  } else {
    res.status(404).json({ error: "City not found" });
  }
});

// Start server on port 3000
app.listen(3000, () => {
  console.log('Weather API running at http://localhost:3000');
});
