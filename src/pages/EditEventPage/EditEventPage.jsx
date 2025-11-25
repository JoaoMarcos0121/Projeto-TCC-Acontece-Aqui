import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { getEventById, updateEvent } from "../../services/apiService";
import Button from "../../components/Button/Button";
import styles from "../LoginPage/LoginPage.module.css";
import toast from "react-hot-toast";

const EditEventPage = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();
  const [imagePreview, setImagePreview] = useState(null);
  const [isFormLocked, setIsFormLocked] = useState(false);
  const [currentImageUrl, setCurrentImageUrl] = useState(null);

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const eventData = await getEventById(eventId);

        // Formata a data para datetime-local
        if (eventData.data_evento) {
          const date = new Date(eventData.data_evento);
          const formattedDate = date.toISOString().slice(0, 16);
          eventData.data_evento = formattedDate;
        }

        setCurrentImageUrl(eventData.imagem_url);
        setImagePreview(eventData.imagem_url);
        reset(eventData);
      } catch (error) {
        toast.error("Não foi possível carregar os dados do evento.", error);
        navigate("/organizador/meus-eventos");
      }
    };
    fetchEventData();
  }, [eventId, reset, navigate]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    if (isSubmitting || isFormLocked) {
      return;
    }

    setIsFormLocked(true);

    try {
      const formData = new FormData();
      formData.append("id_evento", eventId);
      formData.append("titulo", data.titulo);
      formData.append("id_categoria", data.id_categoria);
      formData.append("data_evento", data.data_evento);
      formData.append("local_evento", data.local_evento);
      formData.append("descricao", data.descricao || "");

      // Mantem a imagem antiga se nao houver nova
      if (data.eventImage && data.eventImage.length > 0) {
        formData.append("eventImage", data.eventImage[0]);
      } else {
        formData.append("imagem_url_existente", currentImageUrl || "");
      }

      const response = await updateEvent(formData);
      toast.success(response.message || "Evento atualizado com sucesso!");

      setTimeout(() => {
        navigate("/organizador/meus-eventos", { replace: true });
      }, 500);
    } catch (error) {
      toast.error(error.message || "Falha ao atualizar o evento.");
      setIsFormLocked(false);
    }
  };

  return (
    <div>
      {/* Principal */}
      <h1 className={styles.pageTitle}>Editar Evento</h1>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.authContainer}>
        <div className={styles.formGroup}>
          <label>Título do Evento</label>
          <input
            placeholder="Ex: Festival de Rock de Verão"
            {...register("titulo", { required: "O título é obrigatório." })}
            disabled={isSubmitting || isFormLocked}
          />
          {errors.titulo && (
            <p className={styles.errorMessage}>{errors.titulo.message}</p>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Categoria</label>
          <select
            {...register("id_categoria", {
              required: "A categoria é obrigatória.",
            })}
            disabled={isSubmitting || isFormLocked}
          >
            <option value="">Selecione uma categoria</option>
            <option value="1">SHOW</option>
            <option value="2">TEATRO</option>
            <option value="3">TECNOLOGIA</option>
            <option value="4">CULTURAIS</option>
            <option value="5">MUSICAIS</option>
            <option value="6">RELIGIOSOS</option>
            <option value="7">ESPORTIVOS</option>
            <option value="8">CORPORATIVOS</option>
            <option value="9">EDUCACIONAIS</option>
            <option value="10">BENEFICENTES</option>
            <option value="11">GASTRONOMICOS</option>
            <option value="12">AO AR LIVRE</option>
          </select>
          {errors.id_categoria && (
            <p className={styles.errorMessage}>{errors.id_categoria.message}</p>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Data e Hora do Evento</label>
          <input
            type="datetime-local"
            {...register("data_evento", {
              required: "A data e hora são obrigatórias.",
            })}
            disabled={isSubmitting || isFormLocked}
          />
          {errors.data_evento && (
            <p className={styles.errorMessage}>{errors.data_evento.message}</p>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Endereço do Evento</label>
          <input
            placeholder="Rua do Evento, 123, Itanhaém"
            {...register("local_evento", {
              required: "O endereço é obrigatório.",
            })}
            disabled={isSubmitting || isFormLocked}
          />
          {errors.local_evento && (
            <p className={styles.errorMessage}>{errors.local_evento.message}</p>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Descrição</label>
          <textarea
            rows="5"
            placeholder="Descreva os detalhes do seu evento, como atrações, regras, etc."
            {...register("descricao")}
            disabled={isSubmitting || isFormLocked}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Imagem do Evento</label>
          <input
            type="file"
            accept="image/*"
            {...register("eventImage")}
            onChange={handleImageChange}
            disabled={isSubmitting || isFormLocked}
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview do evento"
              className={styles.imagePreview}
              style={{ maxWidth: "300px", marginTop: "10px" }}
            />
          )}
        </div>

        <Button type="submit" disabled={isSubmitting || isFormLocked}>
          {isSubmitting || isFormLocked ? "Salvando..." : "Salvar Alterações"}
        </Button>
      </form>
    </div>
  );
};

export default EditEventPage;
