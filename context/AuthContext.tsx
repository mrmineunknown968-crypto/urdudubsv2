import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, pass: string) => Promise<User>;
  register: (email: string, pass: string) => Promise<User>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const item = window.localStorage.getItem('currentUser');
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(error);
      return null;
    }
  });

  useEffect(() => {
    // Initialize admin user if not present
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const adminExists = users.some((user: User) => user.email === 'admin@urdudub.com');
    if (!adminExists) {
      const adminUser: User = {
        id: 'admin-user-01',
        email: 'admin@urdudub.com',
        // In a real app, this should be a securely hashed password
        password: 'AdminP@ssw0rd!2024',
        role: 'admin'
      };
      users.push(adminUser);
      localStorage.setItem('users', JSON.stringify(users));
    }
  }, []);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem('currentUser', JSON.stringify(currentUser));
      } else {
        window.localStorage.removeItem('currentUser');
      }
    } catch (error) {
      console.error(error);
    }
  }, [currentUser]);

  const login = (email: string, pass: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === email && u.password === pass);
      if (user) {
        setCurrentUser(user);
        resolve(user);
      } else {
        reject(new Error('Invalid email or password'));
      }
    });
  };

  const register = (email: string, pass: string): Promise<User> => {
     return new Promise((resolve, reject) => {
      const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
      const userExists = users.some(u => u.email === email);
      if (userExists) {
        return reject(new Error('User with this email already exists'));
      }
      
      const newUser: User = {
        id: new Date().toISOString(),
        email,
        password: pass,
        role: 'user',
      };
      
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      resolve(newUser);
    });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const value = { currentUser, login, register, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};