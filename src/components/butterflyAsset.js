import { useEffect, useState } from 'react';

export const butterflySource = `${import.meta.env?.BASE_URL ?? './'}media/butterfly-light.png`;
const fallback = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 192"><g fill="#BF8480" stroke="#43151C" stroke-width="5"><path d="M126 96C90 0 5 15 20 70Q30 110 115 106C20 90 45 185 96 155Z"/><path d="M130 96C166 0 251 15 236 70Q226 110 141 106C236 90 211 185 160 155Z"/></g><path d="M128 60V145M128 65L115 43M128 65L141 43" stroke="#43151C" stroke-width="7" stroke-linecap="round"/></svg>')}`;
let pending;
let decodedSource;

export function prepareButterfly() {
  if (!pending) pending = new Promise(resolve => {
    const image = new Image();
    let finished = false;
    const finish = source => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      decodedSource = source;
      resolve(source);
    };
    // A failed or stalled download must never leave the interactive butterfly invisible.
    const timeout = setTimeout(() => finish(fallback), 8000);
    image.onload = async () => {
      try { await image.decode?.(); } catch { /* onload already confirmed the image */ }
      finish(butterflySource);
    };
    image.onerror = () => finish(fallback);
    image.src = butterflySource;
  });
  return pending;
}

export function useButterflyAsset() {
  const [source, setSource] = useState(decodedSource);
  useEffect(() => {
    let active = true;
    prepareButterfly().then(value => { if (active) setSource(value); });
    return () => { active = false; };
  }, []);
  return source;
}
