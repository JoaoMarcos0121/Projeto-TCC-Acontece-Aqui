import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import { FiInstagram, FiFacebook, FiTwitter } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerColumn}>
          <h3 className={styles.logoText}>Acontece Aqui</h3>
          <p>A sua plataforma para descobrir os melhores eventos da região.</p>
        </div>
        <div className={styles.footerColumn}>
          <h4 className={styles.footerTitle}>Links Úteis</h4>
          <Link to="/contato" className={styles.footerLink}>
            Perguntas Frequentes
          </Link>
          <Link to="/teatros" className={styles.footerLink}>
            Política de Privacidade
          </Link>
          <Link to="/eventos" className={styles.footerLink}>
            Termos de Serviço
          </Link>
        </div>
        {/* qr code removido daqui blz */}
        <div className={styles.footerColumn}>
          <h4 className={styles.footerTitle}>Redes Sociais</h4>
          <div className={styles.socialIcons}>
            <a href="#" className={styles.socialIcon}>
              <FiInstagram />
            </a>
            <a href="#" className={styles.socialIcon}>
              <FiFacebook />
            </a>
            <a href="#" className={styles.socialIcon}>
              <FiTwitter />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.footerCopyright}>
        <p>
          &copy; {new Date().getFullYear()} Acontece Aqui. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
