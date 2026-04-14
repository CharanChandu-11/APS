import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const USER_KEY = "aps_user";
const TOKEN_KEY = "aps_token";

export function AuthProvider({ children }) {
  // Start with loading true so the app doesn't flash unauthenticated state
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_BASE = "https://school.kgit.in/api/v1";

  // API 1: GET /auth/user (Run on initial load to verify token)
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/auth/user`, {
          method: "GET",
          headers: {
            "Accept": "application/json",
            "Authorization": `Bearer ${token}` // Critical for protected routes
          }
        });

        const data = await response.json();

        if (response.ok && data.success) {
          // Refresh local storage with latest data
          const freshUser = {
            id: data.data.id,
            name: data.data.name,
            email: data.data.email,
            username: data.data.username,
            role: data.data.user_type,
            avatar: data.data.name.charAt(0).toUpperCase(),
            phone: data.data.phone || "",
            address: data.data.address || ""
          };
          setUser(freshUser);
          localStorage.setItem(USER_KEY, JSON.stringify(freshUser));
        } else {
          // Token is invalid/expired
          logoutLocalOnly();
        }
      } catch (err) {
        console.error("Auth check failed:", err);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (loginIdentifier, password) => {
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ login: loginIdentifier, password }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        const loggedInUser = {
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
          username: data.user.username,
          role: data.user.user_type,
          avatar: data.user.name.charAt(0).toUpperCase(),
          phone: data.user.phone || "",
          address: data.user.address || ""
        };

        setUser(loggedInUser);
        localStorage.setItem(TOKEN_KEY, data.token);
        localStorage.setItem(USER_KEY, JSON.stringify(loggedInUser));

        setLoading(false);
        return { success: true, role: loggedInUser.role };
      } else {
        const errMsg = data.message || data.error || "Invalid credentials.";
        setError(errMsg);
        setLoading(false);
        return { success: false, error: errMsg };
      }
    } catch (err) {
      setError("Network error. Please try again.");
      setLoading(false);
      return { success: false, error: "Network error." };
    }
  };

  // Helper to clear frontend state instantly
  const logoutLocalOnly = () => {
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  // API 2: POST /auth/logout
  const logout = async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      try {
        await fetch(`${API_BASE}/auth/logout`, {
          method: "POST",
          headers: {
            "Accept": "application/json",
            "Authorization": `Bearer ${token}`
          }
        });
      } catch (err) {
        console.error("Logout request failed", err);
      }
    }
    // Always clear frontend state, even if the API call fails
    logoutLocalOnly();
  };

  // Expose setUser so the Profile page can update context without a full reload
  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, error, setError, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}