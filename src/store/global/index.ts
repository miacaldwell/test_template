import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { GlobalStore } from './types';
import { createUserSlice } from './slices/userSlice';

export type { GlobalStore };

export const useGlobalStore = create<GlobalStore>()(
  devtools(
    (...args) => ({
      ...createUserSlice(...args),
    }),
    { name: 'GlobalStore' },
  ),
);
