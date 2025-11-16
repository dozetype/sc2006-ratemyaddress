/**
 * Calculate the distance between two coordinates using Haversine formula
 */
export const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371e3; // Earth's radius in meters
    const a1 = (lat1 * Math.PI) / 180;
    const a2 = (lat2 * Math.PI) / 180;
    const da1 = ((lat2 - lat1) * Math.PI) / 180;
    const da2 = ((lng2 - lng1) * Math.PI) / 180;
    const a =
        Math.sin(da1 / 2) ** 2 +
        Math.cos(a1) * Math.cos(a2) * Math.sin(da2 / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in meters
};

/**
 * Calculate score for a single amenity type based on proximity and density
 */
export const calculateAmenityScore = (amenities, userLat, userLng) => {
    if (!amenities || amenities.length === 0) {
        return {
            score: 0,
            closestDistance: null,
            count: 0,
            averageDistance: null,
            within500m: 0,
        };
    }

    const distances = amenities.map((amenity) => {
        const lat = amenity.geometry.location.lat();
        const lng = amenity.geometry.location.lng();
        return calculateDistance(userLat, userLng, lat, lng);
    });

    const closestDistance = Math.min(...distances);
    const averageDistance =
        distances.reduce((sum, d) => sum + d, 0) / distances.length;
    const within500m = distances.filter((d) => d <= 500).length;

    // This makes scores drop much faster as distance increases
    const distanceScore = Math.max(0, 100 * Math.exp(-closestDistance / 200));

    // Using square root to heavily penalize sparse areas
    const densityBonus = Math.min(30, Math.sqrt(within500m) * 8);

    const totalScore = Math.min(130, distanceScore + densityBonus);

    return {
        score: Math.round(totalScore * 10) / 10, // Round to 1 decimal
        closestDistance: Math.round(closestDistance),
        count: amenities.length,
        averageDistance: Math.round(averageDistance),
        within500m,
    };
};

/**
 * Calculate overall address score based on all selected amenity types
 */
export const calculateAddressScore = (amenitiesResults, userLat, userLng) => {
    const scores = {};
    let totalScore = 0;
    let maxPossibleScore = 0;

    Object.entries(amenitiesResults).forEach(([type, amenities]) => {
        const amenityScore = calculateAmenityScore(amenities, userLat, userLng);
        scores[type] = amenityScore;
        totalScore += amenityScore.score;
        maxPossibleScore += 130; 
    });

    // Normalize to 0-100 scale based on 130 max per amenity
    let normalizedScore =
        maxPossibleScore > 0 ? (totalScore / maxPossibleScore) * 100 : 0;

    const grade = getLetterGrade(normalizedScore);

    return {
        overallScore: Math.round(normalizedScore * 10) / 10,
        grade,
        breakdown: scores,
        totalSelectedAmenities: Object.keys(amenitiesResults).length,
    };
};

/**
 * Convert numeric score to letter grade
 */
export const getLetterGrade = (score) => {
    if (score >= 90) return "A+";
    if (score >= 85) return "A";
    if (score >= 80) return "A-";
    if (score >= 75) return "B+";
    if (score >= 70) return "B";
    if (score >= 65) return "B-";
    if (score >= 60) return "C+";
    if (score >= 55) return "C";
    if (score >= 50) return "C-";
    if (score >= 45) return "D+";
    if (score >= 40) return "D";
    return "F";
};

/**
 * Get color for score display
 */
export const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    if (score >= 40) return "text-orange-600";
    return "text-red-600";
};

export const getScoreBorder = (score) => {
    if (score >= 80) return "border-green-600";
    if (score >= 60) return "border-yellow-600";
    if (score >= 40) return "border-orange-600";
    return "border-red-600";
};