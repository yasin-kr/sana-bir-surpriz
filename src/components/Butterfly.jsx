import './Butterflies.css';

const source = `${import.meta.env.BASE_URL}media/butterfly-natural.png`;

export default function Butterfly() {
  return <span className="butterfly" aria-hidden="true">
    <span className="butterfly-wing butterfly-wing-left"><img src={source} alt="" draggable="false" /></span>
    <span className="butterfly-wing butterfly-wing-right"><img src={source} alt="" draggable="false" /></span>
    <img className="butterfly-body" src={source} alt="" draggable="false" />
  </span>;
}
