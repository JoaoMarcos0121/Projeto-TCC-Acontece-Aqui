
import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import styles from './StarRating.module.css';

const StarRating = ({ rating, count }) => {
  const stars = [];
  const roundedRating = Math.round(rating * 2) / 2; // Arredonda

  for (let i = 1; i <= 5; i++) {
    if (i <= roundedRating) {
      stars.push(<FaStar key={i} />);
    } else if (i - 0.5 === roundedRating) {
      stars.push(<FaStarHalfAlt key={i} />);
    } else {
      stars.push(<FaRegStar key={i} />);
    }
  }

  return (
    <div className={styles.starDisplay}>
      <span className={styles.stars}>{stars}</span>
      {count > 0 && <span className={styles.count}>({count})</span>}
    </div>
  );
};

export default StarRating;