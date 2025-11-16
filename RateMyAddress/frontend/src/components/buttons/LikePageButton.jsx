import { useNavigate } from "react-router-dom";

/**
 * LikePageButton is a simple button component that navigates
 * the user to the "/likes" page when clicked.
 * 
 * It visually includes a heart icon and the label "Likes".
 * 
 * Usage:
 * - Clicking the button triggers navigation via react-router's useNavigate hook.
 */
const LikePageButton = () => {
  // Initialize navigate function from react-router for programmatic navigation
  const navigate = useNavigate();

  return (
    <button
      // On click, navigate to the "/likes" route (adjust path as needed)
      onClick={() => navigate("/likes")}
      // Styling: pink background, white text, rounded corners, shadow, hover effect
      className="flex items-center px-3 py-2 bg-pink-400 text-white rounded-md shadow hover:bg-pink-500 transition-colors duration-200 cursor-pointer"
      aria-label="Go to Liked Page" // accessibility label for screen readers
    >
      {/* Heart icon SVG matching the like theme */}
      <svg
        className="w-5 h-5 mr-2 fill-current" // size and margin-right spacing
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        aria-hidden="true" // decorative image hidden from screen readers
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>

      {/* Button label text */}
      Likes
    </button>
  );
};

export default LikePageButton;