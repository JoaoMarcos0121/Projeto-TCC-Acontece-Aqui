import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../contexts/AuthContext";
import { getUserProfile, updateUserProfile } from "../../services/apiService";
import Button from "../../components/Button/Button";
import styles from "../LoginPage/LoginPage.module.css";
import toast from "react-hot-toast";

const DashboardProfile = () => {
  const { user, updateUserContext } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm();

  // buscar e preencher os dados do usuario ao carregar a pagina
  useEffect(() => {
    if (user?.id_usuario) {
      const fetchProfile = async () => {
        try {
          const profileData = await getUserProfile(user.id_usuario);
          // Formata a data para AAAA-MM-DD
          if (profileData.data_nascimento) {
            profileData.data_nascimento =
              profileData.data_nascimento.split("T")[0];
          }
          reset(profileData); // Preenche o formulario com os dados
        } catch (error) {
          toast.error("Erro ao carregar seu perfil.", error);
        }
      };
      fetchProfile();
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    const formData = new FormData();
    // Adiciona todos os dados do formulario ao FormData
    for (const key in data) {
      formData.append(key, data[key]);
    }
    // Adiciona o ID do usuario
    formData.append("id_usuario", user.id_usuario);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const response = await updateUserProfile(formData);
      toast.success(response.message || "Perfil atualizado!");
      // setUser((prev) => ({ ...prev, nome: data.nome }));
      updateUserContext(data);
    } catch (error) {
      toast.error(error.message || "Falha ao atualizar o perfil.");
    }
  };

  return (
    <div>
      <h1 className={styles.pageTitle}>Meu Perfil</h1>
      <p className={styles.subtitle}>
        Gerencie suas informações pessoais.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.authContainer}>
        {/* email e cnpj nao podem ser alterados, sao unicos e extremos */}
        <div className={styles.formGroup}>
          <label htmlFor="email">
            E-mail <span className={styles.span}>(não pode ser alterado)</span>
          </label>
          <input type="email" id="email" {...register("email")} disabled />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="cnpj_mei">
            CNPJ/MEI{" "}
            <span className={styles.span}>(não pode ser alterado)</span>
          </label>
          <input type="text" id="cnpj_mei" {...register("cnpj_mei")} disabled />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="nome">Nome Completo</label>
          <input
            id="nome"
            {...register("nome", { required: "O nome é obrigatório." })}
            disabled={isSubmitting}
          />
          {errors.nome && (
            <p className={styles.errorMessage}>{errors.nome.message}</p>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="telefone">Telefone</label>
          <input
            type="tel"
            id="telefone"
            placeholder="(13) 99999-8888"
            {...register("telefone")}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="endereco">Endereço</label>
          <input
            id="endereco"
            placeholder="Rua, Número, Bairro, Cidade"
            {...register("endereco")}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="data_nascimento">Data de Nascimento</label>
          <input
            type="date"
            id="data_nascimento"
            {...register("data_nascimento")}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="sexo">Sexo</label>
          <select id="sexo" {...register("sexo")} disabled={isSubmitting}>
            <option value="nao_informado">Prefiro não informar</option>
            <option value="masculino">Masculino</option>
            <option value="feminino">Feminino</option>
            <option value="outro">Outro</option>
          </select>
        </div>

        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? "Salvando..." : "Salvar Alterações"}
        </Button>
      </form>
    </div>
  );
};

export default DashboardProfile;
