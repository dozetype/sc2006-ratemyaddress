import { Marker, InfoWindow } from "@react-google-maps/api";
import { AMENITY_TYPE_COLORS } from "../../utils/amenities_helper";

/**
 * AmenityMarker component:
 * Renders a Google Maps Marker with a custom colored icon based on the amenity category.
 * When selected, displays an InfoWindow with detailed info about the amenity.
 *
 * Props:
 * @param {Object} marker - Object containing data about the amenity (position, title, category, type, place details)
 * @param {number} index - The index of this marker in the list (not used directly here, but can be useful for keys or ordering)
 * @param {boolean} isSelected - Whether this marker is currently selected (to toggle InfoWindow)
 * @param {function} onMarkerClick - Callback when the marker is clicked (passes marker object)
 * @param {function} onClose - Callback to close the InfoWindow
 */
const AmenityMarker = ({
    marker,
    index,
    isSelected,
    onMarkerClick,
    onClose,
}) => {
    return (
        <>
            {/* Marker with custom SVG path icon color-coded by amenity category */}
            <Marker
                position={marker.position}
                title={marker.title}
                icon={{
                    path: 
                      // SVG path defining a custom marker icon shape
                      "M 0,0 C -2,-20 -10,-22 -10,-30 A 10,10 0 1,1 10,-30 C 10,-22 2,-20 0,0 z M -2,-30 a 2,2 0 1,1 4,0 2,2 0 1,1 -4,0",
                    fillColor:
                        AMENITY_TYPE_COLORS[marker.category] || "#FF0000", // fallback red color
                    fillOpacity: 1,
                    strokeColor: "#000",
                    strokeWeight: 1,
                    scale: 0.8, // size of the marker
                }}
                onClick={() => onMarkerClick(marker)} // Notify parent on click
            />

            {/* Conditionally render InfoWindow with detailed info when selected */}
            {isSelected && (
                <InfoWindow position={marker.position} onCloseClick={onClose}>
                    <div style={{ maxWidth: "250px" }}>
                        {/* Title */}
                        <h3
                            style={{
                                fontWeight: "bold",
                                marginBottom: "8px",
                                fontSize: "16px",
                            }}
                        >
                            {marker.title}
                        </h3>

                        {/* Category and Type */}
                        <p style={{ fontSize: "13px", marginBottom: "4px" }}>
                            <strong>Category:</strong> {marker.category}
                        </p>
                        <p style={{ fontSize: "13px", marginBottom: "4px" }}>
                            <strong>Type:</strong> {marker.type}
                        </p>

                        {/* Address if available */}
                        {marker.place.vicinity && (
                            <p
                                style={{
                                    fontSize: "13px",
                                    marginBottom: "4px",
                                }}
                            >
                                <strong>Address:</strong> {marker.place.vicinity}
                            </p>
                        )}

                        {/* Rating and number of reviews if available */}
                        {marker.place.rating && (
                            <p
                                style={{
                                    fontSize: "13px",
                                    marginBottom: "4px",
                                }}
                            >
                                <strong>Rating:</strong> {marker.place.rating} ⭐
                                {marker.place.user_ratings_total && (
                                    <span
                                        style={{
                                            color: "#666",
                                            fontSize: "12px",
                                        }}
                                    >
                                        {" "}
                                        ({marker.place.user_ratings_total} reviews)
                                    </span>
                                )}
                            </p>
                        )}

                        {/* Opening hours current status */}
                        {marker.place.opening_hours && (
                            <p
                                style={{
                                    fontSize: "13px",
                                    marginBottom: "4px",
                                }}
                            >
                                <strong>Open now:</strong>{" "}
                                {marker.place.opening_hours.open_now ? (
                                    <span style={{ color: "green" }}>Yes ✅</span>
                                ) : (
                                    <span style={{ color: "red" }}>No ❌</span>
                                )}
                            </p>
                        )}
                    </div>
                </InfoWindow>
            )}
        </>
    );
};

export default AmenityMarker;