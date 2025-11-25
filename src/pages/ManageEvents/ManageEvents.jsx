import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./ManageEventsPage.module.css";
import { useAuth } from "../../contexts/AuthContext";
import { getOrganizerEvents, deleteEvent } from "../../services/apiService";
import Button from "../../components/Button/Button";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import toast from "react-hot-toast";
// se ta funcionando nao mexe, fe em Deus

const ManageEventsPage = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEvents = async () => {
    if (!user) return;
    try {
      setIsLoading(true);
      const data = await getOrganizerEvents(user.id_usuario);
      setEvents(data);
    } catch (error) {
      toast.error("Erro ao buscar seus eventos.", error);
    } finally {
      setIsLoading(false);
    }
  };
  // esta funciondo entao ok
  useEffect(() => {
    fetchEvents();
  }, [user]);

  const handleDelete = async (eventId) => {
    if (
      window.confirm(
        "Tem certeza que deseja excluir este evento? Esta ação não pode ser desfeita."
      )
    ) {
      try {
        const response = await deleteEvent(eventId);
        toast.success(response.message);
        fetchEvents(); // Atualiza a lista de eventos apAs a excluir
      } catch (error) {
        toast.error(error.message);
      }
    }
  };

  if (isLoading) {
    return <p>Carregando seus eventos...</p>;
  }

  return (
    <div className={styles.managePage}>
      <div className={styles.header}>
        <h1>Meus Eventos</h1>
        <Link to="/organizador/criar-evento">
          <Button variant="primary">
            <FiPlus /> Criar Novo Evento
          </Button>
        </Link>
      </div>

      {events.length === 0 ? (
        <p>Você ainda não criou nenhum evento.</p>
      ) : (
        <table className={styles.eventsTable}>
          <thead>
            <tr>
              <th>Título</th>
              <th>Data do Evento</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id_evento}>
                <td>{event.titulo}</td>
                <td>
                  {new Date(event.data_evento).toLocaleDateString("pt-BR")}
                </td>
                <td className={styles.actions}>
                  <Link to={`/organizador/editar-evento/${event.id_evento}`}>
                    <Button variant="outline">
                      <FiEdit /> Editar
                    </Button>
                  </Link>
                  <Button
                    variant="secondary"
                    onClick={() => handleDelete(event.id_evento)}
                  >
                    <FiTrash2 /> Excluir
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageEventsPage;
