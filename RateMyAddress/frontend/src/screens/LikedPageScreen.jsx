import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LikedQueryList from "../components/LikedPage/LikedQueryList";
import ToggleSortButton from "../components/LikedPage/ToggleSortButton";
import userService from "../services/userService";
import queryService from "../services/queryService";

/**
 * LikedPageScreen component:
 * Displays a list of user's liked queries (saved properties) with options to sort by score,
 * remove from liked list, and inspect details by navigating back to the home page.
 */
const LikedPageScreen = () => {
    const navigate = useNavigate();

    // State for storing liked queries fetched from the backend
    const [likedQueries, setLikedQueries] = useState([]);

    // Loading indicator while fetching data
    const [loading, setLoading] = useState(false);

    // Error message if fetching fails
    const [error, setError] = useState("");

    // Get logged-in user's ID from localStorage (assumes user is logged in)
    const userID = JSON.parse(localStorage.getItem("loggedUser")).id;

    // Tracks whether the list is currently sorted by score descending
    const [sortedByScore, setSortedByScore] = useState(false);

    /**
     * Fetch liked queries list for the user.
     * Loads user's query IDs, fetches each query's full data asynchronously,
     * sets likedQueries state with fetched data.
     * Handles loading and error states.
     */
    const fetchUserQueries = async () => {
        setLoading(true);
        setError("");
        try {
            // Get user info including liked queries (as IDs)
            const data = await userService.get(userID);

            // Fetch full query data for each liked query ID in parallel
            const queryPromises = data.queries.map((queryID) =>
                queryService.get(queryID),
            );
            const queriesData = await Promise.all(queryPromises);

            // Update state with fetched query details or empty array fallback
            setLikedQueries(queriesData || []);
        } catch (error) {
            setError("Failed to load liked properties. Please try again.");
            console.error("Failed to fetch user data:", error);
        }
        setLoading(false);
    };

    /**
     * Remove a liked query from the list by its ID.
     * Updates the likedQueries state to exclude the removed query.
     */
    const removeLikedQuery = (id) => {
        setLikedQueries((prev) => prev.filter((q) => q.id !== id));
    };

    /**
     * Handler to navigate back to home page with address and amenities in state,
     * allowing inspection of the selected query's details.
     */
    const handleInspect = (address, amenities) => {
        navigate("/", { state: { address, amenities } });
    };

    /**
     * Handler for toggling sorting mode from child ToggleSortButton.
     * Updates sortedByScore state.
     */
    const handleToggleSort = (isSortedByScore) => {
        setSortedByScore(isSortedByScore);
    };

    // Fetch liked queries when component mounts or userID changes
    useEffect(() => {
        fetchUserQueries();
    }, [userID]);

    // Conditionally sort queries by descending score if sorting by score enabled
    const displayedQueries = sortedByScore
        ? [...likedQueries].sort((a, b) => b.score - a.score)
        : likedQueries;

    return (
        <div className="flex justify-center items-start h-screen pt-16 px-4 bg-amber-50 text-stone-900">
            <div className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-sm border border-stone-200">
                {/* Header with title and sorting toggle */}
                <div className="flex justify-center mb-4">
                    <div className="grid grid-cols-3 items-center w-full max-w-3xl">
                        <div></div> {/* Empty cell on the left for grid alignment */}
                        <h2 className="text-xl font-semibold text-stone-700 text-center col-span-1">
                            Liked Queries
                        </h2>
                        <div className="flex justify-end">
                            <ToggleSortButton onToggle={handleToggleSort} />
                        </div>
                    </div>
                </div>

                {/* Loading state */}
                {loading && (
                    <p className="mb-4 text-center text-emerald-600">
                        Loading liked queries...
                    </p>
                )}

                {/* Error message */}
                {error && (
                    <p className="mb-4 text-center text-red-600">{error}</p>
                )}

                {/* No liked queries message */}
                {!loading && likedQueries.length === 0 && !error && (
                    <p className="mb-4 text-center text-stone-400">
                        No liked properties found
                    </p>
                )}

                {/* Render LikedQueryList with data and handlers */}
                {!loading && likedQueries.length > 0 && (
                    <LikedQueryList
                        likedQueries={displayedQueries}
                        onUnlike={removeLikedQuery}
                        onInspect={handleInspect}
                    />
                )}
            </div>
        </div>
    );
};

export default LikedPageScreen;