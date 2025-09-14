"use client";

import { createContext, use, useContext, useEffect, useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
}

export interface UserContext {
  user: User | null;
  setUser: (user: User | null) => void;
}

export const UserContext = createContext<UserContext>({
  user: null,
  setUser: () => {},
});

export default function UserProvider({ children }: any) {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const loadUser = async () => {
      const resp = await fetch("/api/auth/me?user=include");
      if (resp.ok) {
        const userdata = await resp.json();
        setUser(userdata.user);
      } else {
        console.error("Error loading user");
      }
    };
    loadUser();
  }, []);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  return context;
};
