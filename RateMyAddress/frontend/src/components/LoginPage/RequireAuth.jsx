import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../../utils/auth_helper";

const RequireAuth = ({ children }) => {
  // Check if user is authenticated AND token is not expired
  if (!isAuthenticated()) {
    // User not logged in or token expired → redirect to login
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RequireAuth;