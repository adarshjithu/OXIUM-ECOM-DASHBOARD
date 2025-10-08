import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = () => {
  const { isAuthenticated } = {isAuthenticated:true}

  // If not logged in → go to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If logged in → show nested routes
  return <Outlet />;
};

export default ProtectedRoute;
