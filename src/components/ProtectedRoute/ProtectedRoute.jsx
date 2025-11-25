import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
// protecao de rotas
const ProtectedRoute = () => {
  const { isAuthenticated, user } = useAuth();
  const allowedRoles = ['organizador', 'admin'];

  // Se o usuario nao esta autenticado, ou se esta autenticado mas NAO e um organizador,
  // redireciona para a pagina de login
  if (!isAuthenticated || !allowedRoles.includes(user?.tipo_conta)) {
    return <Navigate to="/login" replace />;
  }

  // Se passou na verificacao, renderiza a pagina filha (o Outlet) antiga children
  return <Outlet />;
};

export default ProtectedRoute;