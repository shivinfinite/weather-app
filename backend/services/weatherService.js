const axios = require("axios");
const { API_KEY } = require("../config/env");

const getWeatherByCity = async (city) => {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  const response = await axios.get(url);
  return response.data;
};

module.exports = { getWeatherByCity };