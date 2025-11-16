// Import the Mongoose library for MongoDB object modeling
const mongoose = require("mongoose");

// Define the schema for a flat (apartment) in the database
const flatSchema = new mongoose.Schema({
    // Month when the flat transaction occurred
    month: {
        type: Date, // Stored as a Date object (alternative: String for parsing flexibility)
        required: true,
    },
    // Town/district where the flat is located
    town: {
        type: String,
        required: true,
    },
    // Type of flat (e.g., "3 ROOM", "4 ROOM", "5 ROOM", "EXECUTIVE")
    flat_type: {
        type: String,
        required: true,
    },
    // Block number of the HDB building
    block: {
        type: String,
        required: true,
    },
    // Name of the street where the flat is located
    street_name: {
        type: String,
        required: true,
    },
    // Range of storeys/floors (e.g., "01 TO 03", "10 TO 12")
    storey_range: {
        type: String,
        required: true,
    },
    // Floor area in square meters
    floor_area_sqm: {
        type: Number,
        required: true,
    },
    // Model type of the flat 
    flat_model: {
        type: String,
        required: true,
    },
    // Year when the lease commenced
    lease_commence_date: {
        type: Number,
        required: true,
    },
    // Remaining lease duration (e.g., "61 years 04 months")
    remaining_lease: {
        type: String,
        required: true,
    },
    // Resale price of the flat in SGD
    resale_price: {
        type: Number,
        required: true,
    },
});

// Configure JSON transformation for cleaner API responses
flatSchema.set("toJSON", {
    // Transform function that modifies the document when converted to JSON
    transform: (document, returnedObj) => {
        returnedObj.id = returnedObj._id.toString(); // Convert MongoDB _id to string and expose as 'id'
        delete returnedObj._id; // Remove the original _id field
        delete returnedObj.__v; // Remove Mongoose's version key (__v)
    },
});

// Export the Mongoose model for use in other parts of the application
module.exports = mongoose.model("Flat", flatSchema);