import { Navigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

const ACCESS_TOKEN = "access_token";

function ProtectedRoutes({ children }) {
  const { user, loading } = useContext(AuthContext);
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem(ACCESS_TOKEN) || sessionStorage.getItem(ACCESS_TOKEN);

    if (loading) {
      // Still loading user info, do nothing yet
      return;
    }

    if (!token || !user) {
      setIsAuthorized(false);
      return;
    }

    setIsAuthorized(true);
  }, [user, loading]);

  if (loading || isAuthorized === null) {
    return <div>Loading...</div>;
  }

  return isAuthorized ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoutes;
