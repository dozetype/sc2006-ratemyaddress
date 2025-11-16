const bcrypt = require("bcrypt");
const User = require("../models/user");

/**
 * ProfilePageController
 * Handles user profile management: view and update profile, email, and password
 */

/**
 * Get user profile by ID
 */
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json(user);
    } catch (error) {
        res.status(400).json({ error: "Invalid user ID" });
    }
};

/**
 * Update user name
 */
const updateUserName = async (req, res) => {
    try {
        const userID = req.params.id;
        const { name } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            userID,
            { name },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json({
            id: updatedUser.id,
            email: updatedUser.email,
            name: updatedUser.name,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Verify user password
 * Used before sensitive operations like email/password changes
 */
const verifyPassword = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ match: false, error: "User not found" });
        }

        const { password } = req.body;
        const match = await bcrypt.compare(password, user.passwordHash);

        res.json({ match });
    } catch (error) {
        res.status(500).json({ match: false, error: error.message });
    }
};

/**
 * Update user email
 * Requires password verification first
 */
const updateUserEmail = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });

        const { email } = req.body;

        // Check if email is already in use
        if (await User.findOne({ email })) {
            return res.status(400).json({ error: "Email already in use." });
        }

        user.email = email;
        await user.save();

        res.status(200).json({
            id: user._id,
            email: user.email,
            name: user.name,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Update user password
 * Requires old password verification
 */
const updateUserPassword = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });

        const { oldPassword, newPassword } = req.body;

        // Verify old password
        const match = await bcrypt.compare(oldPassword, user.passwordHash);
        if (!match) {
            return res.status(401).json({ error: "Incorrect current password." });
        }

        // Validate new password
        if (!newPassword || newPassword.length < 6) {
            return res.status(400).json({ error: "New password must be at least 6 characters." });
        }

        // Hash and save new password
        user.passwordHash = await bcrypt.hash(newPassword, 10);
        await user.save();

        res.status(200).json({ message: "Password changed successfully." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Delete user account
 * Also deletes all associated queries
 */
const deleteUser = async (req, res) => {
    try {
        const userID = req.params.id;

        // Delete the user
        const deletedUser = await User.findByIdAndDelete(userID);
        if (!deletedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        // Delete all queries linked to this user
        const Query = require("../models/query");
        await Query.deleteMany({ user: userID });

        res.status(200).json({ message: "User and associated queries deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getUserProfile,
    updateUserName,
    verifyPassword,
    updateUserEmail,
    updateUserPassword,
    deleteUser,
};