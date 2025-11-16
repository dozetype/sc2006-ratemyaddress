import { useNavigate } from "react-router-dom";

/**
 * HomeButton component renders a styled button that navigates the user to the homepage ("/").
 * 
 * Features:
 * - Uses the "Roboto" font family for text styling.
 * - Applies amber text color that changes on hover and active states with smooth transitions.
 * - Includes keyboard accessibility with visible focus ring styles.
 * - Provides an accessible aria-label for screen readers.
 */
const HomeButton = () => {
    // Initialize react-router's navigation function for programmatic route changes
    const navigate = useNavigate();

    return (
        <button
            // On click, navigate to the home route "/"
            onClick={() => navigate("/")}
            // Inline font-family style applied
            style={{ fontFamily: "'Roboto', sans-serif" }}
            aria-label="Go to homepage" // Accessibility label describing button purpose
            // Tailwind CSS classes for colors, font, transitions, cursor, and focus styles
            className="
                text-amber-700
                hover:text-rose-600
                active:text-rose-700
                font-semibold text-2xl
                transition duration-300 ease-in-out cursor-pointer
                focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2
            "
        >
            RateMyAddress
        </button>
    );
};

export default HomeButton;