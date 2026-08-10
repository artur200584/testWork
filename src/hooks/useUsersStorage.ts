import { useEffect, useState } from "react";
import type { User } from "@/type";
import { initialUsers } from "@/data/mockData";

const STORAGE_KEY = "users";

function loadUsers(): User[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return initialUsers;
  try {
    return JSON.parse(raw) as User[];
  } catch {
    return initialUsers;
  }
}

export function useUsersStorage() {
  const [users, setUsers] = useState<User[]>(loadUsers);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  return [users, setUsers] as const;
}
