const axios = require("axios");
const mongoose = require("mongoose");
const path = require("path");

// Load environment variables from backend/.env
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const WeatherStats = require("../models/weatherStats");

// Check if MONGODB_URI is loaded
if (!process.env.MONGODB_URI) {
    console.error("ERROR: MONGODB_URI not found in environment variables!");
    console.error("Please make sure you have a .env file in the backend directory with:");
    console.error("MONGODB_URI=your_mongodb_connection_string");
    process.exit(1);
}

// Fetch current realtime data to get station information
const fetchRealtimeData = async (type) => {
    try {
        const response = await axios.get(
            `https://api-open.data.gov.sg/v2/real-time/api/${type}`
        );
        return response.data.data;
    } catch (error) {
        console.error(`Error fetching ${type}:`, error.message);
        return null;
    }
};

// Fetch historical data for every day in the past year
const fetchHistoricalSample = async (type) => {
    const samples = [];
    const today = new Date();
    const oneYearAgo = new Date(today);
    oneYearAgo.setFullYear(today.getFullYear() - 1);
    
    // Generate all dates for the past year
    const currentDate = new Date(oneYearAgo);
    let dayCount = 0;
    
    while (currentDate <= today) {
        const dateStr = currentDate.toISOString().split('T')[0];
        dayCount++;
        
        try {
            const response = await axios.get(
                `https://api-open.data.gov.sg/v2/real-time/api/${type}`,
                { params: { date: dateStr } }
            );
            
            if (response.data && response.data.data) {
                samples.push(response.data.data);
                console.log(`✓ Fetched ${type} for ${dateStr} (${dayCount}/365)`);
            }
            
            // Rate limiting - wait 1 second between requests
            await new Promise(resolve => setTimeout(resolve, 1000));
            
        } catch (error) {
            console.error(`✗ Error fetching ${type} for ${dateStr}`);
        }
        
        // Move to next day
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    console.log(`Completed: ${samples.length} days fetched out of ${dayCount} attempted`);
    return samples;
};

// Calculate aggregate statistics from samples
const calculateAggregates = (samples) => {
    const stationData = {};
    
    samples.forEach(sample => {
        if (!sample.stations || !sample.readings) return;
        
        sample.stations.forEach((station, idx) => {
            const stationId = station.id;
            
            if (!stationData[stationId]) {
                stationData[stationId] = {
                    stationId: station.id,
                    stationName: station.name,
                    location: station.location,
                    values: []
                };
            }
            
            const reading = sample.readings[0]?.data[idx];
            if (reading && reading.value !== null && reading.value !== undefined) {
                stationData[stationId].values.push(reading.value);
            }
        });
    });
    
    // Calculate stats for each station
    const aggregates = {};
    
    Object.entries(stationData).forEach(([stationId, data]) => {
        const values = data.values;
        
        if (values.length === 0) return;
        
        aggregates[stationId] = {
            stationId: data.stationId,
            stationName: data.stationName,
            location: data.location,
            average: values.reduce((a, b) => a + b, 0) / values.length,
            min: Math.min(...values),
            max: Math.max(...values),
            samples: values.length
        };
    });
    
    return aggregates;
};

// Main aggregation function
const aggregateAllWeatherData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("✓ Connected to MongoDB\n");

        console.log("=== Starting Weather Data Aggregation ===\n");
        console.log("This will fetch data for EVERY DAY in the past year (365 days)");
        console.log("Estimated time: 25-30 minutes per weather type (~2 hours total)\n");
        console.log("Please be patient, this is a one-time setup!\n");

        const types = [
            "air-temperature",
            "relative-humidity", 
            "wind-speed",
            "rainfall"
        ];

        const allAggregates = {};

        // Process each weather type
        for (const type of types) {
            console.log(`\n--- Processing ${type} ---`);
            console.log(`Fetching 365 days of data... (this will take ~6-7 minutes)`);
            const samples = await fetchHistoricalSample(type);
            const aggregates = calculateAggregates(samples);
            
            Object.entries(aggregates).forEach(([stationId, data]) => {
                if (!allAggregates[stationId]) {
                    allAggregates[stationId] = {
                        stationId: data.stationId,
                        stationName: data.stationName,
                        location: data.location,
                    };
                }
                
                if (type === "air-temperature") {
                    allAggregates[stationId].temperature = {
                        average: data.average,
                        min: data.min,
                        max: data.max,
                    };
                } else if (type === "relative-humidity") {
                    allAggregates[stationId].humidity = {
                        average: data.average,
                        min: data.min,
                        max: data.max,
                    };
                } else if (type === "wind-speed") {
                    allAggregates[stationId].windSpeed = {
                        average: data.average,
                        min: data.min,
                        max: data.max,
                    };
                } else if (type === "rainfall") {
                    // Rainfall is cumulative
                    allAggregates[stationId].rainfall = {
                        totalAnnual: data.average * 365, // Extrapolate from samples
                        averageMonthly: data.average * 30,
                    };
                }
            });
            
            console.log(`✓ Processed ${Object.keys(aggregates).length} stations`);
        }

        // Save to database
        console.log("\n--- Saving to database ---");
        let saved = 0;
        
        for (const [stationId, data] of Object.entries(allAggregates)) {
            try {
                await WeatherStats.findOneAndUpdate(
                    { stationId: stationId },
                    { ...data, lastUpdated: new Date() },
                    { upsert: true, new: true }
                );
                saved++;
                console.log(`✓ Saved ${data.stationName}`);
            } catch (error) {
                console.error(`✗ Error saving ${stationId}:`, error.message);
            }
        }

        console.log("\n=== Aggregation Complete! ===");
        console.log(`✓ Saved ${saved} weather stations`);
        console.log("✓ You can now query this data in your application");

    } catch (error) {
        console.error("✗ Error in aggregation:", error);
    } finally {
        await mongoose.connection.close();
        console.log("\n✓ Database connection closed");
    }
};

// Run the script
console.log("Starting weather data aggregation...\n");
aggregateAllWeatherData();