const axios = require('axios');

const fetchWeatherByCity = async (city) => {
  const apiKey = process.env.WEATHER_API_KEY;

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = response.data;

    return {
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
    };
  } catch (error) {
    throw new Error(`Erreur OpenWeather: ${error.response?.data?.message || error.message}`);
  }
};

module.exports = { fetchWeatherByCity };
