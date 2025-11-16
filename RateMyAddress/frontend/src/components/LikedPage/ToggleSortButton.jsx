import { useState } from "react";

/**
 * ToggleSortButton Component
 * 
 * A button component that toggles between two sorting modes: by date (default) and by score.
 * Displays the current sorting mode and notifies parent component when toggled.
 * 
 * Props:
 * @param {Function} onToggle - Callback function invoked when sort mode changes, receives boolean indicating if sorted by score
 */
const ToggleSortButton = ({ onToggle }) => {
    // State to track current sort mode: false = sorted by date, true = sorted by score
    const [sortedByScore, setSortedByScore] = useState(false);

    /**
     * Toggles the sort mode between date and score
     * Updates local state and notifies parent component via onToggle callback
     */
    const toggleSort = () => {
        // Calculate the new sort state (opposite of current)
        const newSortedByScore = !sortedByScore;
        
        // Update local state with new sort mode
        setSortedByScore(newSortedByScore);
        
        // Notify parent component if callback is provided
        if (onToggle) {
            onToggle(newSortedByScore);
        }
    };

    return (
        <button
            onClick={toggleSort}
            className="
                flex items-center gap-1
                px-3 py-2
                bg-white border border-stone-300
                rounded-full
                text-sm font-semibold
                shadow-sm
                hover:bg-amber-100 hover:text-amber-900
                transition-colors duration-150
                focus:outline-none focus:ring-1 focus:ring-amber-400
                select-none
                cursor-pointer
            "
            title="Toggle sort by descending score"
            aria-label="Toggle sort by descending score"
        >
            {/* Static label text */}
            <span className="text-s">Sorted By</span>
            
            {/* Dynamic text showing current sort mode */}
            <span className="text-amber-900 text-s">
                {sortedByScore ? "Score" : "Date"}
            </span>
        </button>
    );
};

export default ToggleSortButton;