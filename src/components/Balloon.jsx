export default function Balloon({ balloonRef, state, onPop }) {
  return (
    <button
      id="balloon"
      ref={balloonRef}
      aria-label="Balonu patlat"
      hidden={state !== 'flying' && state !== 'floating'}
      disabled={state !== 'floating'}
      className={state === 'floating' ? 'floating' : state === 'flying' ? 'flying' : ''}
      onClick={onPop}
    />
  );
}
