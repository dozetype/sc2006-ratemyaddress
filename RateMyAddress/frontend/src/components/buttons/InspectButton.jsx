/**
 * InspectButton component renders a circular button with an inspection/search icon.
 * 
 * Props:
 *  - onClick: a callback function triggered when the button is clicked.
 * 
 * The button is styled with blue tones, a border, shadow, and a scaling effect on hover.
 * The SVG icon represents a magnifying glass, symbolizing inspection or search.
 */
const InspectButton = ({ onClick }) => {
    return (
        <button
            // Attach the onClick handler passed as a prop
            onClick={onClick}
            // Styling: fixed size, circular shape, white background with blue border,
            // center aligned content, shadow, and a subtle scale on hover
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white border-2 border-blue-500 shadow hover:scale-105 transition cursor-pointer overflow-hidden"
            aria-label="Inspect" // Accessibility label for screen readers
            // Ensures a minimum clickable area regardless of content size
            style={{ minWidth: "2rem", minHeight: "2rem" }}
        >
            {/* Magnifying glass SVG icon */}
            <svg
                className="w-5 h-5 text-blue-600" // Icon size and color
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
            >
                {/* Circle forms the magnifying glass lens */}
                <circle cx="11" cy="11" r="7" />
                {/* Line forms the handle */}
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
        </button>
    );
};

export default InspectButton;
