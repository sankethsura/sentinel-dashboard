"use client";

// In-memory JWT auth. The token is never persisted (no localStorage), so a
// refresh logs you out — intentional for v1.

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { api, setToken, getToken, setUnauthorizedHandler, ApiError } from "./api";
import type { User, AuthResponse } from "./types";

interface AuthContextValue {
  user: User | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const router = useRouter();

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    router.push("/login");
  }, [router]);

  const refreshUser = useCallback(async () => {
    try {
      const res = await api.get<{ user: User }>("/auth/me");
      setUser(res.user);
    } catch (err) {
      if (!(err instanceof ApiError && err.status === 401)) throw err;
    }
  }, []);

  // On load: if a token was persisted, rehydrate the session before deciding
  // whether to redirect (so a refresh doesn't bounce a logged-in user to login).
  useEffect(() => {
    setUnauthorizedHandler(logout);
    if (getToken()) {
      refreshUser()
        .catch(() => {})
        .finally(() => setReady(true));
    } else {
      setReady(true);
    }
    return () => setUnauthorizedHandler(null);
  }, [logout, refreshUser]);

  async function handleAuth(path: string, email: string, password: string) {
    const res = await api.post<AuthResponse>(path, { email, password });
    setToken(res.token);
    setUser(res.user);
  }

  const value: AuthContextValue = {
    user,
    ready,
    login: (e, p) => handleAuth("/auth/login", e, p),
    signup: (e, p) => handleAuth("/auth/signup", e, p),
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

// Guard for protected pages: redirect to /login when there's no session.
export function useRequireAuth() {
  const { user, ready } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);
  return user;
}
