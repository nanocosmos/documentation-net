import React from 'react';
import styles from './VideoCard.module.css';

/** YouTube video id from a watch / youtu.be / embed / shorts URL. */
export function youTubeId(url) {
  const m = String(url || '').match(/(?:v=|youtu\.be\/|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

/** Thumbnail card that opens a video in a new tab (prototype .video-card). */
export default function VideoCard({title, url}) {
  const id = youTubeId(url);
  return (
    <a
      className={styles.card}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch video: ${title}`}>
      <span className={styles.thumb}>
        {id && <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />}
        <span className={styles.play} aria-hidden="true" />
      </span>
      <span className={styles.meta}>
        <span className={styles.kicker}>Video</span>
        <span className={styles.title}>{title}</span>
      </span>
    </a>
  );
}
