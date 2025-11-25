import React from "react";
import styles from "./Button.module.css";

/**
 * Componente de botão reutilizável com o nosso estilo blz, aq serve para conseguir mudar o tipo do btn com as variantes abaixo
 * @param {object} props
 * @param {React.ReactNode} props.children - O conteúdo do botão (texto, ícone).
 * @param {function} props.onClick - Função a ser executada ao clicar.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - A variante de estilo do botão.
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] - O tipo do botão.
 * @param {boolean} [props.disabled=false] - Desabilita o botão.
 */
const Button = ({
  children,
  onClick,
  // se usar btn normal cai na primary, se quiser mudar tem q trocar para as 3 q aceita la em cima, mas nao aqui BELEZA?
  variant = "primary",
  type = "button",
  disabled = false,
}) => {
  // lista de classes CSS com base nas props
  const buttonClasses = `
    ${styles.btn}
    ${styles[variant]}
  `;

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
