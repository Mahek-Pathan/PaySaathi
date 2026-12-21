import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api.get("/auth/me").then(({ data }) => { if (active) setUser(data.data.user); })
      .catch(() => { if (active) setUser(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const signup = async (details) => { const { data } = await api.post("/auth/signup", details); setUser(data.data.user); return data.data.user; };
  const login = async (details) => { const { data } = await api.post("/auth/login", details); setUser(data.data.user); return data.data.user; };
  const logout = async () => { await api.post("/auth/logout"); setUser(null); };

  return <AuthContext.Provider value={{ user, loading, signup, login, logout, setUser }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider.");
  return context;
}
