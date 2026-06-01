const { getWeatherByCity } = require("../services/weatherService");

const fetchWeather = async (req, res) => {
  try {
    const city = req.params.city;

    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }

    const data = await getWeatherByCity(city);

    res.json({
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description
    });

  } catch (error) {
    res.status(500).json({ error: "Unable to fetch weather" });
  }
};

module.exports = { fetchWeather };