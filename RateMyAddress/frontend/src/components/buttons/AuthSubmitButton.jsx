/**
 * AuthSubmitButton component renders a submit button for authentication forms.
 *
 * Props:
 *  - isLogin: boolean indicating if the form is in login mode or register mode.
 *
 * The button text and styling reflect the current mode (login or register).
 * It uses consistent emerald green colors for background and hover/focus states.
 */
const AuthSubmitButton = ({ isLogin }) => {
  return (
    <button
      type="submit" // Form submission button
      className={`w-full rounded-md py-2 text-white transition-colors cursor-pointer ${
        // Both login and register share the same styling here, 
        // but conditional logic allows easy customization if needed later
        isLogin
          ? "bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500/40"
          : "bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500/40"
      }`}
    >
      {/* Button label switches based on mode */}
      {isLogin ? "Login" : "Register"}
    </button>
  );
};

export default AuthSubmitButton;