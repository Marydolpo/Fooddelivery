import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo user for testing
const DEMO_USER: User = {
  id: '1',
  name: 'Fired & iced',
  email: 'demo@fired & iced.com',
  phone: '09021451667',
  address: 'Plot 28 Block 77, Admiralty Way, Lekki Phase 1, Lekki, Lagos, Nigeria 101200',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('fired & iced_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo login - accept demo credentials or any email/password combination
    if (email === 'demo@fired & iced.com' && password === 'demo123') {
      setUser(DEMO_USER);
      localStorage.setItem('fired & iced_user', JSON.stringify(DEMO_USER));
      return true;
    } else if (email && password) {
      // For demo purposes, create a user with the provided email
      const newUser: User = {
        id: Date.now().toString(),
        name: email.split('@')[0],
        email,
        phone: '09021451667',
        address: 'Plot 28 Block 77, Admiralty Way, Lekki Phase 1, Lekki, Lagos, Nigeria 101200'
      };
      setUser(newUser);
      localStorage.setItem('fired & iced_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    if (name && email && password) {
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        phone: '',
        address: ''
      };
      setUser(newUser);
      localStorage.setItem('fired & iced_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fired & iced_user');
  };

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('fired & iced_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};