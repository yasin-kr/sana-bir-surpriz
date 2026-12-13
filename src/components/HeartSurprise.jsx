import { useEffect, useRef, useState } from 'react';
import Balloon from './Balloon.jsx';
import Heart from './Heart.jsx';
import Butterflies from './Butterflies.jsx';
import { playPop } from '../effects.js';

export default function HeartSurprise({ onBurst }) {
  const [state, setState] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [burst, setBurst] = useState(null);
  const phase = useRef('idle');
  const input = useRef(null);
  const frame = useRef(null);
  const hold = useRef(null);
  const balloon = useRef(null);
  const main = useRef(null);
  const transition = next => { phase.current = next; setState(next); };
  useEffect(() => {
    hold.current?.focus({ preventScroll: true });
    return () => cancelAnimationFrame(frame.current);
  }, []);
  useEffect(() => {
    if (state === 'floating') balloon.current?.focus({ preventScroll: true });
    if (state !== 'flying') return;
    const timer = setTimeout(() => transition('floating'), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1800);
    return () => clearTimeout(timer);
  }, [state]);
  function reset() {
    setBurst(null);
    cancelAnimationFrame(frame.current);
    input.current = null;
    setProgress(0);
    transition('idle');
  }
  function begin(key) {
    if (phase.current !== 'idle' || input.current !== null) return;
    input.current = key;
    transition('holding');
    const start = performance.now();
    function tick(now) {
      const value = Math.min(1, (now - start) / 1900);
      setProgress(value);
      if (value < 1) frame.current = requestAnimationFrame(tick);
      else transition('ready');
    }
    frame.current = requestAnimationFrame(tick);
  }
  function release(key, cancel = false) {
    if (key === null || key !== input.current) return;
    if (cancel || phase.current !== 'ready') return reset();
    input.current = null;
    transition('flying');
  }
  return (
    <main data-state={state} ref={main} className="heart-surprise">
      <div className="center" hidden={!['idle', 'holding', 'ready'].includes(state)}>
        <button id="hold" ref={hold} aria-label="Kalbe basılı tut"
          onPointerDown={event => {
            if (event.button !== 0 || !event.isPrimary || input.current !== null) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            begin(event.pointerId);
          }}
          onPointerUp={event => release(event.pointerId)}
          onPointerCancel={event => release(event.pointerId, true)}
          onLostPointerCapture={event => release(event.pointerId, true)}
          onContextMenu={event => event.preventDefault()}
          onKeyDown={event => {
            if (![' ', 'Enter'].includes(event.key)) return;
            event.preventDefault();
            if (!event.repeat) begin(event.key);
          }}
          onKeyUp={event => { if (event.key === input.current) { event.preventDefault(); release(event.key); } }}
          onBlur={() => release(input.current, true)}
        ><Heart progress={progress} /></button>
        <span className="sr-only" role="status">{state === 'ready' ? 'Kalp doldu. Balonu uçurmak için bırak.' : ''}</span>
      </div>
      <Balloon balloonRef={balloon} state={state} onPop={() => {
        if (phase.current !== 'floating') return;
        const target = balloon.current.getBoundingClientRect();
        const stage = main.current.getBoundingClientRect();
        const origin = { x: target.left - stage.left + target.width / 2, y: target.top - stage.top + target.height / 2 };
        if (onBurst) onBurst(origin);
        else setBurst(origin);
        transition('opened');
        playPop();
      }} />
      {burst && <Butterflies origin={burst} />}
    </main>
  );
}
