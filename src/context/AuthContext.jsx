import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const ACCESS_TOKEN = "access_token";
const USER_DATA = "user_data";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Check token & user on app load
  useEffect(() => {
    const token = localStorage.getItem(ACCESS_TOKEN) || sessionStorage.getItem(ACCESS_TOKEN);
    const storedUser = localStorage.getItem(USER_DATA) || sessionStorage.getItem(USER_DATA);

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []); // No dependencies needed here except []

  const login = (token, userData, rememberMe) => {
    try {
      // Basic validation
      if (!token || typeof token !== "string") {
        throw new Error("Invalid token format");
      }

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem(ACCESS_TOKEN, token);
      storage.setItem(USER_DATA, JSON.stringify(userData));

      setUser(userData);
    } catch (err) {
      console.error("Login error:", err);
      logout();
      throw err; // Re-throw to handle in component
    }
  };

  const logout = () => {
    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(USER_DATA);
    sessionStorage.removeItem(ACCESS_TOKEN);
    sessionStorage.removeItem(USER_DATA);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
