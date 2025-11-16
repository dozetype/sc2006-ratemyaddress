import { useState, useEffect } from "react";
import axios from "axios";
import AuthSubmitButton from "../components/buttons/AuthSubmitButton";
import ToggleAuthButton from "../components/buttons/ToggleAuthButton";

/**
 * LoginPageScreen Component
 * 
 * Handles user authentication including both login and registration functionality.
 * Toggles between login and registration modes, validates user input, and manages
 * authentication state and error messages.
 * 
 * Features:
 * - Dual mode: Login and Registration
 * - Email format validation
 * - Password strength validation (8+ chars, uppercase, lowercase, number, special char)
 * - Password confirmation matching
 * - Auto-dismissing error/success messages
 * - Stores authenticated user data in localStorage
 */
const LoginPageScreen = () => {
    // State to toggle between login (true) and registration (false) modes
    const [isLogin, setIsLogin] = useState(true);
    
    // Form field states
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    
    // State for displaying feedback messages to the user
    const [message, setMessage] = useState("");

    /**
     * Effect hook to auto-dismiss messages after 3 seconds
     * Cleans up timer on component unmount to prevent memory leaks
     */
    useEffect(() => {
        if (message) {
            // Set timer to clear message after 3 seconds
            const timer = setTimeout(() => setMessage(""), 3000);
            
            // Cleanup function to clear timer if component unmounts or message changes
            return () => clearTimeout(timer);
        }
    }, [message]); // Re-run when message changes

    /**
     * Validates email format using RFC 5322 compliant regex pattern
     * 
     * @param {string} email - Email address to validate
     * @returns {boolean} True if email format is valid, false otherwise
     */
    const validateEmail = (email) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    };

    /**
     * Validates password strength requirements:
     * - Minimum 8 characters
     * - At least one uppercase letter (A-Z)
     * - At least one lowercase letter (a-z)
     * - At least one digit (0-9)
     * - At least one special character (@$!%*?&#^)
     * 
     * @param {string} password - Password string to validate
     * @returns {boolean} True if password meets all requirements, false otherwise
     */
    const validatePassword = (password) => {
        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^])[A-Za-z\d@$!%*?&#^]{8,}$/;
        return passwordRegex.test(password);
    };

    /**
     * Handles user login submission
     * Sends credentials to backend API, stores user data in localStorage on success,
     * and redirects to home page. Displays error message on failure.
     * 
     * @param {Event} e - Form submission event
     */
    const handleLogin = async (e) => {
        // Prevent default form submission behavior
        e.preventDefault();
        
        try {
            // Send login request to backend API
            const res = await axios.post(
                "http://localhost:3001/api/users/login",
                {
                    email,
                    password,
                },
            );
            
            // Store user data (including JWT token) in localStorage
            localStorage.setItem("loggedUser", JSON.stringify(res.data));
            
            // Redirect to home page after successful login
            window.location.href = "/";
        } catch (err) {
            // Display error message if login fails
            setMessage("Invalid credentials");
        }
    };

    /**
     * Handles user registration submission
     * Validates all input fields before sending registration request to backend.
     * Switches to login mode on successful registration.
     * 
     * @param {Event} e - Form submission event
     */
    const handleRegister = async (e) => {
        // Prevent default form submission behavior
        e.preventDefault();
        
        try {
            // Validate email format
            if (!validateEmail(email))
                return setMessage("Invalid email address");
            
            // Validate password strength
            if (!validatePassword(password))
                return setMessage(
                    "Password must be at least 8 characters long, including one uppercase, one lowercase, one number, and one special character.",
                );
            
            // Ensure password confirmation matches
            if (password !== confirmPassword)
                return setMessage("Passwords do not match");

            // Send registration request to backend API
            await axios.post("http://localhost:3001/api/users/register", {
                email,
                name,
                password,
            });

            // Display success message and switch to login mode
            setMessage("Registration successful");
            setIsLogin(true);
        } catch (err) {
            // Display error message if registration fails
            setMessage("Registration failed");
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-amber-50 text-stone-900">
            {/* Application title */}
            <h1 className="mb-6 text-center text-4xl font-bold tracking-tight">
                RateMyAddress
            </h1>

            {/* Authentication form container */}
            <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
                {/* Dynamic header showing current mode (Login or Register) */}
                <h2 className="mb-6 text-center text-2xl font-semibold">
                    {isLogin ? "Login" : "Register"}
                </h2>

                {/* Feedback message display (error or success) */}
                {message && (
                    <p className="mb-4 rounded-lg border border-amber-200 bg-amber-100/60 px-3 py-2 text-center text-stone-800">
                        {message}
                    </p>
                )}

                {/* Authentication form - submits to handleLogin or handleRegister based on mode */}
                <form
                    onSubmit={isLogin ? handleLogin : handleRegister}
                    className="space-y-4"
                >
                    {/* Name field - only displayed in registration mode */}
                    {!isLogin && (
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-1 block text-stone-700"
                            >
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                required
                                className="w-full rounded-md border border-stone-300 px-4 py-2 text-stone-900 placeholder-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                            />
                        </div>
                    )}

                    {/* Email field - displayed in both modes */}
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-1 block text-stone-700"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="w-full rounded-md border border-stone-300 px-4 py-2 text-stone-900 placeholder-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                    </div>

                    {/* Password field - displayed in both modes */}
                    <div>
                        <label
                            htmlFor="password"
                            className="mb-1 block text-stone-700"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                            className="w-full rounded-md border border-stone-300 px-4 py-2 text-stone-900 placeholder-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                        />
                        {/* Password requirements hint - only shown in registration mode */}
                        {!isLogin && (
                            <p className="mt-1 text-xs text-stone-500">
                                Must be at least 8 chars with uppercase,
                                lowercase, number, and symbol.
                            </p>
                        )}
                    </div>

                    {/* Confirm password field - only displayed in registration mode */}
                    {!isLogin && (
                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="mb-1 block text-stone-700"
                            >
                                Confirm Password
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                placeholder="Confirm password"
                                required
                                className="w-full rounded-md border border-stone-300 px-4 py-2 text-stone-900 placeholder-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                            />
                        </div>
                    )}

                    {/* Submit button - displays "Login" or "Register" based on current mode */}
                    <AuthSubmitButton isLogin={isLogin} />
                </form>

                {/* Toggle button to switch between login and registration modes */}
                <ToggleAuthButton isLogin={isLogin} setIsLogin={setIsLogin} />
            </div>
        </div>
    );
};

export default LoginPageScreen;