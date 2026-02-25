import { createContext } from 'react';

interface AuthContextType {
  loading: boolean;
  bootstrapping: boolean;
  loggingOut: boolean;
  error: string | null;
  isSuperAdmin: boolean;
  clearError: () => void;
  handleLogout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
