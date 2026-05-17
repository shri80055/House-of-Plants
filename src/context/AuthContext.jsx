import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for session
    const storedUser = localStorage.getItem('hop_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login logic
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@houseofplants.com' && password === 'admin') {
          const adminUser = { id: 1, name: 'Admin', email, role: 'admin' };
          setUser(adminUser);
          localStorage.setItem('hop_user', JSON.stringify(adminUser));
          resolve(adminUser);
        } else if (email && password) {
          const regularUser = { id: 2, name: email.split('@')[0], email, role: 'user' };
          setUser(regularUser);
          localStorage.setItem('hop_user', JSON.stringify(regularUser));
          resolve(regularUser);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hop_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
