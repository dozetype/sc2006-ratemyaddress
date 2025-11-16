const Query = require("../models/query");
const User = require("../models/user");

/**
 * LikedPageController
 * Handles viewing and managing user's liked locations (queries)
 */

/**
 * Get all queries (for admin purposes)
 */
const getAllQueries = async (req, res) => {
    try {
        const queries = await Query.find({});
        res.json(queries);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Get a single query by ID
 * Used to fetch details of a specific liked location
 */
const getQueryById = async (req, res) => {
    try {
        const query = await Query.findById(req.params.id);
        if (!query) {
            return res.status(404).json({ error: "Query not found" });
        }
        res.json(query);
    } catch (error) {
        res.status(400).json({ error: "Invalid query ID" });
    }
};

/**
 * Get all queries for a specific user
 * Returns the user object with populated queries
 */
const getUserQueries = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).populate('queries');
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json(user.queries);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Update a query by ID
 * Can be used to update score or amenities
 */
const updateQuery = async (req, res) => {
    try {
        const updatedQuery = await Query.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedQuery) {
            return res.status(404).json({ error: "Query not found" });
        }

        res.json(updatedQuery);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

/**
 * Delete a liked location (query)
 * Removes the query and updates the user's queries array
 */
const deleteQuery = async (req, res) => {
    try {
        const deletedQuery = await Query.findByIdAndDelete(req.params.id);
        if (!deletedQuery) {
            return res.status(404).json({ error: "Query not found" });
        }

        // Remove the query reference from all users
        await User.updateMany(
            {},
            { $pull: { queries: deletedQuery.id } }
        );

        res.status(204).end();
    } catch (error) {
        res.status(400).json({ error: "Invalid query ID" });
    }
};

module.exports = {
    getAllQueries,
    getQueryById,
    getUserQueries,
    updateQuery,
    deleteQuery,
};