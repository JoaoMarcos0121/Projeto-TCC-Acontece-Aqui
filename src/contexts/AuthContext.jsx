import React, { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../services/apiService";
// contexto de autenticacao e login
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  const login = async (data) => {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
      });
      if (response.user) {
        setUser(response.user);
        toast.success(response.message || "Login bem-sucedido!");
        if (
          response.user.tipo_conta === "organizador" ||
          response.user.tipo_conta === "admin"
        ) {
          navigate("/organizador/dashboard");
        } else {
          navigate("/");
        }
      } else {
        toast.error(response.message || "Falha no login");
      }
    } catch (error) {
      toast.error(error.message || "Falha no login.");
    }
  };

  const logout = () => {
    setUser(null);
    navigate("/login");
    toast.success("Você saiu da sua conta.");
  };

  const value = {
    isAuthenticated: !!user,
    user,
    login,
    logout,
    updateUserContext,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
  
};

const updateUserContext = (newUserData) => {
  setUser((prevUser) => {
    const updatedUser = { ...prevUser, ...newUserData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    return updatedUser;
  });
};
export const useAuth = () => useContext(AuthContext);
