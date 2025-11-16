// Import the Mongoose library for MongoDB object modeling
const mongoose = require("mongoose");

// Define the schema for a user in the system
const userSchema = new mongoose.Schema(
    {
        // User's email address (used for login and identification)
        email: {
            type: String,
            required: true,
            unique: true, // Ensures no duplicate email addresses in the database
            lowercase: true, // Automatically converts email to lowercase for consistency
        },
        
        // User's full name or display name
        name: { 
            type: String, 
            required: true 
        },
        
        // Hashed password (never store plain text passwords)
        passwordHash: { 
            type: String, 
            required: true 
        },
        
        // Array of references to the user's saved queries
        queries: [
            {
                type: mongoose.Schema.Types.ObjectId, // MongoDB ObjectId reference
                ref: "Query", // References the Query model/collection
            },
        ],
    },
    // Schema options
    { 
        timestamps: true // Automatically adds createdAt and updatedAt fields
    },
);

// Configure JSON transformation for secure and clean API responses
userSchema.set("toJSON", {
    // Transform function that modifies the document when converted to JSON
    transform: (doc, ret) => {
        ret.id = ret._id.toString(); // Convert MongoDB _id to string and expose as 'id'
        delete ret._id; // Remove the original _id field
        delete ret.__v; // Remove Mongoose's version key (__v)
        delete ret.passwordHash; // CRITICAL: Remove password hash from JSON responses for security
    },
});

// Export the Mongoose model for use in other parts of the application
// Collection name in MongoDB will be "users" (lowercase, pluralized)
module.exports = mongoose.model("User", userSchema);