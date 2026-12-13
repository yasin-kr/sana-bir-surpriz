import { useEffect, useRef, useState } from 'react';
import './WelcomeGate.css';

export default function WelcomeGate({ onEnter }) {
  const [opening, setOpening] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      if (preference.matches) videoRef.current?.pause();
      else videoRef.current?.play().catch(() => {});
    };
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!opening) return;
    const timer = setTimeout(onEnter,
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1900);
    return () => clearTimeout(timer);
  }, [opening, onEnter]);

  return (
    <section className={`welcome-gate${opening ? ' is-opening' : ''}`} aria-label="Sahildeki sürpriz kapısı">
      <video className="seaside-film" ref={videoRef} muted loop playsInline preload="auto" poster="/media/seaside-poster.jpg" aria-hidden="true">
        <source src={`${import.meta.env.BASE_URL}media/seaside-birds.mp4`} type="video/mp4" />
      </video>
      <div className="seaside-tint" />
      <div className="gate-scene">
        <div className="gate-frame">
          <div className="doorway-dark" aria-hidden="true" />
          <img className="door-stone-frame" src={`${import.meta.env.BASE_URL}media/real-oak-door.png`} alt="" aria-hidden="true" />
          <div className="gate-leaf gate-left" aria-hidden="true" />
          <div className="gate-leaf gate-right" aria-hidden="true" />
      <button className="gate-unlock" onClick={() => setOpening(true)} disabled={opening} aria-label="Kapıyı aç">
        <svg className="heart-lock" viewBox="0 0 100 112" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="lock-gold" x1="10" y1="20" x2="85" y2="105" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff3c6" /><stop offset=".45" stopColor="#d2a15d" /><stop offset="1" stopColor="#8c5b32" />
            </linearGradient>
          </defs>
          <path className="lock-shackle" d="M33 48V29a17 17 0 0 1 34 0v19" stroke="url(#lock-gold)" strokeWidth="8" />
          <path d="M50 103S9 78 9 55C9 34 36 29 50 47c14-18 41-13 41 8 0 23-41 48-41 48Z" fill="url(#lock-gold)" stroke="#f6dab0" strokeWidth="1.2" />
          <path d="M50 96S16 74 16 55c0-14 21-19 34 0 13-19 34-14 34 0 0 19-34 41-34 41Z" stroke="#77452d" strokeOpacity=".4" />
          <circle cx="50" cy="65" r="5" fill="#503528" /><path d="m48 68-2 12h8l-2-12" fill="#503528" />
        </svg>
        <span>Kapıyı aç</span>
      </button>
        </div>
      </div>
      <p className="gate-caption" aria-hidden="true">senin için, küçük bir dünya</p>
    </section>
  );
}
