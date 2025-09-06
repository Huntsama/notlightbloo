import React, { createContext, useContext, useState , useEffect } from 'react';

// Create a context for auth information
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    token: localStorage.getItem('access_token'), // Get the token from localStorage
    isAuthenticated: false,
  });

  // Function to handle user login
  const login = (username, { access_token, token_type }) => {
    const token = `${token_type} ${access_token}`;
    localStorage.setItem('access_token', token); // Store the token in localStorage
    setAuthState(prevState => ({
      ...prevState,
      token,
      isAuthenticated: true,
    }));
  };

  // Function to handle user logout
  const logout = () => {
    localStorage.removeItem('access_token'); // Remove the token from localStorage
    setAuthState(prevState => ({
      ...prevState,
      token: null,
      isAuthenticated: false,
    }));
  };

  // Effect to check token presence on initial render
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      setAuthState(state => ({
        ...state,
        token,
        isAuthenticated: true,
      }));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => useContext(AuthContext);
