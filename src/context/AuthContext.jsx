import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("careerpilot_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(false);

  // Save token and user
  const persist = (data) => {
    localStorage.setItem("careerpilot_token", data.token);
    localStorage.setItem("careerpilot_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  // Register
  const register = async (formData) => {
    try {
      setLoading(true);

      const { data } = await api.post("/auth/register", formData);

      persist(data);

      toast.success("Account created successfully");

      return data;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (formData) => {
    try {
      setLoading(true);

      const { data } = await api.post("/auth/login", formData);

      persist(data);

      toast.success("Login successful");

      return data;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed"
      );
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("careerpilot_token");
    localStorage.removeItem("careerpilot_user");

    setUser(null);

    toast.success("Logged out successfully");
  };

  // Get Profile
  const refreshProfile = async () => {
    const token = localStorage.getItem("careerpilot_token");

    if (!token) return;

    try {
      setLoading(true);

      const { data } = await api.get("/auth/profile");

      localStorage.setItem(
        "careerpilot_user",
        JSON.stringify(data.user)
      );

      setUser(data.user);
    } catch (error) {
      console.error("Profile fetch error:", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      register,
      login,
      logout,
      refreshProfile,
      setUser,
    }),
    [user, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};

export default AuthContext;