import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import styles from "./MainLayout.module.css";
import { Outlet } from "react-router-dom";
// pode deixar ou remover, ta usando outlet agr
const MainLayout = ({ children }) => {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.mainContent}><Outlet/></main>
      <Footer />
    </div>
  );
};

export default MainLayout;
