import React from "react";
// se estiver acusando erro e so remover o useNavgate ou deixa ele ai mesmo
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";
import { FiLogIn } from "react-icons/fi";
import styles from "./LoginPage.module.css";
import Button from "../../components/Button/Button";
import { useAuth } from "../../contexts/AuthContext";
// import { loginUser } from "../../services/apiService";
// por algum motivo divino o login esta funcionando, fe em god

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const { login } = useAuth(); // Pega a funcao de login do contexto
  const onSubmit = async (data) => {
    await login(data);
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.authContainer}>
        <h1 className={styles.title}>Acessar Conta</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGroup}>
            <label htmlFor="email">E-mail</label>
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
            <label htmlFor="password">Senha</label>
            <input
              type="password"
              placeholder="Sua senha"
              {...register("password", {
                required: "A senha é obrigatória.",
              })}
            />
            {errors.password && (
              <p className={styles.errorMessage}>{errors.password.message}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className={styles.btnteste}
          >
            {isSubmitting ? (
              "Entrando..."
            ) : (
              <>
                <FiLogIn /> Entrar
              </>
            )}
          </Button>
        </form>

        <p className={styles.redirectText}>
          Não tem conta? <Link to="/register">Crie uma agora</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
