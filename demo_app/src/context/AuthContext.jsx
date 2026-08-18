import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("vignan_user");
      // Safely check that storedUser exists and isn't a string literal like "undefined" or "null"
      if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
        return JSON.parse(storedUser);
      }
    } catch (error) {
      console.error("Failed to parse stored user from localStorage:", error);
      localStorage.removeItem("vignan_user");
      localStorage.removeItem("vignan_token");
    }
    return null;
  });

  const [loading, setLoading] = useState(true);

  // Check if token already exists on mount
  useEffect(() => {
    const token = localStorage.getItem("vignan_token");
    if (token && token !== "undefined") {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
    setLoading(false);
  }, []);

  const login = async (identifier, password, role) => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/api/auth/login",
        {
          identifier,
          password,
          role,
        },
      );

      // Fixed: match backend property name 'user' instead of 'userData'
      const { token, user: loggedInUser } = response.data;

      localStorage.setItem("vignan_token", token);
      localStorage.setItem("vignan_user", JSON.stringify(loggedInUser));

      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setUser(loggedInUser);

      return { success: true, role: loggedInUser.role };
    } catch (error) {
      console.error("FULL LOGIN ERROR:", error);

      return {
        success: false,
        message:
          error.response?.data?.error || `Network Error: ${error.message}`,
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("vignan_token");
    localStorage.removeItem("vignan_user");
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);