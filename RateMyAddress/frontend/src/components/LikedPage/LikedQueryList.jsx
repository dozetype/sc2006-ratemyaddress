// Import the LikeButton and InspectButton components used for user interactions.
import LikeButton from "../buttons/LikeButton";
import InspectButton from "../buttons/InspectButton";

/**
 * Returns a CSS class string based on the score value.
 * - Green for scores >= 80
 * - Yellow for scores >= 50 and < 80
 * - Red for scores < 50
 * Score is expected between 0 and 100.
 * @param {number|null|undefined} score - The score value (0-100), can be null/undefined.
 * @returns {string|undefined} - A CSS classes string for styling the score badge.
 */
const getScoreColor = (score) => {
    if (score === null || score === undefined) return;

    let css =
        "inline-block min-w-[40px] text-center px-3 py-1 rounded-full border font-semibold transition ";
    if (score >= 80)
        return css + "bg-green-100 text-green-800 border-green-300";
    if (score >= 50)
        return css + "bg-yellow-100 text-yellow-800 border-yellow-300";
    return css + "bg-red-100 text-red-800 border-red-300";
};

/**
 * Renders a list of user-liked queries, showing details and options for each:
 * - Address and amenities, truncated if needed.
 * - Score badge color-coded.
 * - Buttons for inspecting and unliking items.
 *
 * Props:
 * @param {Array} likedQueries - List of liked query objects {id, address, amenities, score}
 * @param {Function} onUnlike - Handler to remove a liked item (receives id)
 * @param {Function} onInspect - Handler to inspect a query (receives address and amenities)
 */
const LikedQueryList = ({ likedQueries, onUnlike, onInspect }) => {
    return (
        <ul>
            {likedQueries.map((query) => (
                // Each liked query is displayed as a list item.
                <li
                    key={query.id}
                    className="flex items-center justify-between gap-3 border-b border-stone-300 py-3 rounded transition hover:bg-amber-100/60"
                >
                    {/* Main content area: address and amenities (truncated for long text) */}
                    <div className="max-w-[70%] overflow-hidden">
                        <p className="truncate">
                            <strong className="font-medium text-stone-800">
                                Address:
                            </strong>{" "}
                            {query.address}
                        </p>
                        <p className="truncate text-sm text-stone-600">
                            <strong className="font-medium text-stone-700">
                                Amenities:
                            </strong>{" "}
                            {/* Format amenity names as capitalized labels separated by "|" */}
                            {query.amenities
                                .map(
                                    (type) =>
                                        type.charAt(0).toUpperCase() +
                                        type.slice(1).toLowerCase(),
                                )
                                .join(" | ")}
                        </p>
                    </div>

                    {/* Actions area: score badge, inspect and unlike buttons */}
                    <div className="flex items-center gap-2">
                        <span
                            className={getScoreColor(query.score)}
                            title={`Score: ${query.score} / 100`}
                        >
                            {query.score}
                        </span>
                        <InspectButton
                            onClick={() =>
                                onInspect(query.address, query.amenities)
                            }
                        />
                        {/* LikeButton is rendered in 'liked' state; clicking calls onUnlike */}
                        <LikeButton
                            likedState={true}
                            existingID={query.id}
                            onUnlike={() => onUnlike(query.id)}
                        />
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default LikedQueryList;