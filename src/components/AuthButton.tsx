"use client";

import { useUser } from "@/context/userContext";
import Button from "./Button";

export default function AuthButton({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, setUser } = useUser();
  const handleLogout = async () => {
    const resp = await fetch("/api/auth/logout", {
      method: "DELETE",
    });
    if (resp.ok) {
      setUser(null);
    }
  };
  return (
    <>
      {!user ? (
        children
      ) : (
        <div className="flex items-center gap-1">
          <p className="text-sm text-center px-3.5 py-2 rounded-full bg-black text-white">
            {user.name[0].toUpperCase()}
          </p>
          <Button onClick={handleLogout} variant="danger">
            Logout
          </Button>
        </div>
      )}
    </>
  );
}
