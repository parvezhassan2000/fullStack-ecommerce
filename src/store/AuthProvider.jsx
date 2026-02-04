import { useState } from "react";
import AuthContext from "./auth-context";

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );
  const [email, setEmail] = useState(
    localStorage.getItem("email")
  );

  const isLoggedIn = !!token;

  function login(token, email) {
    setToken(token);
    setEmail(email);
    localStorage.setItem("token", token);
    localStorage.setItem("email", email);
  }

  function logout() {
    setToken(null);
    setEmail(null);
    localStorage.removeItem("token");
    localStorage.removeItem("email");
  }

  const value = {
    token,
    email,
    isLoggedIn,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
