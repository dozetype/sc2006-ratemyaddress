import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import MyGoogleMap from "../components/HomePage/MyGoogleMap";
import SelectAmenities from "../components/HomePage/SelectAmenities";
import ResetButton from "../components/buttons/ResetButton";

/**
 * HomePageScreen component:
 * Displays an amenities selector and a Google Map, managing user selections and search states.
 *
 * State variables:
 * - selectedAmenityTypes: array of selected amenity types
 * - searchSuccess: boolean indicating if a successful search was performed
 * - clearSearch: boolean flag to trigger clearing the search inputs
 * - likedAddress: address string if navigated from a liked query
 *
 * Effects:
 * - Resets all states on initial mount (page refresh).
 * - Resets clearSearch flag after it’s set to true.
 * - Handles incoming location state when navigated from LikedPage to restore selections.
 */
const HomePageScreen = () => {
    const location = useLocation();

    // Selected amenity types chosen by user
    const [selectedAmenityTypes, setSelectedAmenityTypes] = useState([]);

    // Tracks if search completed successfully to toggle UI states
    const [searchSuccess, setSearchSuccess] = useState(false);

    // Flag to indicate inputs should be cleared
    const [clearSearch, setClearSearch] = useState(false);

    // Holds a liked address passed from the LikedPage for map focus
    const [likedAddress, setLikedAddress] = useState("");

    // On component mount: reset all state to defaults (e.g. on page refresh)
    useEffect(() => {
        setSelectedAmenityTypes([]);
        setSearchSuccess(false);
        setClearSearch(false);
        setLikedAddress("");
    }, []);

    // Reset clearSearch flag right after it is triggered so inputs can react accordingly
    useEffect(() => {
        if (clearSearch) setClearSearch(false);
    }, [clearSearch]);

    // When navigated with location.state (from LikedPage), restore selections and liked address
    useEffect(() => {
        if (location.state) {
            const { address, amenities } = location.state;
            setSelectedAmenityTypes(amenities || []);
            setLikedAddress(address || "");
            setSearchSuccess(false);
            setClearSearch(false);

            // Clear the navigation state so it doesn't persist on back/refresh
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    // Handler to update searchSuccess state from child components (e.g. Map signals search completion)
    const handleSearchSuccessChange = (status) => {
        setSearchSuccess(status);
    };

    // Handler to clear selection and reset state when ResetButton is clicked
    const handleClear = () => {
        setSelectedAmenityTypes([]);
        setClearSearch(true);
        setSearchSuccess(false);
        setLikedAddress("");
    };

    return (
        <div className="flex flex-col items-center justify-start min-h-screen p-4 space-y-4">
            {/* Amenities selection component */}
            <SelectAmenities
                selectedAmenities={selectedAmenityTypes}
                onChange={setSelectedAmenityTypes}
                clearSearch={clearSearch}
                disabled={searchSuccess} // Disable changing amenities if search is successful
            />

            {/* Conditionally show ResetButton if a search was successful */}
            {searchSuccess && <ResetButton handleClear={handleClear} />}

            {/* Google Map is always visible below with passed props */}
            <div className="my-6 w-full max-w-6xl">
                <MyGoogleMap
                    selectedTypes={selectedAmenityTypes}
                    onChange={handleSearchSuccessChange}
                    clearSearch={clearSearch}
                    apiKey={import.meta.env.VITE_GOOGLE_APIKEY}
                    likedAddress={likedAddress}
                    disabled={searchSuccess} // Disable map interactions if search succeeded
                />
            </div>
        </div>
    );
};

export default HomePageScreen;