import { useEffect, useState } from 'react';
import './Butterflies.css';
import Butterfly from './Butterfly.jsx';
import { useButterflyAsset } from './butterflyAsset.js';

const colors = ['#BF8480', '#C8AD89', '#FAF0E5', '#77282F'];
// Four passing butterflies plus the interactive guide: five in total.
const flock = Array.from({ length: 4 }, (_, i) => ({
  x: [20, 75, 30, 80][i],
  y: [24, 35, 60, 72][i],
  size: 52 + (i * 17 % 65),
  delay: (i % 7) * .09,
  tilt: (i * 23 % 70) - 35,
  duration: 10 + (i % 5) * .6,
}));

export default function Butterflies({ origin }) {
  const source = useButterflyAsset();
  const [compact] = useState(() => matchMedia('(max-width: 700px), (pointer: coarse)').matches);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!source) return;
    const timer = setTimeout(() => setVisible(false), 14000);
    return () => clearTimeout(timer);
  }, [source]);
  if (!source || !visible) return null;
  return <div className="butterfly-flock" aria-hidden="true">
    {flock.map((butterfly, i) => <div key={i} className="butterfly-flight" style={{
      '--origin-x': `${origin.x}px`, '--origin-y': `${origin.y}px`,
      '--destination-x': `${compact ? 18 + butterfly.x * .64 : butterfly.x}vw`, '--destination-y': `${butterfly.y}vh`,
      '--size': `${compact ? Math.min(butterfly.size, 64) : butterfly.size}px`, '--delay': `${butterfly.delay}s`,
      '--flight-time': `${butterfly.duration}s`, '--tilt': `${butterfly.tilt}deg`,
      '--wing-time': `${.62 + (i % 5) * .07}s`, color: colors[i % colors.length],
    }}>
      <Butterfly />
    </div>)}
  </div>;
}
