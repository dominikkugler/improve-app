import { createContext } from 'react';
import type { User } from '../types/user';

export type AuthContextValue = {
  accessToken: string | null;
  user: User | null;
  isAuthLoading: boolean;
  setAccessToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export default AuthContext;