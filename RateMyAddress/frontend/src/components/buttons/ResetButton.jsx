/**
 * ResetButton component renders a button that triggers a clear or reset action.
 * 
 * Props:
 *  - handleClear: a callback function to be called when the button is clicked.
 * 
 * The button is styled with a red background and white text, 
 * and changes shade slightly on hover for visual feedback.
 */
const ResetButton = ({ handleClear }) => {
    return (
        <button
            // When clicked, invoke the handleClear callback to clear the search or form.
            onClick={handleClear}
            // Styling: margin top, padding, red background, white text,
            // rounded corners, hover effect, and cursor change
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition cursor-pointer"
        >
            Clear Search
        </button>
    );
};

export default ResetButton;
