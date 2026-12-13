import { useEffect, useRef, useState } from 'react';
import Butterflies from './Butterflies.jsx';
import Fireworks from './Fireworks.jsx';
import './ButterflyJourney.css';

const petalPoint = i => {
  const angle = (i * 45 - 90) * Math.PI / 180;
  return { x: 50 + Math.cos(angle) * 34, y: 50 + Math.sin(angle) * 34 };
};
const petalClip = i => {
  const points = ['50% 50%'];
  for (let degrees = i * 45 - 112.5; degrees <= i * 45 - 67.5; degrees += 7.5) {
    const angle = degrees * Math.PI / 180;
    points.push(`${50 + Math.cos(angle) * 100}% ${50 + Math.sin(angle) * 100}%`);
  }
  return `polygon(${points.join(',')})`;
};
function Butterfly() {
  return <span className="butterfly" aria-hidden="true"><span className="butterfly-wing butterfly-wing-left" /><span className="butterfly-wing butterfly-wing-right" /><span className="butterfly-body" /></span>;
}

export default function ButterflyJourney({ origin, onFollow }) {
  const [phase, setPhase] = useState('landing');
  const [landing, setLanding] = useState({ x: innerWidth * .39, y: innerHeight * .74 });
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const timer = useRef(null);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    function placeButterfly() {
      const margin = 60;
      const boxes = [...document.querySelectorAll('.lily-blossom')]
        .map(flower => flower.getBoundingClientRect())
        .filter(box => box.width > 0 && box.left + box.width / 2 > margin &&
          box.right - box.width / 2 < innerWidth - margin &&
          box.top > margin && box.top < innerHeight - margin);
      const box = boxes.sort((a, b) =>
        Math.abs(a.left + a.width / 2 - innerWidth / 2) -
        Math.abs(b.left + b.width / 2 - innerWidth / 2))[0];
      setLanding({
        x: Math.max(margin, Math.min(innerWidth - margin, box ? box.left + box.width / 2 : innerWidth / 2)),
        y: Math.max(margin, Math.min(innerHeight - margin, box ? box.top + box.height * .38 : innerHeight * .74)),
      });
    }
    placeButterfly();
    window.addEventListener('resize', placeButterfly);
    const land = setTimeout(() => setPhase('perched'), reduced ? 0 : 3200);
    return () => { clearTimeout(land); clearTimeout(timer.current); window.removeEventListener('resize', placeButterfly); };
  }, [reduced]);

  function follow() {
    if (phase !== 'perched') return;
    setPhase('travel');
    onFollow();
    timer.current = setTimeout(() => setPhase('daisy'), reduced ? 0 : 4800);
  }
  function pluck() {
    if (phase !== 'daisy' || busyRef.current || count >= 8) return;
    busyRef.current = true;
    setBusy(true);
    const next = count + 1;
    setCount(next);
    if (next === 8) {
      setPhase('leaving');
      timer.current = setTimeout(() => setPhase('final'), reduced ? 700 : 2600);
    } else {
      timer.current = setTimeout(() => { busyRef.current = false; setBusy(false); }, reduced ? 200 : 1000);
    }
  }
  const target = petalPoint(Math.min(count, 7));
  return <div className={`butterfly-journey phase-${phase}`} style={{
    '--start-x': `${origin.x}px`, '--start-y': `${origin.y}px`,
    '--land-x': `${landing.x}px`, '--land-y': `${landing.y}px`,
  }}>
    {['landing', 'perched'].includes(phase) && <Butterflies origin={origin} />}
    {['landing', 'perched', 'travel'].includes(phase) && <button className="guide-butterfly"
      disabled={phase !== 'perched'} onClick={follow} aria-label="Kelebeği takip et"><Butterfly /></button>}
    <div className="daisy-shore" aria-hidden={['landing','perched','travel'].includes(phase)}>
      <img className="daisy-stem-photo" src={`${import.meta.env.BASE_URL}media/daisy-stem-real.png`} alt="" />
      <div className="daisy-head">
        {Array.from({ length: 8 }, (_, i) => <div key={i} className={`daisy-petal${i < count ? ' has-fallen' : ''}`}
          style={{ clipPath: petalClip(i), '--fall-drift': `${(i % 2 ? 1 : -1) * (45 + i * 8)}px` }} />)}
        <div className="daisy-pollen" />
        {['daisy','leaving'].includes(phase) && <button className="daisy-butterfly" disabled={busy || phase !== 'daisy'}
          style={{ left: `${target.x}%`, top: `${target.y}%` }} onClick={pluck}
          aria-label={`Kelebeğe dokun, ${Math.min(count + 1, 8)}. taç yaprak düşsün`}><Butterfly /></button>}
      </div>
    </div>
    {phase === 'final' && <Fireworks />}
    <div className="daisy-message" role="status" aria-live="polite">
      {phase === 'final' ? <p className="love-finale">Ben de seni seviyorum</p> : count > 0 && <p key={count}>{count % 2 ? 'Sevmiyor' : 'Seviyor'}</p>}
    </div>
  </div>;
}
