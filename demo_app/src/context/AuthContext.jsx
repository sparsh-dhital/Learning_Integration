import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if a user is already logged in when the app loads
  useEffect(() => {
    const storedUser = localStorage.getItem("vignan_user");
    const token = localStorage.getItem("vignan_token");

    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
    setLoading(false);
  }, []);

  const login = async (identifier, password, role) => {
    try {
      // Force connection to IPv4 instead of localhost to prevent Windows routing issues
      const response = await axios.post(
        "http://127.0.0.1:5000/api/auth/login",
        {
          identifier,
          password,
          role,
        },
      );

      const { token, userData } = response.data;

      localStorage.setItem("vignan_token", token);
      localStorage.setItem("vignan_user", JSON.stringify(userData));

      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setUser(userData);

      return { success: true, role: userData.role };
    } catch (error) {
      // Print the exact error to the browser console for deep debugging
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