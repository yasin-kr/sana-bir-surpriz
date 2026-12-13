import './Butterflies.css';
import { useButterflyAsset } from './butterflyAsset.js';

export default function Butterfly() {
  const source = useButterflyAsset();
  if (!source) return null;
  return <span className="butterfly" aria-hidden="true">
    <span className="butterfly-wing butterfly-wing-left"><img src={source} alt="" draggable="false" /></span>
    <span className="butterfly-wing butterfly-wing-right"><img src={source} alt="" draggable="false" /></span>
    <img className="butterfly-body" src={source} alt="" draggable="false" />
  </span>;
}
