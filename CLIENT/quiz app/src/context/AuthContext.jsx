import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [user, setUser] = useState(null);

  const login = (tok, userRole, userData) => {
    localStorage.setItem("token", tok);
    localStorage.setItem("role", userRole);
    setToken(tok);
    setRole(userRole);
    setUser(userData);
  };

  const logout = () => {
    localStorage.clear();
    setToken("");
    setRole("");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
