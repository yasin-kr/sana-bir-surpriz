import { useEffect, useState } from 'react';
import bouquet from '../flowers/bouquet.html?raw';
import '../flowers/bouquet.scss';
import '../flowers/field.css';

const beds = [
  [9, 15, .19], [31, 18, .14], [64, 19, .13], [87, 15, .2],
  [21, 8, .32], [74, 9, .29],
  [3, -2, .54], [39, -4, .43], [94, -3, .58],
];

export default function FlowerField({ following = false }) {
  const [loaded, setLoaded] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (!following) return;
    const timer = setTimeout(() => setHidden(true), 4900);
    return () => clearTimeout(timer);
  }, [following]);
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);
  if (hidden) return null;
  return <div className="flower-field" aria-hidden="true">
    {beds.map(([x, ground, scale], index) => (
      <div key={index} className={`flower-bed${loaded ? '' : ' not-loaded'}`}
        style={{ left: `${x}%`, bottom: `${ground}%`, '--bed-scale': scale, zIndex: index,
          opacity: scale < .25 ? .72 : 1 }}
        dangerouslySetInnerHTML={{ __html: bouquet.replaceAll('__LILY_ID__', `lily-bed-${index}`) }} />
    ))}
  </div>;
}
