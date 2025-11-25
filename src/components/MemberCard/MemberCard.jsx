import React from "react";
import styles from "./MemberCard.module.css";
import { FiGithub, FiLink, FiLinkedin } from "react-icons/fi";

const MemberCard = ({ name, role, imageUrl, githubUrl, linkedinUrl }) => {
  return (
    <article className={styles.card}>
      <img
        src={imageUrl}
        alt={`Foto de ${name}`}
        className={styles.memberImage}
      />
      <div className={styles.cardContent}>
        <h3 className={styles.memberName}>{name}</h3>
        <p className={styles.memberRole}>{role}</p>
        <div className={styles.socialLinks}>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Github de ${name}`}
          >
            <FiGithub />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn de ${name}`}
          >
            <FiLinkedin />
          </a>
        </div>
      </div>
    </article>
  );
};

export default MemberCard;
