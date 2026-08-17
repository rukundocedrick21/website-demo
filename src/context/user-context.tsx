"use client";

import { useQuery } from "convex/react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

const STORAGE_KEY = "sage-market:currentUserId";

type UserDoc = {
  _id: Id<"users">;
  fullName: string;
  email: string;
  role: "seller" | "buyer";
  avatarColor: string;
  location?: string;
};

type UserContextValue = {
  users: UserDoc[] | undefined;
  currentUser: UserDoc | null;
  isLoading: boolean;
  login: (userId: Id<"users">) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const users = useQuery(api.users.list);
  const [currentUserId, setCurrentUserId] = useState<Id<"users"> | null>(() => {
    if (typeof window === "undefined") return null;
    return (window.localStorage.getItem(STORAGE_KEY) as Id<"users"> | null) ?? null;
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Intentional mount flag so we render placeholders during SSR/hydration
    // and only trust localStorage-derived state once mounted on the client.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHydrated(true);
  }, []);

  const currentUser = useMemo(() => {
    if (!users || !currentUserId) return null;
    return (users.find((u) => u._id === currentUserId) as UserDoc | undefined) ?? null;
  }, [users, currentUserId]);

  const login = (userId: Id<"users">) => {
    window.localStorage.setItem(STORAGE_KEY, userId);
    setCurrentUserId(userId);
  };

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setCurrentUserId(null);
  };

  return (
    <UserContext.Provider
      value={{
        users: users as UserDoc[] | undefined,
        currentUser,
        isLoading: !hydrated || users === undefined,
        login,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useCurrentUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useCurrentUser must be used inside UserProvider");
  return ctx;
}
