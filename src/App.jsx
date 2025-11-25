import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
// Layouts
import MainLayout from "./layouts/MainLayout/MainLayout";
import DashboardLayout from "./pages/DashboardLayout/DashboardLayout";
// Paginas Principais
import HomePage from "./pages/HomePage/HomePage";
import TeamPage from "./pages/TeamPage/TeamPage";
import EventPage from "./pages/EventPage/EventPage";
import ContactPage from "./pages/ContactPage/ContactPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterChoicePage from "./pages/RegisterChoicePage/RegisterChoicePage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
// Paginas do Dashboard
import DashboardHome from "./pages/DashboardHome/DashboardHome";
import ManageEvents from "./pages/ManageEvents/ManageEvents";
import CreateEvent from "./pages/CreateEvent/CreateEvent";
import EditEventPage from "./pages/EditEventPage/EditEventPage";
import DashboardProfile from "./pages/DashboardProfile/DashboardProfile";
import StatsPage from "./pages/StatsPage/StatsPage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/equipe" element={<TeamPage />} />
        <Route path="/eventos" element={<EventPage />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterChoicePage />} />
        <Route path="/register/form" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/organizador" element={<DashboardLayout />}>
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="meus-eventos" element={<ManageEvents />} />
          <Route path="criar-evento" element={<CreateEvent />} />
          <Route path="estatisticas" element={<StatsPage />} />
          <Route path="editar-evento/:eventId" element={<EditEventPage />} />
          <Route path="perfil" element={<DashboardProfile />} />
        </Route>
      </Route>
    </Routes>
  );
}
export default App;
