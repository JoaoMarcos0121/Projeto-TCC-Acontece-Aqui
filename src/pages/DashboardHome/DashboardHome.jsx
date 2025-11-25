import React from "react";
import styles from "./DashboardHome.module.css";

const DashboardHome = () => {
  return (
    <div>
        <h1 className={styles.title}>
          Bem-vindo ao seu Painel Administrativo!
        </h1>
        <p className={styles.subTitle}>
          Aqui esta um manual de instruções sobre o painel do organizador
        </p>
        <div className={styles.dashboardCard}>
          <div className={styles.textWrapper}>Criar Eventos</div>
          <div className={styles.textInfo}>
            Aqui você poderá criar seus eventos preenchendo com todas as
            informações incluindo imagem, local e a data que ira acontecer o
            evento!
          </div>
        </div>

        <div className={styles.dashboardCard}>
          <div className={styles.textWrapper}>Meus Eventos</div>
          <div className={styles.textInfo}>
            Uma lista com todos os seus eventos criados, com a opção de{" "}
            <br></br>
            <span className={styles.span}>Editar e Excluir</span> seus eventos!
          </div>
        </div>

        <div className={styles.dashboardCard}>
          <div className={styles.textWrapper}>Estatisticas</div>
          <div className={styles.textInfo}>
            Estatisticas com um grafico dos seus eventos, suas avaliações e uma
            media de notas de todos os seus eventos!
          </div>
        </div>

        <div className={styles.dashboardCard}>
          <div className={styles.textWrapper}>Meu Perfil</div>
          <div className={styles.textInfo}>
            Lugar onde poderá alterar todas suas informações pessoais, com a
            exceção de <span className={styles.span}>EMAIL e CNPJ/MEI</span>
          </div>
        </div>
    </div>
  );
};
export default DashboardHome;
