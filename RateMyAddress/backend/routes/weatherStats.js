const express = require("express");
const homeScreenController = require("../controllers/HomeScreenController");
const router = express.Router();

/**
 * Weather Stats Routes
 * Handles weather data comparison for the home screen
 */

// Get weather statistics for a specific location
// GET /api/weather-stats?lat=1.3521&lng=103.8198
router.get("/", homeScreenController.getWeatherStats);

module.exports = router;