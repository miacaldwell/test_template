import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type SidebarStore = {
  collapsed: boolean;
  toggle: () => void;
};

export const useSidebarStore = create<SidebarStore>()(
  persist(
    (set) => ({
      collapsed: false,
      toggle: () => set((s) => ({ collapsed: !s.collapsed })),
    }),
    { name: 'my-app-sidebar' }, // TODO: Replace with your app name
  ),
);
