import { useEffect, useRef, useState } from 'react';
import ivyRope from '../../sarmasik.png';

export default function Rope({ visible, onPull, onDrag }) {

  const [dragging, setDragging] = useState(false);
  const [ready, setReady] = useState(false);
  const drag = useRef(null);
  const triggered = useRef(false);
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setReady(true), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2200);
    return () => clearTimeout(timer);
  }, [visible]);

  function finish(event, cancelled = false) {
    if (!drag.current || drag.current.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
    if (!triggered.current || cancelled) onDrag(0, false);
  }

  return (
    <div className={`hanging-rope${visible ? ' is-lowered' : ''}${dragging ? ' is-dragging' : ''}`}>
      <div className="rope-wind">
        <button
          className="rope-handle"

          disabled={!ready}
          aria-label="Sarmaşığı aşağı çekerek sürprizi aç"
          onPointerDown={event => {
            if (event.button !== 0 || !event.isPrimary || triggered.current || drag.current) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = { id: event.pointerId, y: event.clientY };
            setDragging(true); onDrag(0, true);
          }}
          onPointerMove={event => {
            if (!drag.current || drag.current.id !== event.pointerId || triggered.current) return;
            const threshold = Math.min(120, window.innerHeight * .16);
            const pull = Math.max(0, event.clientY - drag.current.y);
            onDrag(Math.min(pull, threshold + 20), true);
            if (pull >= threshold) {
              triggered.current = true;
              drag.current = null;
              setDragging(false);
              onPull();
            }
          }}
          onPointerUp={event => finish(event)}
          onPointerCancel={event => finish(event, true)}
          onLostPointerCapture={event => finish(event)}
          onKeyDown={event => {
            if (!['Enter', ' ', 'ArrowDown'].includes(event.key)) return;
            event.preventDefault();
            if (!triggered.current) { triggered.current = true; onPull(); }
          }}
          onContextMenu={event => event.preventDefault()}
        >
          <img className="rope-image" src={ivyRope} alt="" draggable={false} />
        </button>
      </div>
    </div>
  );
}
