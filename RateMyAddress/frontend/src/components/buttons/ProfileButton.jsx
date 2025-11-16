import React from "react";
import { useNavigate } from "react-router-dom";

/**
 * ProfileButton component renders a round button with a user avatar icon.
 * When clicked, it navigates the user to the "/profile" page.
 *
 * This button serves as an accessible, visually distinct link to the buyer's profile page.
 */
const ProfileButton = () => {
    // Initialize navigation function from react-router for programmatic route change
    const navigate = useNavigate();

    return (
        <button
            // On click, navigate to the "/profile" route
            onClick={() => navigate("/profile")}
            // Styling: fixed size, circular shape, white background with blue border,
            // center-aligned icon, shadow, and subtle scale on hover
            className="w-10 h-10 rounded-full bg-white border-2 border-blue-400 flex items-center justify-center shadow hover:scale-105 transition cursor-pointer"
            aria-label="Go to Buyer Profile" // accessibility label for screen readers
        >
            {/* Avatar icon represented as SVG: circle for head and path for shoulders */}
            <svg
                className="w-6 h-6 text-blue-400" // icon size and color styling
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
            >
                <circle cx="12" cy="8" r="4" /> {/* head */}
                <path d="M4 20c0-4 8-4 8-4s8 0 8 4" /> {/* shoulders */}
            </svg>
        </button>
    );
};

export default ProfileButton;