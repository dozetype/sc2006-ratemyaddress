/**
 * amenityTypes:
 * Maps each high-level amenity category to an array of specific Google Places types.
 * This categorization helps group similar places for filtering or display purposes.
 */
export const amenityTypes = {
    transport: ["bus_station", "train_station", "subway_station", "transit_station"],
    food: ["restaurant", "cafe", "bar"],
    sports: ["gym", "sports_complex"],
    shopping: ["shopping_mall"],
    healthcare: ["hospital", "dentist"],
    education: ["primary_school", "secondary_school", "university", "library"],
    nature: ["park", "beach"],
};

/**
 * amenityTypeEmojis:
 * Provides a representative emoji for each amenity category.
 * These emojis can be used in UI elements to visually distinguish categories.
 */
export const amenityTypeEmojis = {
    transport: "🚌",         // Bus emoji for transport category
    food: "🍽️",              // Fork and knife with plate for food
    sports: "🏋️",            // Person lifting weights for sports
    shopping: "🛍️",          // Shopping bags for shopping
    healthcare: "🏥",         // Hospital for healthcare
    education: "🏫",          // School building for education
    nature: "🌳",             // Deciduous tree for nature
};

/**
 * AMENITY_TYPE_COLORS:
 * Color hex codes associated with each amenity category.
 * Used for styling markers, labels, or UI accents to visually group amenities.
 */
export const AMENITY_TYPE_COLORS = {
    transport: "#1E90FF",  // Dodger Blue for transport
    food: "#FF6347",       // Tomato red for food
    sports: "#32CD32",     // Lime Green for sports
    shopping: "#FF8C00",   // Dark Orange for shopping
    healthcare: "#4682B4", // Steel Blue for healthcare
    education: "#FFD700",  // Gold for education
    nature: "#228B22",     // Forest Green for nature
};
