import React from 'react';
import styles from './Verify.module.css';

/** Open-question marker for the product team. Only inserted in review builds. */
export default function Verify({children}) {
  return (
    <span className={styles.verify}>
      <b>Open question · </b>
      {children}
    </span>
  );
}
