require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const usersRouter = require("./routes/users");
const flatsRouter = require("./routes/flats");
const weatherStatsRouter = require("./routes/weatherStats");
const queriesRouter = require("./routes/queries");
const { MONGO_URI, PORT } = require("./utils/config");
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI);

// Middleware to parse JSON bodies
app.use(express.json());

app.use("/api/users", usersRouter);
app.use("/api/flats", flatsRouter);
app.use("/api/weather-stats", weatherStatsRouter);
app.use("/api/queries", queriesRouter);

// Home Route
app.get("/", (req, res) => {
    res.send("Hello, Express!");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
