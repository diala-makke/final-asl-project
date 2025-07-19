import { createContext, useEffect, useState } from "react";
import { STORAGE_TYPE, ACCESS_TOKEN, USER_DATA } from "../constant"; 

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check preferred storage type first, then fall back to the other
    const storageType = localStorage.getItem(STORAGE_TYPE);
    const primaryStorage = storageType === "local" ? localStorage : sessionStorage;
    const secondaryStorage = storageType === "local" ? sessionStorage : localStorage;

    // Try primary storage first
    let token = primaryStorage.getItem(ACCESS_TOKEN);
    let storedUser = primaryStorage.getItem(USER_DATA);

    // If not found in primary, try secondary
    if (!token || !storedUser) {
      token = secondaryStorage.getItem(ACCESS_TOKEN);
      storedUser = secondaryStorage.getItem(USER_DATA);
    }

    
if (token && storedUser) {
  const parsedUser = JSON.parse(storedUser);

  // If image is missing but profile_image is available, compute full URL
  if (!parsedUser.image && parsedUser.profile_image) {
    parsedUser.image = `${import.meta.env.VITE_BACKEND_URL}/storage/${parsedUser.profile_image}`;
  }

  setUser(parsedUser);
} else {
  setUser(null);
}


    setLoading(false);
  }, []);

  const updateUser = (updatedUserData) => {
    try {
      console.log("Updating user with:", updatedUserData);
      // Update in both storage types
      localStorage.setItem(USER_DATA, JSON.stringify(updatedUserData));
      sessionStorage.setItem(USER_DATA, JSON.stringify(updatedUserData));
      setUser(updatedUserData);
      console.log("User updated in storage and state");
    } catch (err) {
      console.error("Error updating user data:", err);
    }
  };

  const login = (token, userData, rememberMe) => {
    try {
      if (!token || typeof token !== "string") {
        throw new Error("Invalid token format");
      }

      // Store in both storage types
      localStorage.setItem(ACCESS_TOKEN, token);
      localStorage.setItem(USER_DATA, JSON.stringify(userData));
      sessionStorage.setItem(ACCESS_TOKEN, token);
      sessionStorage.setItem(USER_DATA, JSON.stringify(userData));
      
      // Set the preferred storage type
      localStorage.setItem(STORAGE_TYPE, rememberMe ? "local" : "session");

      setUser(userData);
    } catch (err) {
      console.error("Login error:", err);
      logout();
      throw err;
    }
  };

  const logout = () => {
    console.log("🚪 Logging out...");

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