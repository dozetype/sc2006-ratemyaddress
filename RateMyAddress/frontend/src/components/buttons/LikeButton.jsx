import { useState } from "react";
import queryService from "../../services/queryService";

/**
 * LikeButton component allows the user to like or unlike a location or amenity.
 * It handles both UI state and backend persistence via queryService.
 *
 * Props:
 *  - address: address string of the liked query
 *  - amenities: list of amenities related to the query
 *  - score: calculated score or rating for this query
 *  - likedState: initial liked status (true/false)
 *  - existingID: ID of an existing liked query in the database (if already saved)
 *  - onUnlike: optional callback triggered when an item is unliked
 */
const LikeButton = ({
    address,
    amenities,
    score,
    likedState,
    existingID,
    onUnlike,
}) => {
    // Track liked state locally; default to false if not provided
    const [liked, setLiked] = useState(likedState || false);

    // Store the backend query ID if it exists (used for deleting later)
    const [queryID, setQueryID] = useState(existingID || "");

    // Retrieve the logged-in user's ID from localStorage
    const userID = JSON.parse(localStorage.getItem("loggedUser")).id;

    /**
     * Handles when the user clicks the like button.
     * - If currently unliked, create a new entry in the backend.
     * - If already liked, remove the existing entry.
     * The UI updates optimistically but also reverts if an error occurs.
     */
    const handleClick = async () => {
        try {
            if (!liked) {
                // User likes the item; create new query on server
                const savedQuery = await queryService.create(
                    address,
                    amenities,
                    score,
                    userID,
                );
                // Store new query ID to enable deletion later
                setQueryID(savedQuery.id);
            } else {
                // User unlikes the item; remove from server
                await queryService.remove(queryID);
            }

            // Toggle liked state in UI
            setLiked((prev) => !prev);

            // Notify parent (e.g., to update a liked list) when unliking
            if (onUnlike) onUnlike();
        } catch (error) {
            // Revert UI state if an error occurs during network request
            setLiked((prev) => !prev);
            console.error("Error saving like:", error);
        }
    };

    return (
        <button
            onClick={handleClick}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white border-2 border-pink-400 shadow hover:scale-105 transition cursor-pointer overflow-hidden"
            aria-label={liked ? "Unlike" : "Like"}
            style={{ minWidth: "2rem", minHeight: "2rem" }}
        >
            {liked ? (
                // Filled heart icon when liked
                <svg
                    className="w-5 h-5 text-pink-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            ) : (
                // Hollow heart icon when unliked
                <svg
                    className="w-5 h-5 text-pink-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            )}
        </button>
    );
};

export default LikeButton;