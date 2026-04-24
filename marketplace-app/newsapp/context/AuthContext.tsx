import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'public' | 'autor' | 'leitor' | 'editor' | 'superadmin';

interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<UserRole, User> = {
  public: { id: '0', name: 'Visitante', role: 'public', email: '' },
  autor: { id: '1', name: 'Carlos Autor', role: 'autor', email: 'autor@news.com' },
  leitor: { id: '2', name: 'Maria Leitora', role: 'leitor', email: 'leitor@news.com' },
  editor: { id: '3', name: 'João Editor', role: 'editor', email: 'editor@news.com' },
  superadmin: { id: '4', name: 'Admin Sistema', role: 'superadmin', email: 'admin@news.com' },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => {
    setUser(mockUsers[role]);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
