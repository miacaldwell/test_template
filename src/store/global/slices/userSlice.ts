import type { StateCreator } from 'zustand';
import type { User } from '@/services/users';
import type { GlobalStore } from '../types';

export type UserSlice = {
  user: User | null;
  setUser: (user: User | null) => void;
  getUser: () => User | null;
};

export const createUserSlice: StateCreator<GlobalStore, [['zustand/devtools', never]], [], UserSlice> = (set, get) => ({
  user: null,
  setUser: (user) => set({ user }, false, 'setUser'),
  getUser: () => get().user,
});
