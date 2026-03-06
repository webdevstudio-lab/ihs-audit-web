import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuth: false,

      setAuth: (user, accessToken, refreshToken) =>
        set({
          user,
          accessToken,
          refreshToken,
          isAuth: true,
        }),

      setTokens: (accessToken, refreshToken) =>
        set({
          accessToken,
          refreshToken,
        }),

      logout: () =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuth: false,
        }),

      isAdmin: () => get().user?.role === "admin",
      isSupervisor: () => ["admin", "supervisor"].includes(get().user?.role),
      isTechnician: () => get().user?.role === "technician",
    }),
    { name: "ipt-auth" },
  ),
);
