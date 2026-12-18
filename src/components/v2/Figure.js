import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './Figure.module.css';

/**
 * Bordered image with an optional caption (prototype .md-figure).
 * dark: the image is made for a dark background (white text/logos), shown on navy.
 */
export default function Figure({src, alt = '', caption, dark = false}) {
  const isPath = typeof src === 'string' && src.startsWith('/') && !src.startsWith('//');
  const resolved = useBaseUrl(isPath ? src : '/');
  return (
    <figure className={clsx(styles.figure, dark && styles.onDark)}>
      <img src={isPath ? resolved : src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
