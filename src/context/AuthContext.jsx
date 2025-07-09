import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const ACCESS_TOKEN = "access_token";
const USER_DATA = "user_data";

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

    setLoading(false); // <-- important: loading finished
  }, []);

  const login = (token, userData, rememberMe) => {
    try {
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
      throw err;
    }
  };

const logout = () => {
  localStorage.removeItem(ACCESS_TOKEN);
  localStorage.removeItem(USER_DATA);
  localStorage.removeItem("user_id"); // ✅ clear user_id
  sessionStorage.removeItem(ACCESS_TOKEN);
  sessionStorage.removeItem(USER_DATA);
  sessionStorage.removeItem("user_id"); // ✅ clear user_id
  setUser(null);
};


  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
