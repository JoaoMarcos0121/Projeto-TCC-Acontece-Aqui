import React from "react";
import styles from "./EventCard.module.css";
import Button from "../Button/Button";
import StarRating from "../StarRating/StarRating";

const EventCard = ({ event, onShowDetails }) => {
  if (!event) {
    return null;
  }

  const formatarData = (dataEvento) => {
    if (!dataEvento) return "Data Indisponível";
    try {
      const data = new Date(dataEvento);
      return data.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Data Indisponível";
    }
  };

  const dataFormatada = event.data_formatada || formatarData(event.data_evento);
  // card que mostra nos destaques e na pag eventos
  return (
    <article className={styles.card}>
      {event.imagem_url ? (
        <img
          src={event.imagem_url}
          alt={`Imagem para ${event.titulo || "Evento"}`}
          className={styles.cardImage}
        />
      ) : (
        <div className={styles.imagePlaceholder}>Imagem Indisponível</div>
      )}
      {/* ja pegando as infos */}
      <div className={styles.cardContent}>
        <div className={styles.cardTextWrapper}>
          <span className={styles.cardCategory}>
            {event.categoria || "EVENTO"}
          </span>
          <h3 className={styles.cardTitle}>
            {event.titulo || "Título Indisponível"}
          </h3>
          <p className={styles.cardDate}>{dataFormatada}</p>
          <div className={styles.ratingWrapper}>
            <StarRating
              rating={event.average_rating}
              count={event.rating_count}
            />
          </div>
        </div>
        <Button onClick={() => onShowDetails && onShowDetails(event)}>
          Ver Mais
        </Button>
      </div>
    </article>
  );
};

export default EventCard;
