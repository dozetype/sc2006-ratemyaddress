const flatsRouter = require("express").Router();
const homeScreenController = require("../controllers/HomeScreenController");

/**
 * Flats Routes
 * Handles property price history data for the home screen
 */

// Get flats with pagination
// GET /api/flats?page=1
flatsRouter.get("/", homeScreenController.getFlats);

// Search flats by street name and optional block number
// GET /api/flats/:street_name
// GET /api/flats/:street_name/:block
flatsRouter.get("/:street_name/:block?", homeScreenController.searchFlats);

module.exports = flatsRouter;