"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { api } from "@/services/api";
import { clearToken, getToken, setToken } from "@/utils/auth";
import type { User } from "@/utils/types";

interface UseAuthOptions {
  redirectToLogin?: boolean;
}

export function useAuth(options: UseAuthOptions = {}) {
  const { redirectToLogin = false } = options;
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadUser = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      if (redirectToLogin) {
        router.replace("/login");
      }
      return;
    }

    try {
      const me = await api.me();
      setUser(me);
      setError(null);
    } catch {
      clearToken();
      setUser(null);
      if (redirectToLogin) {
        router.replace("/login");
      }
    } finally {
      setLoading(false);
    }
  }, [redirectToLogin, router]);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  const login = async (email: string, password: string) => {
    setError(null);
    const { access_token } = await api.login(email, password);
    setToken(access_token);
    const me = await api.me();
    setUser(me);
    router.push("/dashboard");
  };

  const register = async (email: string, password: string) => {
    setError(null);
    await api.register(email, password);
    await login(email, password);
  };

  const logout = () => {
    clearToken();
    setUser(null);
    router.push("/login");
  };

  return { user, loading, error, setError, login, register, logout };
}
