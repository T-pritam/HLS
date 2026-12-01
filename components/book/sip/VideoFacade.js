'use client';

import { useState } from 'react';

/**
 * Click-to-load YouTube: a thumbnail and a play button until tapped, so
 * YouTube's player (about 1 MB of script) never loads with the page.
 */
export default function VideoFacade({ id, title }) {
  const [play, setPlay] = useState(false);

  if (play) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlay(true)}
      className="group relative block aspect-video w-full overflow-hidden rounded-lg bg-hls-navy"
      aria-label={`Play video: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnail, sized by the box */}
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        width="480"
        height="360"
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <svg width="68" height="48" viewBox="0 0 68 48" aria-hidden="true">
          <path d="M66.5 7.7a8.5 8.5 0 00-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 00-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 006 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 006-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#FF0000" />
          <path d="M45 24L27 14v20z" fill="#fff" />
        </svg>
      </span>
    </button>
  );
}
