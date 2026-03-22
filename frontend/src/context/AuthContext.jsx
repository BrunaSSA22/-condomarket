import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";
import { api, TOKEN_KEY } from "../api/client.js";

const USER_KEY = "condomarket_user";

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem(TOKEN_KEY),
  );
  const [user, setUser] = useState(() => readStoredUser());

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, [user]);

  const login = useCallback(async (email, senha) => {
    const { data } = await api.post("/api/auth/login", { email, senha });
    if (!data?.success || !data?.data?.token) {
      throw new Error(data?.message ?? "Falha no login.");
    }
    const { token: t, usuario } = data.data;
    setToken(t);
    setUser(usuario ?? null);
    return data;
  }, []);

  const register = useCallback(async (payload) => {
    const { data } = await api.post("/api/auth/cadastro", payload);
    if (!data?.success) {
      throw new Error(data?.message ?? "Falha no cadastro.");
    }
    return data;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
    }),
    [token, user, login, register, logout],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  }
  return ctx;
}
