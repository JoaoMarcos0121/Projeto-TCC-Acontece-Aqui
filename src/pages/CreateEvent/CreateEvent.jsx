import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { createEvent } from '../../services/apiService';
import Button from '../../components/Button/Button';
import styles from '../LoginPage/LoginPage.module.css';
import toast from 'react-hot-toast';

const CreateEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }, // 'isSubmitting' e a chave confia
    reset,
  } = useForm();
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null);
    }
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append('id_colaborador', user.id_usuario);

    for (const key in data) {
      if (key !== 'eventImage') {
        formData.append(key, data[key]);
      }
    }

    if (data.eventImage && data.eventImage.length > 0) {
      formData.append('eventImage', data.eventImage[0]);
    }

    try {
      const response = await createEvent(formData);
      toast.success(response.message || 'Evento criado com sucesso!');
      reset();
      setImagePreview(null);
      navigate('/organizador/meus-eventos', { replace: true });
    } catch (error) {
      toast.error(error.message || 'Falha ao criar o evento.');
    }
    // O 'isSubmitting' voltará a ser 'false' automaticamente aqui
  };

  return (
    <div>
      <h1 className={styles.pageTitle}>Criar Novo Evento</h1>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.eventCreate}>
        <div className={styles.formGroup}>
          <label>Título do Evento</label>
          <input
            placeholder="Ex: Festival de Rock de Verão"
            {...register('titulo', { required: 'O título é obrigatório.' })}
            disabled={isSubmitting} // Desabilita durante o envio
          />
          {errors.titulo && <p className={styles.errorMessage}>{errors.titulo.message}</p>}
        </div>

        <div className={styles.formGroup}>
          <label>Categoria</label>
          <select
            {...register('id_categoria', { required: 'A categoria é obrigatória.' })}
            disabled={isSubmitting} // Desabilita durante o envio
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
          {errors.id_categoria && <p className={styles.errorMessage}>{errors.id_categoria.message}</p>}
        </div>

        <div className={styles.formGroup}>
          <label>Data e Hora do Evento</label>
          <input
            type="datetime-local" // datetime-local para data e hora
            {...register('data_evento', { required: 'A data e hora são obrigatórias.' })}
            disabled={isSubmitting} // Desabilita durante o envio
          />
          {errors.data_evento && <p className={styles.errorMessage}>{errors.data_evento.message}</p>}
        </div>

        <div className={styles.formGroup}>
          <label>Endereço do Evento</label>
          <input
            placeholder="Rua do Evento, 123, Itanhaém"
            {...register('local_evento', { required: 'O endereço é obrigatório.' })}
            disabled={isSubmitting} // Desabilita durante o envio
          />
          {errors.local_evento && <p className={styles.errorMessage}>{errors.local_evento.message}</p>}
        </div>

        <div className={styles.formGroup}>
          <label>Descrição</label>
          <textarea
            rows="5"
            placeholder="Descreva os detalhes do seu evento..."
            {...register('descricao')}
            disabled={isSubmitting} // Desabilita durante o envio
          />
        </div>

        <div className={styles.formGroup}>
          <label>Imagem do Evento</label>
          <input
            type="file"
            accept="image/*"
            {...register('eventImage')}
            onChange={handleImageChange}
            disabled={isSubmitting} // Desabilita durante o envio
          />
          {imagePreview && (
            <img src={imagePreview} alt="Preview do evento" className={styles.imagePreview}/>
          )}
        </div>

        {/* sim, outro isSubmitting e adivinha... */}
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Criando...' : 'Criar Evento'}
        </Button>
      </form>
    </div>
  );
};

export default CreateEvent;