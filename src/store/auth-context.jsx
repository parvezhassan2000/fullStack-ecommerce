import { createContext } from "react";

const AuthContext = createContext({
  token: null,
  email: null,
  isLoggedIn: false,
  login: (token, email) => {},
  logout: () => {},
});

export default AuthContext;
