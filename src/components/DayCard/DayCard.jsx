import React from "react";
import styles from "./DayCard.module.css";

const DayCard = ({ dayOfMonth, dayOfWeek, hasEvent }) => {
  return (
    // condicional se houver um evento
    <div className={`${styles.card} ${hasEvent ? styles.hasEvent : ""}`}>
      {/* O ponto roxo que indica um evento */}
      {hasEvent && <div className={styles.eventDot}></div>}

      <span className={styles.dayOfMonth}>{dayOfMonth}</span>
      <span className={styles.dayOfWeek}>{dayOfWeek}</span>
    </div>
  );
};

export default DayCard;
