// Import the Mongoose library for MongoDB object modeling
const mongoose = require("mongoose");

// Define the schema for a query (saved search/evaluation of a location)
const querySchema = new mongoose.Schema({
    // The address or location being queried
    address: { 
        type: String, 
        required: true 
    },
    
    // Array of amenity types the user is interested in for this location
    amenities: [
        {
            type: String,
            // Restrict to predefined amenity categories only
            enum: ["transport", "food", "sports", "shopping", "healthcare", "education", "nature"],
            required: true,
        },
    ],
    
    // Overall score calculated for this location based on selected amenities
    score: { 
        type: Number, 
        required: true 
    },
    
    // Reference to the User who created this query (for saved searches)
    user: {
        type: mongoose.Schema.Types.ObjectId, // MongoDB ObjectId reference
        ref: "User", // References the User model/collection
    },
});

// Configure JSON transformation for cleaner API responses
querySchema.set("toJSON", {
    // Transform function that modifies the document when converted to JSON
    transform: (document, returnedObj) => {
        returnedObj.id = returnedObj._id.toString(); // Convert MongoDB _id to string and expose as 'id'
        delete returnedObj._id; // Remove the original _id field
        delete returnedObj.__v; // Remove Mongoose's version key (__v)
    },
});

// Export the Mongoose model for use in other parts of the application
// Collection name in MongoDB will be "queries" (lowercase, pluralized)
module.exports = mongoose.model("Query", querySchema);