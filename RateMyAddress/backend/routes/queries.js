const express = require("express");
const Query = require("../models/query");
const User = require("../models/user");
const queriesRouter = express.Router();

// Get all queries with user populated
queriesRouter.get("/", async (req, res) => {
    try {
        // const queries = await Query.find({}).populate("user", {
        //     name: 1,
        //     email: 1,
        // });
        const queries = await Query.find({});
        res.json(queries);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a single query by ID with user populated
queriesRouter.get("/:id", async (req, res) => {
    try {
        // const query = await Query.findById(req.params.id).populate("user", {
        //     name: 1,
        //     email: 1,
        // });
        const query = await Query.findById(req.params.id);
        if (!query) return res.status(404).json({ error: "Query not found" });
        res.json(query);
    } catch (error) {
        res.status(400).json({ error: "Invalid query ID" });
    }
});

// curl -X POST http://localhost:3001/api/queries \
//   -H "Content-Type: application/json" \
//   -d '{
//     "address": "123 Main St, Cityville",
//     "amenities": ["food", "shopping"],
//     "userID": "68ea84d73e8be58519dd1af1"
//   }'
// Create a new query
queriesRouter.post("/", async (req, res) => {
    try {
        const { address, amenities, score, userID } = req.body;

        // Create a new query document
        const newQuery = new Query({ address, amenities, score, userID });
        const savedQuery = await newQuery.save();

        // Update the user's 'query' field to reference this query
        await User.findByIdAndUpdate(userID, {
            $push: { queries: savedQuery.id },
        });

        res.status(201).json(savedQuery);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Update a query by ID
queriesRouter.put("/:id", async (req, res) => {
    try {
        const updatedQuery = await Query.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true },
        );
        if (!updatedQuery)
            return res.status(404).json({ error: "Query not found" });
        res.json(updatedQuery);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a query by ID
queriesRouter.delete("/:id", async (req, res) => {
    try {
        const deletedQuery = await Query.findByIdAndDelete(req.params.id);
        if (!deletedQuery)
            return res.status(404).json({ error: "Query not found" });

        // Pull the deleted query id from user's query array
        await User.updateMany({}, { $pull: { queries: deletedQuery.id } });

        res.status(204).end();
    } catch (error) {
        res.status(400).json({ error: "Invalid query ID" });
    }
});

module.exports = queriesRouter;
