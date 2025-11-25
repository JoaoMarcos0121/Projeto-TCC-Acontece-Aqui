import React from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "../../components/DashboardSidebar/DashboardSidebar";
import styles from "./DashboardLayout.module.css";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";

// finalizado o layout do painel
const DashboardLayout = () => {
  return (
    <div className={styles.dashboardLayout}>
      <DashboardSidebar />
      
      <div className={styles.mainWrapper}>
        <DashboardHeader />
        <main className={styles.dashboardContent}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
