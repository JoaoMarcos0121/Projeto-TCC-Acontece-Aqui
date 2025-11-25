import React, { useRef, useState, useEffect, } from "react";
import styles from "./AgendaSection.module.css";
import DayCard from "../DayCard/DayCard";
import { FiCalendar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { getEventDates } from "../../services/apiService";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

function generateNextDays(numberOfDays, eventDates = []) {
  const days = [];
  const today = new Date();
  const weekdays = [
    "Domingo",
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
  ];

  for (let i = 0; i < numberOfDays; i++) {
    const currentDate = new Date(today);
    currentDate.setDate(today.getDate() + i);

    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;

    days.push({
      id: i,
      dayOfMonth: day,
      dayOfWeek: weekdays[currentDate.getDay()],
      hasEvent: eventDates.includes(formattedDate),
    });
  }
  return days;
}

const AgendaSection = () => {
  const swiperRef = useRef(null);
  const [agendaDays, setAgendaDays] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAgenda = async () => {
      try {
        setIsLoading(true);
        const fetchedEventDates = await getEventDates();
        const daysData = generateNextDays(15, fetchedEventDates);
        setAgendaDays(daysData);
      } catch (error) {
        console.error("Erro ao buscar datas dos eventos:", error);
        const daysData = generateNextDays(15);
        setAgendaDays(daysData);
      } finally {
        setIsLoading(false);
      }
    };
    initializeAgenda();
  }, []);

  const handlePrevClick = () => {
    if (swiperRef.current) swiperRef.current.slidePrev();
  };

  const handleNextClick = () => {
    if (swiperRef.current) swiperRef.current.slideNext();
  };

  return (
    <section className={styles.agendaSection}>
      <div className="container">
        <h2 className={styles.sectionTitle}>
          <span>Agenda {new Date().getFullYear()}</span> -
          <p>{new Date().toLocaleString("pt-BR", { month: "long" })}</p>
        </h2>

        <div className={styles.carouselContainer}>
          <button
            className={styles.swiperButtonPrev}
            onClick={handlePrevClick}
            aria-label="Slide anterior"
          >
            <FiChevronLeft />
          </button>
          <button
            className={styles.swiperButtonNext}
            onClick={handleNextClick}
            aria-label="Próximo slide"
          >
            <FiChevronRight />
          </button>
          {isLoading ? (
            <p className={styles.loadingText}>Carregando agenda...</p>
          ) : (
            <Swiper
              modules={[Navigation]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              spaceBetween={15}
              slidesPerView={3}
              breakpoints={{
                640: { slidesPerView: 5 },
                768: { slidesPerView: 7 },
                1024: { slidesPerView: 9 },
              }}
            >
              {agendaDays.map((day) => (
                <SwiperSlide key={day.id}>
                  <DayCard {...day} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
        <blockquote className={styles.agendaDescription}>
          Os dias marcados indicam que há um ou mais eventos acontecendo.
        </blockquote>
      </div>
    </section>
  );
};

export default AgendaSection;
