import { create } from "zustand";
import { persist } from "zustand/middleware";
interface AuthState {
  accessToken: string | null;
  setAccessToken: (accessToken: string) => void;
  logOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      setAccessToken: (accessToken) => set({ accessToken }),
      logOut: () => set({ accessToken: null }),
    }),
    {
      name: "auth-storage",
    },
  ),
);
