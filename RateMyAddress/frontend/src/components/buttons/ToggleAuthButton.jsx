/**
 * ToggleAuthButton component allows toggling between login and registration views.
 * 
 * Props:
 *  - isLogin: boolean indicating if currently in login mode
 *  - setIsLogin: function to update the isLogin state (toggle between true/false)
 * 
 * This renders a text button that prompts the user to switch between login and register views.
 */
const ToggleAuthButton = ({ isLogin, setIsLogin }) => {
  return (
    <div className="mt-4 text-center">
      <button
        // On click, toggle the isLogin state by flipping its boolean value
        onClick={() => setIsLogin(!isLogin)}
        // Styling: pointer cursor, smaller text, teal color with underline on hover
        className="cursor-pointer text-sm text-teal-700 hover:underline"
      >
        {/* Button text changes based on current mode */}
        {isLogin
          ? "Don't have an account? Register here."
          : "Already have an account? Login here."}
      </button>
    </div>
  );
};

export default ToggleAuthButton;