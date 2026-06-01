const express = require("express");
const router = express.Router();
const { fetchWeather } = require("../controllers/weatherController");

router.get("/weather/:city", fetchWeather);

module.exports = router;