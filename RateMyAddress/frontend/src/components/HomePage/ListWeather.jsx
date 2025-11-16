import React, { useState, useEffect } from "react";
import axios from "axios";

/**
 * ListWeather Component
 * 
 * Displays yearly weather comparison data for a specific location in Singapore.
 * Compares local weather statistics (temperature, humidity, wind speed, rainfall) 
 * from the nearest weather station against Singapore-wide averages.
 * 
 * Props:
 * @param {number} lat - Latitude coordinate of the location to fetch weather data for
 * @param {number} lng - Longitude coordinate of the location to fetch weather data for
 */
const ListWeather = ({ lat, lng }) => {
    // State to store the fetched weather statistics data
    const [weatherStats, setWeatherStats] = useState(null);
    
    // State to track loading status during API request
    const [loading, setLoading] = useState(true);
    
    // State to store any error messages from failed API requests
    const [error, setError] = useState(null);

    /**
     * Effect hook to fetch weather statistics when coordinates change
     * Triggers API call whenever lat or lng props are updated
     */
    useEffect(() => {
        // Exit early if coordinates are not provided
        if (!lat || !lng) return;

        /**
         * Asynchronous function to fetch weather statistics from backend API
         * Sends GET request with lat/lng query parameters and updates component state
         */
        const fetchWeatherStats = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axios.get("http://localhost:3001/api/weather-stats", {
                    params: { lat, lng },
                });
                setWeatherStats(response.data);
            } catch (err) {
                // Extract error message from response or use default error message
                setError(err.response?.data?.error || err.message);
            } finally {
                // Always set loading to false after request completes
                setLoading(false);
            }
        };

        fetchWeatherStats();
    }, [lat, lng]); // Re-run effect when coordinates change

    // Display loading message while fetching data
    if (loading) return <div className="text-gray-600 text-sm">Loading weather statistics...</div>;
    
    // Display error message if API request failed
    if (error) return <div className="text-red-600 text-sm">Weather data unavailable</div>;
    
    // Return null if no weather data is available
    if (!weatherStats) return null;

    // Destructure weather statistics from the API response
    const {
        temperature,
        humidity,
        windSpeed,
        rainfall,
        singaporeAverage,
        sources,
    } = weatherStats;

    /**
     * Renders a single weather metric row with local and Singapore average comparison
     * 
     * @param {string} label - Display label for the metric (e.g., "Temperature")
     * @param {string} unit - Unit of measurement (e.g., "°C", "%")
     * @param {Object} local - Local weather data object with average, min, max values
     * @param {Object} sg - Singapore average data object with average, min, max values
     * @param {string} color - Tailwind color name for styling the local data box
     * @param {Object} source - Source information including station name and distance
     * @returns {JSX.Element} Formatted metric row with local and average comparison
     */
    const renderMetricRow = (label, unit, local, sg, color, source) => (
        <div className="py-3 border-b border-gray-100 last:border-0">
            {/* Header section with metric label and data source information */}
            <div className="flex justify-between items-center mb-2">
                <div className="text-xs text-gray-500 font-medium">{label}</div>
                {source?.station && (
                    <div className="text-[10px] text-gray-400">
                        {source.station} • {source.distance}m
                    </div>
                )}
            </div>
            
            {/* Two-column grid displaying local data and Singapore average */}
            <div className="grid grid-cols-2 gap-4">
                {/* Local weather data box with color-coded background */}
                <div className={`rounded p-2 bg-${color}-50`}>
                    <div className="text-xs text-gray-600 mb-1">Local</div>
                    <div className={`font-bold text-lg text-${color}-700`}>
                        {local?.average?.toFixed(1) ?? "N/A"}{unit}
                    </div>
                    <div className="text-xs text-gray-500">
                        {local?.min?.toFixed(1)} - {local?.max?.toFixed(1)}{unit}
                    </div>
                </div>
                
                {/* Singapore average data box with neutral gray background */}
                <div className="rounded p-2 bg-gray-50">
                    <div className="text-xs text-gray-600 mb-1">Singapore Average</div>
                    <div className="font-bold text-lg text-gray-700">
                        {sg?.average?.toFixed(1) ?? "N/A"}{unit}
                    </div>
                    <div className="text-xs text-gray-500">
                        {sg?.min?.toFixed(1)} - {sg?.max?.toFixed(1)}{unit}
                    </div>
                </div>
            </div>
        </div>
    );

    /**
     * Renders rainfall data row with annual and monthly averages
     * Rainfall requires special handling as it uses total annual values instead of averages
     * 
     * @param {Object} local - Local rainfall data with totalAnnual value
     * @param {Object} sg - Singapore average rainfall data with totalAnnual value
     * @param {Object} source - Source information including station name and distance
     * @returns {JSX.Element} Formatted rainfall row with annual totals and monthly estimates
     */
    const renderRainfallRow = (local, sg, source) => (
        <div className="py-3">
            {/* Header section with rainfall label and data source */}
            <div className="flex justify-between items-center mb-2">
                <div className="text-xs text-gray-500 font-medium">Rainfall (mm/year)</div>
                {source?.station && (
                    <div className="text-[10px] text-gray-400">
                        {source.station} • {source.distance}m
                    </div>
                )}
            </div>
            
            {/* Two-column grid for local and Singapore average rainfall */}
            <div className="grid grid-cols-2 gap-4">
                {/* Local rainfall data with indigo color scheme */}
                <div className="rounded p-2 bg-indigo-50">
                    <div className="text-xs text-gray-600 mb-1">Local</div>
                    <div className="font-bold text-lg text-indigo-700">
                        {local?.totalAnnual?.toFixed(0) ?? "N/A"} mm
                    </div>
                    {/* Calculate and display estimated monthly average */}
                    <div className="text-xs text-gray-500">
                        ~{(local?.totalAnnual / 12)?.toFixed(0) ?? "N/A"} mm/month
                    </div>
                </div>
                
                {/* Singapore average rainfall data */}
                <div className="rounded p-2 bg-gray-50">
                    <div className="text-xs text-gray-600 mb-1">Singapore Average</div>
                    <div className="font-bold text-lg text-gray-700">
                        {sg?.totalAnnual?.toFixed(0) ?? "N/A"} mm
                    </div>
                    {/* Calculate and display estimated monthly average for Singapore */}
                    <div className="text-xs text-gray-500">
                        ~{(sg?.totalAnnual / 12)?.toFixed(0) ?? "N/A"} mm/month
                    </div>
                </div>
            </div>
        </div>
    );

    // Main component render
    return (
        <div className="bg-white rounded-lg shadow-md p-5 max-w-2xl w-full mt-4">
            {/* Component header with title and description */}
            <h3 className="text-xl font-bold text-gray-800 mb-1">
                Yearly Weather Comparison
            </h3>
            <p className="text-sm text-gray-500 mb-4">
                Data from nearest stations with available measurements
            </p>

            {/* Container for all weather metric rows */}
            <div className="space-y-0">
                {/* Render temperature comparison */}
                {renderMetricRow(
                    "Temperature",
                    "°C",
                    temperature,
                    singaporeAverage?.temperature,
                    "orange",
                    sources?.temperature
                )}
                
                {/* Render humidity comparison */}
                {renderMetricRow(
                    "Humidity",
                    "%",
                    humidity,
                    singaporeAverage?.humidity,
                    "blue",
                    sources?.humidity
                )}
                
                {/* Render wind speed comparison */}
                {renderMetricRow(
                    "Wind Speed",
                    " m/s",
                    windSpeed,
                    singaporeAverage?.windSpeed,
                    "teal",
                    sources?.windSpeed
                )}
                
                {/* Render rainfall comparison */}
                {renderRainfallRow(rainfall, singaporeAverage?.rainfall, sources?.rainfall)}
            </div>

            {/* Footer with data source information and last update timestamp */}
            <p className="text-xs text-gray-400 text-center mt-4 pt-3 border-t">
                Singapore average from all stations • Updated {new Date(singaporeAverage?.computedAt).toLocaleDateString()}
            </p>
        </div>
    );
};

export default ListWeather;