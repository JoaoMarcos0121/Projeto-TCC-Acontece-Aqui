import React, { useState, useEffect } from "react";
import styles from "./EventPage.module.css";
import EventCard from "../../components/EventCard/EventCard";
import { getAllEvents } from "../../services/apiService";
import EventModal from "../../components/EventModal/EventModal";

// lista com os filtros por categoria
const categories = ["TODOS", "SHOW", "TEATRO", "TECNOLOGIA" , "CULTURAIS" , "MUSICAIS" , "RELIGIOSOS" , "ESPORTIVOS" , "CORPORATIVOS" , "EDUCACIONAIS" , "BENEFICENTES" , "GASTRONOMICOS" , "AO AR LIVRE"];

const EventPage = () => {
  const [allEvents, setAllEvents] = useState([]); // lista com todos os eventos
  const [filteredEvents, setFilteredEvents] = useState([]); // lista que e exibida
  const [activeCategory, setActiveCategory] = useState("TODOS");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleShowDetails = (event) => {
    setSelectedEvent(event); // Guarda os dados do evento clicado
    setIsModalOpen(true); // Define que o modal deve abrir
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null); // Limpa os dados do evento selecionado
  };

  // busca todos os eventos da api qnd a pagina carregar
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setIsLoading(true);
        const data = await getAllEvents(); //busca todos os eventos do backend
        setAllEvents(data);
        setFilteredEvents(data); // mostra todos de inicio
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvents();
  }, []);

  //efeito para filtar os eventods quando a categoria mudar
  useEffect(() => {
    if (activeCategory === "TODOS") {
      setFilteredEvents(allEvents);
    } else {
      const filtered = allEvents.filter(
        (event) => event.categoria === activeCategory
      );
      setFilteredEvents(filtered);
    }
  }, [activeCategory, allEvents]);

  return (
    <>
      <div className={styles.eventosPage}>
        <div className="container">
          <div className={styles.headerSection}>
            <h1 className={styles.title}>Explore os Eventos</h1>
            <p className={styles.subtitle}>
              Filtre por categoria e encontre a experiência perfeita para você.
            </p>
          </div>

          {/* Barra de Filtros */}
          <div className={styles.filterBar}>
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? styles.activeFilter
                    : styles.filterButton
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid Eventos */}
          {isLoading && (
            <p className={styles.infoText}>Carregando eventos...</p>
          )}
          {error && (
            <p className={styles.errorText}>
              Erro ao carregar eventos: {error}
            </p>
          )}
          {!isLoading && !error && filteredEvents.length === 0 && (
            <p className={styles.infoText}>
              Nenhum evento encontrado para esta categoria.
            </p>
          )}
          {!isLoading && !error && (
            <div className={styles.eventsGrid}>
              {filteredEvents.filter(Boolean).map((event) => (
                <EventCard
                  key={event.id_evento}
                  event={event}
                  onShowDetails={() => handleShowDetails(event)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      {isModalOpen && (
        <EventModal event={selectedEvent} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default EventPage;