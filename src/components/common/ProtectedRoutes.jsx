import { Navigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

const ACCESS_TOKEN = "access_token";

function ProtectedRoutes({ children }) {
  const { user } = useContext(AuthContext);
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem(ACCESS_TOKEN) || sessionStorage.getItem(ACCESS_TOKEN);

    if (!token || !user) {
      setIsAuthorized(false);
      return;
    }

    // If you know it's not JWT, skip decoding and authorize based on presence only:
    setIsAuthorized(true);

    // If in future you implement JWT, re-enable decode checking
    // try {
    //   const decoded = jwtDecode(token);
    //   const now = Date.now() / 1000;
    //   if (decoded.exp && decoded.exp < now) {
    //     localStorage.removeItem(ACCESS_TOKEN);
    //     sessionStorage.removeItem(ACCESS_TOKEN);
    //     setIsAuthorized(false);
    //   } else {
    //     setIsAuthorized(true);
    //   }
    // } catch (error) {
    //   console.error("Invalid token:", error);
    //   setIsAuthorized(false);
    // }

  }, [user]);

  if (isAuthorized === null) {
    return <div>Loading...</div>;
  }

  return isAuthorized ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoutes;
