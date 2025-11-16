const userRouter = require("express").Router();
const authController = require("../controllers/AuthController");
const profilePageController = require("../controllers/ProfilePageController");

/**
 * User Routes
 * Handles authentication (AuthController) and profile management (ProfilePageController)
 */

// ============= AUTHENTICATION (AuthController) =============

// Register a new user
// POST /api/users/register
userRouter.post("/register", authController.register);

// Login user
// POST /api/users/login
userRouter.post("/login", authController.login);

// ============= PROFILE MANAGEMENT (ProfilePageController) =============

// Get all users (for admin/debugging)
// GET /api/users
userRouter.get("/", async (req, res) => {
    try {
        const User = require("../models/user");
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get user profile by ID
// GET /api/users/:id
userRouter.get("/:id", profilePageController.getUserProfile);

// Update user name
// PUT /api/users/:id/name
userRouter.put("/:id/name", profilePageController.updateUserName);

// Verify user password
// POST /api/users/:id/verify-password
userRouter.post("/:id/verify-password", profilePageController.verifyPassword);

// Update user email
// PUT /api/users/:id/email
userRouter.put("/:id/email", profilePageController.updateUserEmail);

// Update user password
// PUT /api/users/:id/password
userRouter.put("/:id/password", profilePageController.updateUserPassword);

// Delete user account
// DELETE /api/users/:id
userRouter.delete("/:id", profilePageController.deleteUser);

module.exports = userRouter;