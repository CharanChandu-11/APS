import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

// ── Helpers ──────────────────────────────────────────────────────────────────
const USER_KEY = "aps_user";
const TOKEN_KEY = "aps_token";

function loadUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ── Exactly seeded users from your Laravel Database for quick demo login ──
export const SEEDED_USERS = [
  { role: "super_admin", login: "superadmin", password: "password", name: "Super Admin" },
  { role: "admin",       login: "admin",      password: "password", name: "School Admin" },
  { role: "teacher",     login: "teacher",    password: "password", name: "John Teacher" },
  { role: "employee",    login: "employee",   password: "password", name: "Jane Employee" },
  { role: "parent",      login: "father",     password: "password", name: "Robert Parent" },
  { role: "student",     login: "student",    password: "password", name: "Tom Student" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async (loginIdentifier, password) => {
    setError("");
    setLoading(true);

    try {
      // Pointing to your Laravel API endpoint
      const response = await fetch("https://school.kgit.in/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ login: loginIdentifier, password }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        // Format the API user data to match frontend expectations
        const loggedInUser = {
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
          username: data.user.username,
          role: data.user.user_type, // "super_admin", "admin", "teacher", etc.
          avatar: data.user.name.charAt(0).toUpperCase(),
        };

        // Save to state and local storage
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

  const logout = () => {
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, error, setError, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}