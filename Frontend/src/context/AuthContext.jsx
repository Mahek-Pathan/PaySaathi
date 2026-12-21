import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";
import { useLanguage } from "./LanguageContext.jsx";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { setLanguage } = useLanguage();

  useEffect(() => {
    let active = true;
    api.get("/auth/me").then(({ data }) => {
      if (!active) return;
      const currentUser = data.data.user;
      setUser(currentUser);
      if (currentUser?.preferredLanguage) setLanguage(currentUser.preferredLanguage);
    }).catch(() => {
      if (active) setUser(null);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [setLanguage]);

  const signup = async (details) => {
    const { data } = await api.post("/auth/signup", details);
    const nextUser = data.data.user;
    setUser(nextUser);
    if (nextUser.preferredLanguage) setLanguage(nextUser.preferredLanguage);
    return nextUser;
  };
  const login = async (details) => {
    const { data } = await api.post("/auth/login", details);
    const nextUser = data.data.user;
    setUser(nextUser);
    if (nextUser.preferredLanguage) setLanguage(nextUser.preferredLanguage);
    return nextUser;
  };
  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, signup, login, logout, setUser }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider.");
  return context;
}
