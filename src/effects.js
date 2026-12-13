import { balloonPop } from './sound.js';
export const playPop = balloonPop;

export function confetti(balloon, main) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const origin = balloon.getBoundingClientRect();
  const stage = main.getBoundingClientRect();
  const colors = ['#BF8480', '#C8AD89', '#77282F', '#FAF0E5'];
  for (let index = 0; index < 27; index++) {
    const piece = document.createElement('i');
    const angle = index * Math.PI * 2 / 27;
    const distance = 45 + Math.random() * 115;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    piece.className = 'paper';
    piece.setAttribute('aria-hidden', 'true');
    piece.style.left = `${origin.left - stage.left + origin.width / 2}px`;
    piece.style.top = `${origin.top - stage.top + origin.height / 2}px`;
    piece.style.background = colors[index % colors.length];
    main.append(piece);
    const flight = piece.animate([
      { transform: 'translate(0,0)', opacity: 1 },
      { transform: `translate(${x}px,${y}px) rotate(170deg)`, opacity: 1, offset: .58 },
      { transform: `translate(${x * 1.2}px,${y + 92}px) rotate(290deg)`, opacity: 0 },
    ], { duration: 950, easing: 'ease-out' });
    flight.onfinish = () => piece.remove();
  }
}
