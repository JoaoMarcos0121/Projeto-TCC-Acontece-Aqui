import React from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import styles from "../LoginPage/LoginPage.module.css";
import Button from "../../components/Button/Button";
import { registerUser } from "../../services/apiService";

const RegisterPage = () => {
  // Pega o tipo de conta da URL (?type=user ou ?type=collaborator)
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const accountType = searchParams.get("type");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    const finalData = { ...data, accountType };
    try {
      const response = await registerUser(finalData);
      toast.success(response.message || "Cadastro realizado com sucesso!");
      navigate("/login");
    } catch (error) {
      toast.error(error.message || "Falha ao realizar o cadastro.");
      console.error("Erro no cadastro:", error);
    }
  };

  if (accountType !== "user" && accountType !== "collaborator") {
    navigate("/register");
    return null;
  }

  const isCollaborator = accountType === "collaborator";

  return (
    <div className={styles.authPage}>
      <div className={styles.authContainer}>
        <h1 className={styles.title}>
          Cadastro de {isCollaborator ? "Organizador" : "Usuário"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Campo dos dois usuarios */}
          <div className={styles.formGroup}>
            <label>Nome Completo</label>
            <input
              placeholder="Digite seu nome"
              {...register("name", { required: "O nome é obrigatório." })}
            />
            {errors.name && (
              <p className={styles.errorMessage}>{errors.name.message}</p>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>E-mail</label>
            <input
              type="email"
              placeholder="seu@email.com"
              {...register("email", { required: "O e-mail é obrigatório." })}
            />
            {errors.email && (
              <p className={styles.errorMessage}>{errors.email.message}</p>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Senha</label>
            <input
              type="password"
              placeholder="Mínimo 6 caracteres"
              {...register("password", {
                required: "A senha é obrigatória.",
                minLength: {
                  value: 6,
                  message: "A senha deve ter no mínimo 6 caracteres.",
                },
              })}
            />
            {errors.password && (
              <p className={styles.errorMessage}>{errors.password.message}</p>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Data de Nascimento</label>
            <input type="date" {...register("birthDate")} />
          </div>

          <div className={styles.formGroup}>
            <label>Sexo</label>
            <select {...register("gender")}>
              <option value="nao_informado">Prefiro não informar</option>
              <option value="masculino">Masculino</option>
              <option value="feminino">Feminino</option>
              <option value="outro">Outro</option>
            </select>
          </div>

          {/* Campo somente do organizador */}
          {/* Este bloco so aparece se isCollaborator for 'true' */}
          {isCollaborator && (
            <>
              <div className={styles.formGroup}>
                <label>CNPJ/MEI</label>
                <input
                  placeholder="Digite seu CNPJ ou MEI"
                  {...register("cnpj", {
                    required: "O CNPJ/MEI é obrigatório.",
                  })}
                />
                {errors.cnpj && (
                  <p className={styles.errorMessage}>{errors.cnpj.message}</p>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Telefone</label>
                <input
                  type="tel"
                  placeholder=" (13) 99999-8888"
                  {...register("phone")}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Endereço</label>
                <input
                  placeholder="Ex: Rua dos Eventos, 123, Itanhaém"
                  {...register("address")}
                />
              </div>
            </>
          )}

          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Cadastrando..." : "Finalizar Cadastro"}
          </Button>
        </form>

        <p className={styles.redirectText}>
          <Link to="/register">Voltar para a escolha</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
