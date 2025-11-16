// Import the Mongoose library for MongoDB object modeling
const mongoose = require("mongoose");

// Define the schema for weather statistics at a specific weather station
const weatherStatsSchema = new mongoose.Schema({
    // Unique identifier for the weather station
    stationId: {
        type: String,
        required: true,
        unique: true, // Ensures each station has only one record in the database
    },
    
    // Human-readable name of the weather station
    stationName: {
        type: String,
        required: true,
    },
    
    // Geographic coordinates of the weather station
    location: {
        // Latitude coordinate (e.g., 1.3521 for Singapore)
        latitude: {
            type: Number,
            required: true,
        },
        // Longitude coordinate (e.g., 103.8198 for Singapore)
        longitude: {
            type: Number,
            required: true,
        },
    },
    
    // Temperature statistics aggregated over a year (in degrees Celsius)
    temperature: {
        average: Number, // Mean temperature
        min: Number,     // Lowest recorded temperature
        max: Number,     // Highest recorded temperature
    },
    
    // Humidity statistics aggregated over a year (in percentage)
    humidity: {
        average: Number, // Mean humidity level
        min: Number,     // Lowest recorded humidity
        max: Number,     // Highest recorded humidity
    },
    
    // Wind speed statistics aggregated over a year (typically in km/h or m/s)
    windSpeed: {
        average: Number, // Mean wind speed
        min: Number,     // Lowest recorded wind speed
        max: Number,     // Highest recorded wind speed
    },
    
    // Rainfall statistics aggregated over a year (in millimeters)
    rainfall: {
        totalAnnual: Number,    // Total rainfall for the year
        averageMonthly: Number, // Average monthly rainfall
    },
    
    // Timestamp of when these statistics were last updated
    lastUpdated: {
        type: Date,
        default: Date.now, // Automatically set to current date/time when document is created
    },
});

// Create a geospatial index on location coordinates for efficient proximity queries
// Enables fast lookup of weather stations near a given coordinate
weatherStatsSchema.index({ "location.latitude": 1, "location.longitude": 1 });

// Configure JSON transformation for cleaner API responses
weatherStatsSchema.set("toJSON", {
    // Transform function that modifies the document when converted to JSON
    transform: (document, returnedObj) => {
        returnedObj.id = returnedObj._id.toString(); // Convert MongoDB _id to string and expose as 'id'
        delete returnedObj._id; // Remove the original _id field
        delete returnedObj.__v; // Remove Mongoose's version key (__v)
    },
});

// Export the Mongoose model for use in other parts of the application
// Collection name in MongoDB will be "weatherstats" (lowercase, pluralized)
module.exports = mongoose.model("WeatherStats", weatherStatsSchema);