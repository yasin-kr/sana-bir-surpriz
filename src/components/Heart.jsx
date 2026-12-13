import { useId } from 'react';

export default function Heart({ progress = 0 }) {
  const clipId = useId();
  const shape = 'M16 27S4 19.5 4 11.5C4 5 12 3 16 9c4-6 12-4 12 2.5C28 19.5 16 27 16 27Z';
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs><clipPath id={clipId}><path d={shape} /></clipPath></defs>
      <circle cx="16" cy="16" r={progress * 15} fill="#77282F" clipPath={`url(#${clipId})`} />
      <path d={shape} stroke="currentColor" strokeWidth="0.8" strokeLinejoin="round" />
    </svg>
  );
}
