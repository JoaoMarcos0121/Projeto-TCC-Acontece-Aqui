import React from 'react';
import styles from './DashboardHeader.module.css';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../contexts/AuthContext';
import { FiMoon, FiSun } from 'react-icons/fi';

const DashboardHeader = () => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.welcomeMessage}>
        Olá, <strong>{user?.nome || 'Organizador'}</strong>!
      </div>
      <div className={styles.actions}>
        <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Mudar tema">
          {theme === "light" ? <FiMoon /> : <FiSun />}
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;