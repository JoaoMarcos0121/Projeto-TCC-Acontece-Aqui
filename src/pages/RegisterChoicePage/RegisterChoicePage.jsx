import React from "react";
import { Link } from "react-router-dom";
import { FiUser, FiBriefcase } from "react-icons/fi";
import styles from "../LoginPage/LoginPage.module.css";

const RegisterChoicePage = () => {
  return (
    <div className={styles.authPage}>
      <div className={styles.choiceContainer}>
        <h1 className={styles.title}>Criar Nova Conta</h1>
        <p className={styles.subtitle}>
          Escolha o tipo de conta que tem mais a ver com você.
        </p>

        {/* cartao de escolha dos usuarios ou colaboradores/organizador por causa do divaney*/}
        <div className={styles.choiceGrid}>
          <Link to="/register/form?type=user" className={styles.choiceCard}>
            <FiUser size={40} />
            <h2>Sou Usuário</h2>
            <p>Quero encontrar e participar de eventos na minha região.</p>
          </Link>

          <Link
            to="/register/form?type=collaborator"
            className={styles.choiceCard}
          >
            <FiBriefcase size={40} />
            <h2>Sou Organizador</h2>
            <p>Quero criar e divulgar meus próprios eventos.</p>
          </Link>
        </div>

        <p className={styles.redirectText}>
          Já tem conta? <Link to="/login">Faça login</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterChoicePage;
