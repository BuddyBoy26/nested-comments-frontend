"use client";

import { useEffect, useState } from "react";
import Navbar from "./Navbar";

interface User {
  name: string;
  avatar?: string;
  isAdmin?: boolean;
}

export default function NavbarClient() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  return (
    <Navbar
      name={user?.name}
      avatar={user?.avatar}
      role={user?.isAdmin ? "admin" : "user"}
    />
  );
}
