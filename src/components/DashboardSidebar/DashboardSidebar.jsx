import React from "react";
import { NavLink, Link } from "react-router-dom";
import styles from "./DashboardSidebar.module.css";
import { useAuth } from "../../contexts/AuthContext";
import {
  FiGrid,
  FiPlusCircle,
  FiEdit,
  FiBarChart2,
  FiUser,
  FiLogOut,
  FiHome,
} from "react-icons/fi";
import Button from "../Button/Button";

const DashboardSidebar = () => {
  const { logout } = useAuth();

  return (
    // menu do painel adm lateral esquerda
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h3>Painel</h3>
      </div>
      <nav className={styles.sidebarNav}>
        <NavLink
          to="/organizador/dashboard"
          end
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.navLink
          }
        >
          <FiGrid />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/organizador/criar-evento"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.navLink
          }
        >
          <FiPlusCircle />
          <span>Criar Evento</span>
        </NavLink>
        <NavLink
          to="/organizador/meus-eventos"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.navLink
          }
        >
          <FiEdit />
          <span>Meus Eventos</span>
        </NavLink>
        <NavLink
          to="/organizador/estatisticas"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.navLink
          }
        >
          <FiBarChart2 />
          <span>Estatísticas</span>
        </NavLink>
        <NavLink
          to="/organizador/perfil"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.navLink
          }
        >
          <FiUser />
          <span>Meu Perfil</span>
        </NavLink>
      </nav>
      <div className={styles.sidebarFooter}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <Button variant="secondary" className={styles.viewSiteButton}>
            <FiHome />
            <span>Voltar para o site</span>
          </Button>
        </Link>
        <Button
          variant="outline"
          onClick={logout}
          className={styles.logoutButton}
        >
          <FiLogOut />
          <span>Sair da conta</span>
        </Button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
