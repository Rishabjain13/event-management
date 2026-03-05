import { createContext, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const storedToken = localStorage.getItem("token");

  const [token, setToken] = useState(storedToken);
  const [role, setRole] = useState(storedToken ? jwtDecode(storedToken).role : null);

  const login = (newToken) => {
    localStorage.setItem("token", newToken);

    const decoded = jwtDecode(newToken);

    setToken(newToken);
    setRole(decoded.role);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}