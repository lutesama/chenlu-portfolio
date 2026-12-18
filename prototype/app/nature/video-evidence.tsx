"use client";

import { useState } from "react";
import styles from "./nature.module.css";

export function VideoEvidence({ src, poster, title, loadLabel }: { src: string; poster: string; title: string; loadLabel: string }) {
  const [loaded, setLoaded] = useState(false);
  return loaded ? (
    <iframe src={`${src}&autoplay=0`} title={title} ref={node => { node?.focus(); }} tabIndex={0} scrolling="no" allowFullScreen />
  ) : (
    <button type="button" className={styles.videoTrigger} data-video-trigger onClick={() => setLoaded(true)} aria-label={`${loadLabel}: ${title}`}>
      <img src={poster} alt="" loading="lazy" decoding="async" />
      <span className={styles.videoPlay} aria-hidden="true">▶</span>
    </button>
  );
}
