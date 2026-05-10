"use client";
import { useState, useEffect } from "react";
import { getUser, clearAuth } from "@/lib/auth";
import { User } from "@/types";
import { useRouter } from "next/navigation";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    setUser(getUser());
  }, []);

  const logout = () => {
    clearAuth();
    router.push("/login");
  };

  return { user, logout };
}
