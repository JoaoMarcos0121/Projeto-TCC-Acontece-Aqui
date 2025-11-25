import React, { useState } from "react";
import styles from "./EventModal.module.css";
import { FiX, FiCalendar, FiMapPin, FiUser } from "react-icons/fi";
import { useAuth } from "../../contexts/AuthContext";
import { postReview } from "../../services/apiService";
import toast from "react-hot-toast";
import Button from "../Button/Button";
import { FaStar, FaRegStar } from "react-icons/fa";

// Componente de Input de estrelas
const StarRatingInput = ({ rating, setRating }) => {
  return (
    <div className={styles.starInput}>
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <label key={ratingValue}>
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              onClick={() => setRating(ratingValue)}
            />
            {ratingValue <= rating ? <FaStar /> : <FaRegStar />}
          </label>
        );
      })}
    </div>
  );
};

const EventModal = ({ event, onClose }) => {
  if (!event) return null;

  const { isAuthenticated, user } = useAuth();
  const [userRating, setUserRating] = useState(0);

  // Função para formatar data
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

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (userRating === 0) {
      toast.error("Por favor, selecione uma nota (de 1 a 5 estrelas).");
      return;
    }
    try {
      const reviewData = {
        id_evento: event.id_evento,
        nota: userRating,
      };
      // Passa o ID do usuario logado do contexto
      const response = await postReview(reviewData, user.id_usuario);
      toast.success(response.message);
      onClose(); // Fecha o modal apos o sucesso
    } catch (error) {
      toast.error(error.message || "Erro ao enviar avaliação.");
    }
  };

  const dataFormatada = event.data_formatada || formatarData(event.data_evento);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    // Card que aparece ao clicar em ver mais
    <div className={styles.modalBackdrop} onClick={handleBackdropClick}>
      <div className={styles.modalContent}>
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Fechar modal"
        >
          <FiX />
        </button>

        {event.imagem_url ? (
          <img
            src={event.imagem_url}
            alt={`Imagem de ${event.titulo || "Evento"}`}
            className={styles.modalImage}
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            Nenhuma imagem disponível.
          </div>
        )}

        <h2 className={styles.modalTitle}>
          {event.titulo || "Título não disponível"}
        </h2>

        <div className={styles.modalDescription}>
          <h3>Descrição</h3>
          <p>{event.descricao || "Nenhuma descrição fornecida."}</p>
        </div>

        <div className={styles.modalInfo}>
          <p>
            <FiCalendar /> <strong>Data: </strong>
            {dataFormatada}
          </p>
          <p>
            <FiMapPin /> <strong>Local: </strong>
            {event.local_evento || "Não informado"}
          </p>
          <p>
            <FiUser /> <strong>Organizador: </strong>
            {event.organizador_nome || "Não informado"}
          </p>
        </div>
        {isAuthenticated && (
          <form className={styles.reviewForm} onSubmit={handleSubmitReview}>
            <h3 className={styles.reviewTitle}>Deixe sua avaliação</h3>
            <p>Selecione sua nota:</p>
            <StarRatingInput rating={userRating} setRating={setUserRating} />
            <Button type="submit" className={styles.submitReviewButton}>
              Enviar Avaliação
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EventModal;
