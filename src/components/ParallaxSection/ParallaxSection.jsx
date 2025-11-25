import React from "react";
import styles from "./ParallaxSection.module.css";

const ParallaxSection = ({ imageUrl, children }) => {
  return (
    <section
      className={styles.parallax}
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className={styles.overlay}></div>
      <div className={styles.content}>{children}</div>
    </section>
  );
};

export default ParallaxSection;
