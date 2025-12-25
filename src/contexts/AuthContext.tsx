import { createContext, useState, type ReactNode } from "react";
import { storage } from "../lib/storage";
import { AUTH_TOKEN_KEY } from "../constants";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
  isLogin: () => boolean
}

interface Props {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProvider({ children }: Props) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (token: string) => {
    if (token) {
      storage.setItem(AUTH_TOKEN_KEY, token);
      setIsAuthenticated(true);
    }
  };

  const isLogin = () => {
    const token = storage.getItem(AUTH_TOKEN_KEY);
    return !!token;
  }

  const logout = () => {
    storage.removeItem(AUTH_TOKEN_KEY);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, isLogin }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider };
export default AuthContext;
