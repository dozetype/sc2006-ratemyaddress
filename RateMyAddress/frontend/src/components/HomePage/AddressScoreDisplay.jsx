import React from "react";
import { getScoreColor, getScoreBorder } from "../../utils/scoring_helper";

const AddressScoreDisplay = ({ scoreData }) => {
    if (!scoreData) return null;

    const { overallScore, grade, breakdown, totalSelectedAmenities } = scoreData;

    return (
        <div className={`bg-white rounded-lg shadow-lg p-6 max-w-md w-full mt-4 border-2 ${getScoreBorder(overallScore)}`}>
            {/* Overall Score */}
            <div className="text-center mb-6">
                <h2 className="text-gray-600 text-sm uppercase tracking-wide mb-2">
                    Address Suitability Score
                </h2>
                <div className="flex items-center justify-center gap-4">
                    <div className={`text-6xl font-bold ${getScoreColor(overallScore)}`}>
                        {overallScore}
                    </div>
                    <div className={`text-4xl font-bold ${getScoreColor(overallScore)}`}>
                        {grade}
                    </div>
                </div>
                <p className="text-gray-500 text-xs mt-2">
                    Based on {totalSelectedAmenities} selected amenity type(s)
                </p>
            </div>

            {/* Breakdown by Amenity Type */}
            <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                    Breakdown by Amenity
                </h3>
                <div className="space-y-3">
                    {Object.entries(breakdown).map(([type, data]) => (
                        <div key={type} className="bg-gray-50 rounded p-3">
                            <div className="flex justify-between items-center mb-2">
                                <span className="capitalize font-medium text-gray-800">
                                    {type}
                                </span>
                                <span className={`font-bold ${getScoreColor(data.score)}`}>
                                    {data.score}/130
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                                <div>
                                    <span className="font-medium">Closest:</span>{" "}
                                    {data.closestDistance}m
                                </div>
                                <div>
                                    <span className="font-medium">Count:</span>{" "}
                                    {data.count}
                                </div>
                                <div>
                                    <span className="font-medium">Avg Distance:</span>{" "}
                                    {data.averageDistance}m
                                </div>
                                <div>
                                    <span className="font-medium">Within 500m:</span>{" "}
                                    {data.within500m}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Score Explanation */}
            <div className="mt-4 p-3 bg-blue-50 rounded text-xs text-gray-700">
                <p className="font-medium mb-1">How scoring works:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                    <li>Distance: Closer amenities score higher (max 100 pts)</li>
                    <li>Density: Multiple nearby options add bonus points (max 30 pts)</li>
                    <li>Overall score normalized to 0-100 scale</li>
                </ul>
            </div>
        </div>
    );
};

export default AddressScoreDisplay;