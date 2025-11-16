import AmenityMarker from "./AmenityMarker";

const AmenityMarkersList = ({ markers, selectedMarker, onMarkerClick, onClose, startPoint }) => {
    return (
        <>
            {markers.map((marker, index) => (
                <AmenityMarker
                    key={`${marker.place.place_id}-${index}`} // Combine to ensure unique key even if duplicates exist
                    // key={marker.place.place_id || `amenity-${index}`} 
                    marker={marker}
                    index={index}
                    isSelected={selectedMarker === marker.place.place_id} // Compare place_id
                    onMarkerClick={onMarkerClick}
                    onClose={onClose}
                    startPoint={startPoint}
                />
            ))}
        </>
    );
};


export default AmenityMarkersList;
