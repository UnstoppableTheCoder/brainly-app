import { createContext } from "react";
import type { AuthContextType } from "../../types/contexts/auth/auth.type";

const AuthContext = createContext<AuthContextType>({
  user: {},
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  isLoading: true,
  logout: () => {},
});

export default AuthContext;
