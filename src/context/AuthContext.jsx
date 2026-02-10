import React, { createContext, useContext, useEffect, useState } from "react";
import * as authApi from "../api/authApi";
import jwtDecode from "jwt-decode";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const t = localStorage.getItem("token");
    return t ? jwtDecode(t) : null;
  });

  useEffect(() => {
    if (token) {
      console.log("Token detected:", token);
      localStorage.setItem("token", token);
      const decodedUser = jwtDecode(token);
      console.log("Decoded user:", decodedUser);
      setUser(decodedUser);
    } else {
      console.log("No token found, clearing user state.");
      localStorage.removeItem("token");
      setUser(null);
    }
  }, [token]);

  const doLogin = async (creds) => {
    const res = await authApi.login(creds);
    const decodedUser = jwtDecode(res.data.token);
    setToken(res.data.token);
    setUser(decodedUser);
  };

  const doRegister = (creds) => authApi.register(creds);

  const logout = () => setToken(null);

  const value = { token, user, login: doLogin, register: doRegister, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
