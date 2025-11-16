// utils/auth_helper.js

/**
 * Check if user is logged in and token is still valid
 * @returns {boolean} true if logged in and token is valid
 */
export const isAuthenticated = () => {
    const loggedUser = localStorage.getItem("loggedUser");
    
    if (!loggedUser) {
        return false;
    }

    try {
        const userData = JSON.parse(loggedUser);
        const token = userData.token;

        if (!token) {
            return false;
        }

        // Decode JWT token (without verification, just to check expiry)
        const payload = JSON.parse(atob(token.split('.')[1]));
        const expiryTime = payload.exp * 1000; // Convert to milliseconds
        const currentTime = Date.now();

        // Check if token is expired
        if (currentTime >= expiryTime) {
            console.log("Token expired, logging out...");
            logout();
            return false;
        }

        return true;
    } catch (error) {
        console.error("Error checking authentication:", error);
        logout();
        return false;
    }
};

/**
 * Get the logged in user data
 * @returns {Object|null} user data or null if not logged in
 */
export const getLoggedUser = () => {
    if (!isAuthenticated()) {
        return null;
    }

    try {
        const loggedUser = localStorage.getItem("loggedUser");
        return JSON.parse(loggedUser);
    } catch (error) {
        console.error("Error getting logged user:", error);
        return null;
    }
};

/**
 * Logout and clear user data
 */
export const logout = () => {
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("userAvatar");
};

/**
 * Get authorization header for API requests
 * @returns {Object} headers object with authorization
 */
export const getAuthHeader = () => {
    const userData = getLoggedUser();
    
    if (userData && userData.token) {
        return {
            Authorization: `Bearer ${userData.token}`
        };
    }
    
    return {};
};