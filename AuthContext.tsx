import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, HostingPackage } from './types';

interface AuthContextType {
  isAuthenticated: boolean;
  currentUser: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  // User Management
  users: User[];
  addUser: (user: User) => void;
  deleteUser: (id: string) => void;
  // Package Management
  packages: HostingPackage[];
  addPackage: (pkg: HostingPackage) => void;
  deletePackage: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Mock Database
  const [packages, setPackages] = useState<HostingPackage[]>([
    { id: '1', name: 'Starter', diskSpace: '5GB', bandwidth: '50GB', maxDomains: 1 },
    { id: '2', name: 'Professional', diskSpace: '20GB', bandwidth: '200GB', maxDomains: 5 },
    { id: '3', name: 'Business', diskSpace: '50GB', bandwidth: 'Unlimited', maxDomains: 100 },
  ]);

  const [users, setUsers] = useState<User[]>([
    { id: '1', username: 'kevinchde', role: 'admin', status: 'active', created: '2023-01-01' }
  ]);

  const login = (username: string, password: string) => {
    // Hardcoded Admin Credentials as requested
    if (username === 'kevinchde' && password === 'Skyfullof2025^') {
      setIsAuthenticated(true);
      setCurrentUser(users[0]);
      return true;
    }
    
    // Check against created users (Password check simulated for demo)
    // In a real app, you'd hash passwords. Here we just allow created users to login with 'password' for demo
    const foundUser = users.find(u => u.username === username);
    if (foundUser && password === 'password') {
       setIsAuthenticated(true);
       setCurrentUser(foundUser);
       return true;
    }

    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const addUser = (user: User) => {
    setUsers([...users, user]);
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const addPackage = (pkg: HostingPackage) => {
    setPackages([...packages, pkg]);
  };

  const deletePackage = (id: string) => {
    setPackages(packages.filter(p => p.id !== id));
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, currentUser, login, logout, 
      users, addUser, deleteUser,
      packages, addPackage, deletePackage
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
};