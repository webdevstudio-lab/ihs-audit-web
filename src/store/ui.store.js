import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useUiStore = create(
  persist(
    (set) => ({
      // Theme
      theme: "dark",
      toggleTheme: () =>
        set((s) => ({
          theme: s.theme === "dark" ? "light" : "dark",
        })),
      setTheme: (t) => set({ theme: t }),

      // Sidebar
      sidebarOpen: true,
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebar: (v) => set({ sidebarOpen: v }),

      // Filtres
      activeZone: "all",
      activeStatus: "all",
      setZone: (z) => set({ activeZone: z }),
      setStatus: (s) => set({ activeStatus: s }),
    }),
    { name: "ipt-ui" },
  ),
);
