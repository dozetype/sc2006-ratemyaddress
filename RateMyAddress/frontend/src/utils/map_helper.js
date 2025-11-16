/**
 * Map Helper Utilities
 * 
 * Collection of utility functions for working with Google Maps API,
 * including place data extraction, programmatic address search, and map configuration.
 */

/**
 * Extracts and structures relevant data from a Google Maps Place object
 * 
 * Parses the address components to find street name and block number,
 * then creates a structured object containing location details and nearby amenities.
 * 
 * @param {Object} place - Google Maps Place object containing geometry and address components
 * @param {Object} results - Object containing categorized nearby amenities search results
 * @returns {Object} Structured object with streetName, blockNumber, and placeJSON containing full place details
 */
export const extractPlaceData = (place, results) => {
    // Extract street name from address components by finding the "route" type
    const streetName = place.address_components.find((c) =>
        c.types.includes("route"),
    )?.short_name;

    // Extract block/building number from address components by finding the "street_number" type
    const blockNumber = place.address_components.find((c) =>
        c.types.includes("street_number"),
    )?.short_name;

    // Return structured object with extracted data
    return {
        streetName,
        blockNumber,
        placeJSON: {
            // Structured place data for further processing
            street_name: streetName,
            position: {
                // Extract latitude from place geometry
                lat: place.geometry.location.lat(),
                // Extract longitude from place geometry
                lng: place.geometry.location.lng(),
            },
            // Include all nearby amenities search results
            amenities: results,
        },
    };
};

/**
 * Performs a programmatic address search using Google Maps Places API
 * 
 * This function executes a text-based search for a given address, retrieves
 * the first matching result, fetches detailed information, and triggers
 * the place selection handler. Used for pre-filling addresses from liked queries.
 * 
 * @param {string} formatted_adr - The formatted address string to search for
 * @param {React.RefObject} mapRef - Reference to the Google Map instance
 * @param {Function} handlePlaceSelection - Callback function to process the retrieved place details
 * @returns {Promise} Promise that resolves when place is found and selected, or rejects on error
 */
export const hardcodedSearch = (
    formatted_adr,
    mapRef,
    handlePlaceSelection,
) => {
    return new Promise((resolve, reject) => {
        // Validate that map is loaded before attempting search
        if (!mapRef.current) return reject("Map not loaded");

        // Initialize Google Maps Places Service using the current map instance
        const service = new window.google.maps.places.PlacesService(
            mapRef.current,
        );

        // Perform text-based search for the address
        service.textSearch({ query: formatted_adr }, (results, status) => {
            // Check if search was successful and returned at least one result
            if (
                status === window.google.maps.places.PlacesServiceStatus.OK &&
                results[0]
            ) {
                // Extract place ID from the first search result
                const placeId = results[0].place_id;

                // Fetch detailed information for the place using its ID
                service.getDetails(
                    { placeId },
                    (detailedPlace, detailsStatus) => {
                        // Check if details retrieval was successful
                        if (
                            detailsStatus ===
                            window.google.maps.places.PlacesServiceStatus.OK
                        ) {
                            // Trigger the place selection handler with detailed place data
                            handlePlaceSelection(detailedPlace);
                            
                            // Resolve promise to indicate successful completion
                            resolve();
                        } else {
                            // Log error and reject promise if details retrieval failed
                            console.error(
                                "Failed to get place details:",
                                detailsStatus,
                            );
                            reject(detailsStatus);
                        }
                    },
                );
            } else {
                // Log error and reject promise if text search failed
                console.error("Text search failed:", status);
                reject(status);
            }
        });
    });
};

/**
 * Configures Google Map settings when the map component loads
 * 
 * Sets up map restrictions to limit viewable area to Singapore's geographical bounds
 * and disables unnecessary UI controls to provide a cleaner, more focused interface.
 * 
 * @param {google.maps.Map} map - The Google Map instance to configure
 */
export const onMapLoad = (map) => {
    // Define geographical boundaries for Singapore
    // These coordinates create a bounding box that encompasses the entire country
    const singaporeBounds = {
        north: 1.4747,   // Northernmost latitude of Singapore
        south: 1.23,     // Southernmost latitude of Singapore
        west: 103.6,     // Westernmost longitude of Singapore
        east: 104.05,    // Easternmost longitude of Singapore
    };

    // Apply configuration options to the map
    map.setOptions({
        // Restrict map panning and viewing to Singapore boundaries
        restriction: {
            latLngBounds: singaporeBounds,
            strictBounds: true, // Prevent panning outside the defined bounds
        },
        // Disable UI controls that are not needed for this application
        streetViewControl: false,   // Hide street view pegman icon
        mapTypeControl: false,      // Hide satellite/terrain toggle
        keyboardShortcuts: false,   // Disable keyboard navigation
        fullscreenControl: false,   // Hide fullscreen button
    });
};