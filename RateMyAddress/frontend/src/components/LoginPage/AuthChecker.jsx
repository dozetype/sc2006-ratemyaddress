import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { isAuthenticated } from '../../utils/auth_helper';

/**
 * Component that periodically checks if the user's session is still valid
 */
const AuthChecker = () => {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Check authentication every 60 seconds
        const interval = setInterval(() => {
            // Don't check on login page
            if (location.pathname === '/login') {
                return;
            }

            if (!isAuthenticated()) {
                console.log('Session expired, redirecting to login...');
                navigate('/login', { replace: true });
            }
        }, 60000); // Check every 60 seconds

        // Cleanup on unmount
        return () => clearInterval(interval);
    }, [navigate, location]);

    return null; // This component doesn't render anything
};

export default AuthChecker;