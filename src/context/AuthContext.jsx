import { createContext, useEffect, useState } from "react";
import { STORAGE_TYPE, ACCESS_TOKEN, USER_DATA } from "../constant"; 

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem(ACCESS_TOKEN) || sessionStorage.getItem(ACCESS_TOKEN);
    const storedUser = localStorage.getItem(USER_DATA) || sessionStorage.getItem(USER_DATA);

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }

    setLoading(false);
  }, []);

 const updateUser = (updatedUserData) => {
  try {
    console.log("Updating user with:", updatedUserData); // Debug log
    const type = localStorage.getItem(STORAGE_TYPE);
    const storage = type === "local" ? localStorage : sessionStorage;
    storage.setItem(USER_DATA, JSON.stringify(updatedUserData));
    setUser(updatedUserData);
    console.log("User updated in storage and state"); // Debug log
  } catch (err) {
    console.error("Error updating user data:", err);
  }
};

  const login = (token, userData, rememberMe) => {
    try {
      if (!token || typeof token !== "string") {
        throw new Error("Invalid token format");
      }

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem(ACCESS_TOKEN, token);
      storage.setItem(USER_DATA, JSON.stringify(userData));
      localStorage.setItem(STORAGE_TYPE, rememberMe ? "local" : "session");
      setUser(userData);
    } catch (err) {
      console.error("Login error:", err);
      logout();
      throw err;
    }
  };

  const logout = () => {
    [localStorage, sessionStorage].forEach(storage => {
      storage.removeItem(ACCESS_TOKEN);
      storage.removeItem(USER_DATA);
      storage.removeItem("user_id");
    });
    localStorage.removeItem(STORAGE_TYPE);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;