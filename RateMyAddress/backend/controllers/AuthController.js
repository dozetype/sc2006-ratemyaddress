const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

/**
 * AuthController
 * Handles user authentication: registration and login
 */

/**
 * Register a new user
 * Validates email, hashes password, creates user account
 */
const register = async (req, res) => {
    try {
        const { email, name, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "Email already registered" });
        }

        // Hash password
        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        // Create new user
        const user = new User({ email, name, passwordHash });
        const savedUser = await user.save();

        res.status(201).json(savedUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

/**
 * Login user
 * Validates credentials and returns JWT token
 */
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });

        // Verify password
        const passwordCorrect =
            user === null
                ? false
                : await bcrypt.compare(password, user.passwordHash);

        if (!(user && passwordCorrect)) {
            return res.status(401).json({ error: "invalid email or password" });
        }

        // Create JWT token
        const userForToken = {
            email: user.email,
            id: user.id,
        };

        const token = jwt.sign(userForToken, process.env.SECRET, {
            expiresIn: "1h",
        });

        // Return token and user info
        res.status(200).json({
            token,
            id: user.id,
            email: user.email,
            name: user.name,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    register,
    login,
};