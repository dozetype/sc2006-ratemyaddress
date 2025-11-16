import { useState, useRef, useCallback, useEffect } from "react";
import {
    extractPlaceData,
    hardcodedSearch as hardcodedSearchHelper,
    onMapLoad as onMapLoadHelper,
} from "../../utils/map_helper";
import { calculateAddressScore } from "../../utils/scoring_helper";
import { amenityTypes } from "../../utils/amenities_helper";
import ListPriceHistory from "./ListPriceHistory";
import ListWeather from "./ListWeather";
import AddressScoreDisplay from "./AddressScoreDisplay";
import LikeButton from "../buttons/LikeButton";
import AmenityMarkersList from "./AmenityMarkersList";

import {
    GoogleMap,
    Marker,
    useLoadScript,
    StandaloneSearchBox,
} from "@react-google-maps/api";

const containerStyle = {
    width: "100%",
    height: "500px",
    border: "3px solid #D8C0A6",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
};

const centerDefault = {
    lat: 1.3521, // Singapore default
    lng: 103.8198,
};

const libraries = ["places"];

const MyGoogleMap = ({
    selectedTypes,
    onChange,
    clearSearch,
    likedAddress,
    apiKey,
    disabled,
}) => {
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: apiKey,
        libraries,
    });

    const [userQuery, setUserQuery] = useState("");
    const [selectedStreetName, setSelectedStreetName] = useState("");
    const [selectedBlockNumber, setSelectedBlockNumber] = useState("");
    const [latitude, setLatitude] = useState();
    const [longitude, setLongitude] = useState();
    const [scoreData, setScoreData] = useState(null);
    const [searchFinished, setSearchFinished] = useState(false);
    const [mapReady, setMapReady] = useState(false);
    const [amenityMarkers, setAmenityMarkers] = useState([]);
    const [markerPosition, setMarkerPosition] = useState(centerDefault);
    const [selectedMarkerId, setSelectedMarkerId] = useState(null);
    
    const searchBoxRef = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef([]);
    
    // Define centerDefault before using it (if it's not already defined)
    // const centerDefault = { lat: 1.3521, lng: 103.8198 }; // Example Singapore coordinates
    
    const clearAllData = useCallback(() => {
        setUserQuery("");
        setSelectedStreetName("");
        setSelectedBlockNumber("");
        setLatitude(undefined);  // Use undefined instead of empty call
        setLongitude(undefined); // Use undefined instead of empty call
        setScoreData(null);
        setSearchFinished(false);
        setAmenityMarkers([]);
        markersRef.current.forEach((marker) => marker.setMap(null));
        markersRef.current = [];
        setMarkerPosition(centerDefault);
        setSelectedMarkerId(null);
    }, []); // Remove centerDefault from dependencies since it's a constant
    
    // Run on mount (page refresh)
    useEffect(() => {
        clearAllData();
    }, [clearAllData]); // Include clearAllData in dependencies
    
    // Run when clearSearch changes
    useEffect(() => {
        if (clearSearch && searchBoxRef.current) {
            clearAllData();
        }
    }, [clearSearch, clearAllData]);


    const onMapLoad = useCallback((map) => {
        onMapLoadHelper(map);
        mapRef.current = map;
        setMapReady(true);
    }, []);

    const onPlacesChanged = () => {
        const places = searchBoxRef.current.getPlaces();
        if (!places || places.length === 0) return;
        const place = places[0];
        handlePlaceSelection(place);
    };

    // ✅ ADD: Handlers
    const handleMarkerClick = useCallback((marker) => {
        setSelectedMarkerId(marker.place.place_id);
    }, []);

    const handleInfoWindowClose = useCallback(() => {
        setSelectedMarkerId(null);
    }, []);

    const handlePlaceSelection = useCallback(
        (place) => {
            onChange && onChange(true);
            const location = place.geometry.location;
            const position = { lat: location.lat(), lng: location.lng() };

            setUserQuery(place.formatted_address);
            setMarkerPosition(position);
            mapRef.current.panTo(position);
            mapRef.current.setZoom(15);

            // ✅ Clear previous amenity markers
            setAmenityMarkers([]);

            if (!selectedTypes || selectedTypes.length === 0) {
                setScoreData(null);
                setSearchFinished(false);
                return;
            }

            const service = new window.google.maps.places.PlacesService(
                mapRef.current,
            );
            let amenitiesRes = {};
            let searchesCompleted = 0;
            const totalSearches = selectedTypes.reduce(
                (sum, type) => sum + amenityTypes[type].length,
                0,
            );

            // ✅ Collect all amenity markers with their details
            const allAmenityMarkers = [];

            selectedTypes.forEach((types) => {
                amenityTypes[types].forEach((type) => {
                    const request = { location, radius: 500, type };
                    service.nearbySearch(request, (results, status) => {
                        searchesCompleted++;

                        if (
                            status ===
                            window.google.maps.places.PlacesServiceStatus.OK
                        ) {
                            results.forEach((p) => {
                                // ✅ Store marker data instead of creating native markers
                                allAmenityMarkers.push({
                                    position: {
                                        lat: p.geometry.location.lat(),
                                        lng: p.geometry.location.lng(),
                                    },
                                    title: p.name,
                                    place: p,
                                    category: types,
                                    type: type,
                                });
                            });

                            if (!amenitiesRes[types]) amenitiesRes[types] = [];
                            amenitiesRes[types].push(...results);
                        }

                        if (searchesCompleted === totalSearches) {
                            // ✅ Update state with all markers
                            setAmenityMarkers(allAmenityMarkers);

                            const score = calculateAddressScore(
                                amenitiesRes,
                                position.lat,
                                position.lng,
                            );
                            setScoreData(score);
                            setSearchFinished(true);

                            const { streetName, blockNumber, placeJSON } =
                                extractPlaceData(place, amenitiesRes);
                            setSelectedStreetName(streetName ?? "");
                            setSelectedBlockNumber(blockNumber ?? "");
                            setLatitude(position.lat);
                            setLongitude(position.lng);

                            console.log(
                                "Selected Place with nearby Amenities JSON:",
                                placeJSON,
                            );
                        }
                    });
                });
            });
        },
        [onChange, selectedTypes],
    );

    useEffect(() => {
        if (likedAddress && mapReady) {
            hardcodedSearchHelper(likedAddress, mapRef, handlePlaceSelection);
        }
    }, [likedAddress, mapReady, handlePlaceSelection]);

    if (loadError) return <div>Error loading maps</div>;
    if (!isLoaded) return <div>Loading Maps...</div>;

    const searchDisabled =
        !selectedTypes || selectedTypes.length === 0 || disabled;

    return (
        <div className="flex flex-col items-center gap-y-4 w-full">
            <StandaloneSearchBox
                onLoad={(ref) => (searchBoxRef.current = ref)}
                onPlacesChanged={onPlacesChanged}
            >
                <input
                    disabled={searchDisabled}
                    type="text"
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    placeholder={
                        searchDisabled
                            ? "Select amenities first..."
                            : "Search for a place"
                    }
                    className={`w-100 h-10 px-3 rounded-lg shadow-md border text-base focus:outline-none ${
                        searchDisabled
                            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                            : "bg-white focus:ring-2 focus:ring-blue-300"
                    }`}
                />
            </StandaloneSearchBox>

            <GoogleMap
                mapContainerStyle={containerStyle}
                center={markerPosition}
                zoom={11}
                onLoad={onMapLoad}
            >
                {userQuery && <Marker position={markerPosition} />}
                <AmenityMarkersList
                    markers={amenityMarkers}
                    selectedMarker={selectedMarkerId}
                    onMarkerClick={handleMarkerClick}
                    onClose={handleInfoWindowClose}
                    startPoint={markerPosition}
                />
            </GoogleMap>

            {searchFinished && (
                <LikeButton address={userQuery} amenities={selectedTypes} score={scoreData.overallScore} />
            )}

            {scoreData && <AddressScoreDisplay scoreData={scoreData} />}

            {selectedStreetName && selectedBlockNumber && (
                <ListPriceHistory
                    streetName={selectedStreetName}
                    block={selectedBlockNumber}
                />
            )}

            {latitude && longitude && (
                <ListWeather lat={latitude} lng={longitude} />
            )}
        </div>
    );
};

export default MyGoogleMap;
