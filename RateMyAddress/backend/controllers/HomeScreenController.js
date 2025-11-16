const Flat = require("../models/flat");
const WeatherStats = require("../models/weatherStats");
const Query = require("../models/query");
const User = require("../models/user");

/**
 * HomeScreenController
 * Handles homepage functionality: location search, amenities selection,
 * scoring, weather comparison, and price history
 */

// ============= FLATS / PRICE HISTORY =============

/**
 * Get flats data with pagination
 */
const getFlats = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 20;
        const skip = (page - 1) * limit;

        const flats = await Flat.find().skip(skip).limit(limit);
        res.json(flats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Search flats by street name and optional block number
 * Used for displaying price history of similar properties
 */
const searchFlats = async (req, res) => {
    try {
        const { street_name, block } = req.params;
        const query = { street_name: { $regex: street_name, $options: "i" } };
        
        if (block) {
            query.block = block;
        }
        
        const flats = await Flat.find(query).limit(10);
        res.json(flats);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal Server Error OR no Flat in that area",
        });
    }
};

// ============= WEATHER STATISTICS =============

// Cache for Singapore average weather data
let singaporeAverageCache = null;
let lastUpdated = null;

/**
 * Helper: Calculate average from array
 */
function average(arr) {
    const valid = arr.filter(v => v !== null && v !== undefined);
    return valid.length ? valid.reduce((a, b) => a + b, 0) / valid.length : null;
}

/**
 * Helper: Compute Singapore-wide average weather statistics
 */
async function computeSingaporeAverage() {
    const allStations = await WeatherStats.find({});
    if (!allStations.length) return null;

    const tempAverages = [];
    const tempMins = [];
    const tempMaxs = [];
    const humidityAverages = [];
    const windAverages = [];
    const rainfallAnnuals = [];

    allStations.forEach(s => {
        if (s.temperature?.average) tempAverages.push(s.temperature.average);
        if (s.temperature?.min) tempMins.push(s.temperature.min);
        if (s.temperature?.max) tempMaxs.push(s.temperature.max);
        if (s.humidity?.average) humidityAverages.push(s.humidity.average);
        if (s.windSpeed?.average) windAverages.push(s.windSpeed.average);
        if (s.rainfall?.totalAnnual) rainfallAnnuals.push(s.rainfall.totalAnnual);
    });

    singaporeAverageCache = {
        stationName: "Singapore Average (All Stations)",
        temperature: {
            average: average(tempAverages),
            min: average(tempMins),
            max: average(tempMaxs),
        },
        humidity: {
            average: average(humidityAverages),
        },
        windSpeed: {
            average: average(windAverages),
        },
        rainfall: {
            totalAnnual: average(rainfallAnnuals),
            averageMonthly: average(rainfallAnnuals) / 12,
        },
        computedAt: new Date(),
    };

    lastUpdated = new Date();
    console.log("✅ Computed Singapore Average Weather");
    return singaporeAverageCache;
}

/**
 * Get weather statistics for a specific location
 * Compares local weather to Singapore average
 */
const getWeatherStats = async (req, res) => {
    try {
        const { lat, lng } = req.query;
        
        const queryLat = parseFloat(lat);
        const queryLng = parseFloat(lng);
        
        if (isNaN(queryLat) || isNaN(queryLng)) {
            return res.status(400).json({ error: "Invalid coordinates" });
        }
        
        const allStations = await WeatherStats.find({});
        if (!allStations.length) {
            return res.status(404).json({ error: "No station data available" });
        }

        // Compute Singapore average if not cached or outdated (24 hours)
        if (!singaporeAverageCache || (Date.now() - lastUpdated > 24 * 3600 * 1000)) {
            await computeSingaporeAverage();
        }

        const toRad = (x) => (x * Math.PI) / 180;
        const R = 6371e3; // Earth's radius in meters
        
        // Calculate distances for all stations using Haversine formula
        const distances = allStations.map(station => {
            const stationLat = station.location.latitude;
            const stationLng = station.location.longitude;
            
            const φ1 = toRad(queryLat);
            const φ2 = toRad(stationLat);
            const Δφ = toRad(stationLat - queryLat);
            const Δλ = toRad(stationLng - queryLng);
            const a =
                Math.sin(Δφ / 2) ** 2 +
                Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
            const distance = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            
            return { station, distance };
        });

        distances.sort((a, b) => a.distance - b.distance);
        
        // Find nearest station with data for each metric
        const findNearestWithData = (checkFn) => {
            for (let d of distances) {
                if (checkFn(d.station)) {
                    return { 
                        station: d.station, 
                        distance: d.distance 
                    };
                }
            }
            return null;
        };

        const tempStation = findNearestWithData(s => s.temperature?.average != null);
        const humidityStation = findNearestWithData(s => s.humidity?.average != null);
        const windStation = findNearestWithData(s => s.windSpeed?.average != null);
        const rainfallStation = findNearestWithData(s => s.rainfall?.totalAnnual != null);

        res.json({
            temperature: tempStation?.station.temperature || null,
            humidity: humidityStation?.station.humidity || null,
            windSpeed: windStation?.station.windSpeed || null,
            rainfall: rainfallStation?.station.rainfall || null,
            singaporeAverage: singaporeAverageCache,
            sources: {
                temperature: {
                    station: tempStation?.station.stationName || null,
                    distance: tempStation ? Math.round(tempStation.distance) : null
                },
                humidity: {
                    station: humidityStation?.station.stationName || null,
                    distance: humidityStation ? Math.round(humidityStation.distance) : null
                },
                windSpeed: {
                    station: windStation?.station.stationName || null,
                    distance: windStation ? Math.round(windStation.distance) : null
                },
                rainfall: {
                    station: rainfallStation?.station.stationName || null,
                    distance: rainfallStation ? Math.round(rainfallStation.distance) : null
                }
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// ============= SCORING / LIKED LOCATIONS =============

/**
 * Save a liked location with its score
 * Creates a query record and links it to the user
 */
const saveLikedLocation = async (req, res) => {
    try {
        const { address, amenities, score, userID } = req.body;

        // Create a new query document
        const newQuery = new Query({ address, amenities, score, user: userID });
        const savedQuery = await newQuery.save();

        // Update the user's 'queries' field to reference this query
        await User.findByIdAndUpdate(userID, {
            $push: { queries: savedQuery.id },
        });

        res.status(201).json(savedQuery);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    // Flats / Price History
    getFlats,
    searchFlats,
    
    // Weather Statistics
    getWeatherStats,
    
    // Scoring / Liked Locations
    saveLikedLocation,
};