import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isAdmin: boolean;
  userName: string | null;
  setAdmin: (isAdmin: boolean) => void;
  setUserName: (name: string | null) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAdmin: false,
      userName: null,
      setAdmin: (isAdmin) => set({ isAdmin }),
      setUserName: (userName) => set({ userName }),
      reset: () => set({ isAdmin: false, userName: null }),
    }),
    { name: "manstyle-auth" },
  ),
);
