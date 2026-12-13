import { useEffect, useState } from 'react';
import './Butterflies.css';

const colors = ['#BF8480', '#C8AD89', '#FAF0E5', '#77282F'];
const flock = Array.from({ length: 48 }, (_, i) => ({
  x: 5 + (i % 8) * 12.5 + Math.sin(i * 3) * 3,
  y: 8 + Math.floor(i / 8) * 16,
  size: 52 + (i * 17 % 65),
  delay: (i % 7) * .09,
  tilt: (i * 23 % 70) - 35,
  duration: 10 + (i % 5) * .6,
}));

export default function Butterflies({ origin }) {
  const [compact] = useState(() => matchMedia('(max-width: 700px), (pointer: coarse)').matches);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 14000);
    return () => clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return <div className="butterfly-flock" aria-hidden="true">
    {(compact ? flock.filter((_, i) => i % 3 === 0) : flock).map((butterfly, i) => <div key={i} className="butterfly-flight" style={{
      '--origin-x': `${origin.x}px`, '--origin-y': `${origin.y}px`,
      '--destination-x': `${compact ? 18 + butterfly.x * .64 : butterfly.x}vw`, '--destination-y': `${butterfly.y}dvh`,
      '--size': `${compact ? Math.min(butterfly.size, 64) : butterfly.size}px`, '--delay': `${butterfly.delay}s`,
      '--flight-time': `${butterfly.duration}s`, '--tilt': `${butterfly.tilt}deg`,
      '--wing-time': `${.62 + (i % 5) * .07}s`, color: colors[i % colors.length],
    }}>
      <div className="butterfly"><div className="butterfly-wing butterfly-wing-left" /><div className="butterfly-wing butterfly-wing-right" /><div className="butterfly-body" /></div>
    </div>)}
  </div>;
}
