import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import styles from "./ContactPage.module.css";
import Button from "../../components/Button/Button";
import { FiSend } from "react-icons/fi";

const ContactPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    // vamos manter a simulação, back aparatentemente esta ok
    console.log("Dados do formulário de contato:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simula envio

    toast.success("Mensagem enviada com sucesso! Retornaremos em breve.");
    reset(); // Limpa o formulario
  };

  return (
    <div className={styles.contactPage}>
      <div className="container">
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Fale Conosco</h1>
          <p className={styles.subtitle}>
            Tem alguma dúvida ou sugestão? Preencha o formulário ou consulte
            nossas perguntas frequentes.
          </p>
        </div>

        <div className={styles.mainGrid}>
          {/* Coluna do Formulario */}
          <div className={styles.formContainer}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Seu Nome</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Nome completo"
                  {...register("name", { required: "O nome é obrigatório." })}
                />
                {errors.name && (
                  <p className={styles.errorMessage}>{errors.name.message}</p>
                )}
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Seu E-mail</label>
                <input
                  type="email"
                  id="email"
                  placeholder="seu@email.com"
                  {...register("email", {
                    required: "O e-mail é obrigatório.",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Formato de e-mail inválido.",
                    },
                  })}
                />
                {errors.email && (
                  <p className={styles.errorMessage}>{errors.email.message}</p>
                )}
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message">Sua Mensagem</label>
                <textarea
                  id="message"
                  rows="7"
                  placeholder="Escreva sua dúvida ou sugestão aqui..."
                  {...register("message", {
                    required: "A mensagem é obrigatória.",
                    minLength: {
                      value: 10,
                      message: "Escreva pelo menos 10 caracteres.",
                    },
                  })}
                ></textarea>
                {errors.message && (
                  <p className={styles.errorMessage}>
                    {errors.message.message}
                  </p>
                )}
              </div>
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    <FiSend /> Enviar Mensagem
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Coluna do FAQ */}
          <div className={styles.faqContainer}>
            <h3 className={styles.faqTitle}>Perguntas Frequentes</h3>
            <div className={styles.faqItem}>
              <details>
                <summary>Como posso cadastrar um evento?</summary>
                <p>
                  Para cadastrar um evento, você precisa de uma conta do tipo
                  "Organizador". Após o login, você terá acesso ao painel de
                  criação e gerenciamento de eventos.
                </p>
              </details>
            </div>
            <div className={styles.faqItem}>
              <details>
                <summary>
                  É cobrada alguma taxa para divulgar um evento?
                </summary>
                <p>
                  A divulgação básica de eventos na plataforma é gratuita!
                  Ofereceremos pacotes de impulsionamento opcionais para
                  organizador que desejarem maior destaque.
                </p>
              </details>
            </div>
            <div className={styles.faqItem}>
              <details>
                <summary>Como funciona a compra de ingressos?</summary>
                <p>
                  A compra de ingressos (quando aplicável) será responsabilidade
                  do próprio organizador. O Acontece Aqui não é responsável por
                  nenhuma transação entre usuários e organizador.
                </p>
              </details>
            </div>
            <div className={styles.faqItem}>
              <details>
                <summary>Posso editar um evento depois de publicado?</summary>
                <p>
                  Sim! Organizador podem editar informações como data, hora,
                  local e descrição de seus eventos a qualquer momento através
                  do seu painel de controle.
                </p>
              </details>
            </div>
            <div className={styles.faqItem}>
              <details>
                <summary>
                  Que tipos de eventos encontro no Acontece Aqui?
                </summary>
                <p>
                  Nossa plataforma visa abranger uma vasta gama de atividades,
                  incluindo shows, peças de teatro, festivais, feiras locais,
                  workshops, palestras e muito mais!
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
