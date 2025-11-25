import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { useAuth } from "../../contexts/AuthContext";
import styles from "./Header.module.css";
import {
  FiLogIn,
  FiGrid,
  FiMoon,
  FiSun,
  FiMenu,
  FiX,
  FiLogOut,
} from "react-icons/fi";
import logoImageFile from "../../assets/images/logo.gif";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  // Pega o estado de autenticacao, os dados do usuario e a funcao de logout do contexto
  const { isAuthenticated, user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        {/* Section logo da navbar */}
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <img
            src={logoImageFile}
            alt="logo Acontece Aqui"
            className={styles.logoImage}
          />
          <span className={styles.logoText}>
            ACONTECE <span className={styles.logoTextHighlight}>AQUI</span>
          </span>
        </Link>

        {/* Section principal da navbar */}
        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}>
          <NavLink to="/" className={styles.navLink} onClick={closeMenu}>
            Início
          </NavLink>
          <NavLink to="/equipe" className={styles.navLink} onClick={closeMenu}>
            Equipe
          </NavLink>
          <NavLink to="/eventos" className={styles.navLink} onClick={closeMenu}>
            Eventos
          </NavLink>
          <NavLink to="/contato" className={styles.navLink} onClick={closeMenu}>
            Contato
          </NavLink>
        </nav>

        {/* Section de acoes */}
        <div className={styles.actions}>
          {isAuthenticated ? (
            // Se o usuario ESTA LOGADO
            user?.tipo_conta === "organizador" ||
            user?.tipo_conta === "admin" ? (
              // Se for ORGANIZADOR, mostra o botao "Painel"
              <Link to="/organizador/dashboard" className={styles.panelButton}>
                <FiGrid />
                <span>Painel</span>
              </Link>
            ) : (
              // Se for USUARIO COMUM, mostra o botao "Sair"
              <button onClick={logout} className={styles.logoutButton}>
                <FiLogOut />
                <span>Sair</span>
              </button>
            )
          ) : (
            // Se NAO ESTA LOGADO, mostra o botao "Acessar"
            <Link to="/login" className={styles.accessButton}>
              <FiLogIn />
              <span>Acessar</span>
            </Link>
          )}

          {/* Botao de tema */}
          <button
            onClick={toggleTheme}
            className={styles.themeToggle}
            aria-label="Mudar tema"
          >
            {theme === "light" ? <FiMoon /> : <FiSun />}
          </button>
        </div>

        <button className={styles.hamburger} /* ... */>
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
};

export default Header;
