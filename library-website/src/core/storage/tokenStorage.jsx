
import { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { authRepository } from "../../feature/auth/repo/authRepo";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const token = localStorage.getItem("auth_token");

  const {
    data: user,
    isLoading,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: authRepository.getCurrentUser,
    enabled: !!token,
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};