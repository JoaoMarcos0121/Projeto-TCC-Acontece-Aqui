import React, { useState, useEffect } from "react";
import styles from "./HomePage.module.css";
import ParallaxSection from "../../components/ParallaxSection/ParallaxSection";
import Button from "../../components/Button/Button";
import EventCard from "../../components/EventCard/EventCard";
import AgendaSection from "../../components/AgendaSection/AgendaSection";
import EventModal from "../../components/EventModal/EventModal";

// Importa a funcao especifica para buscar eventos em destaque
import { getFeaturedEvents } from "../../services/apiService";

// swiper para o Carrossel
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleShowDetails = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  useEffect(() => {
    const fetchFeaturedEvents = async () => {
      try {
        setIsLoading(true);
        const data = await getFeaturedEvents();
        setFeaturedEvents(Array.isArray(data) ? data : []);
      } catch (error) {
        setError(error.message || error);
        console.error("Falha ao buscar o evento em destaque: ", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeaturedEvents();
  }, []);

  const renderCarouselConten = () => {
    if (isLoading) {
      return (
        <p className={styles.infoText}>Carregando eventos em destaque...</p>
      );
    }
    if (error) {
      return (
        <p className={styles.errorText}>
          Erro ao carregar os destaques: {error}
        </p>
      );
    }
    if (featuredEvents.length === 0) {
      return (
        <p className={styles.infoText}>Nenhum evento em destaque no momento</p>
      );
    }

    return (
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop={featuredEvents.length >= 3}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className={styles.swiperContainer}
      >
        {featuredEvents.filter(Boolean).map((event) => (
          <SwiperSlide key={event.id_evento}>
            <EventCard
              event={event}
              onShowDetails={() => handleShowDetails(event)}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    );
  };

  return (
    <div>
      {/* Banner principal */}
      <ParallaxSection imageUrl="https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg">
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Descubra. Participe. Viva.</h1>
          <p className={styles.heroSubtitle}>
            Os melhores shows, teatros e eventos da sua região estão no Acontece
            Aqui.
          </p>
          <Link to="/eventos">
            <Button variant="secondary">Explorar Eventos</Button>
          </Link>
        </div>
      </ParallaxSection>
      {/* Agenda Max 15 */}
      <AgendaSection />

      {/* Section Destaques */}
      <ParallaxSection imageUrl="https://images.pexels.com/photos/919734/pexels-photo-919734.jpeg">
        <section className={styles.carouselSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Eventos em Destaques</h2>
            {renderCarouselConten()}
          </div>
        </section>
      </ParallaxSection>

      {isModalOpen && (
        <EventModal event={selectedEvent} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default HomePage;
