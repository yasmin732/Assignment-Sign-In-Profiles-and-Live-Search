import { createContext } from 'react';

export interface User {
  _id: string;
  id?: string;
  name: string;
  fullName?: string;
  email: string;
  bio?: string;
  location?: string;
  skills?: string[];
  profile?: { firstName?: string; lastName?: string; bio?: string; location?: string; skills?: string[] };
}

export interface ProfileUpdate {
  name: string;
  bio: string;
  location: string;
  skills: string[];
}

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
  updateProfile: (data: ProfileUpdate) => Promise<User>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
