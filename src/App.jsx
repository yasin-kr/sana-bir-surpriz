import { useEffect, useRef, useState } from 'react';
import Rope from './components/Rope.jsx';
import Heart from './components/Heart.jsx';
import HeartSurprise from './components/HeartSurprise.jsx';
import FlowerField from './components/FlowerField.jsx';
import ButterflyJourney from './components/ButterflyJourney.jsx';
import './opening.css';
import musicTrack from '../cigarettes.mp3';
import { setSoundEnabled } from './sound.js';
import { prepareButterfly } from './components/butterflyAsset.js';

export default function App() {
  useEffect(() => { prepareButterfly(); }, []);
  const [started, setStarted] = useState(false);
  const [starting, setStarting] = useState(false);
  const [heartFill, setHeartFill] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const musicRef = useRef(null);
  function changeSound(value) {
    setSoundEnabled(value);
    if (value) {
      musicRef.current.volume = .3;
      musicRef.current.play().then(() => setAudioError(false)).catch(() => {
        setAudioError(true); setSoundEnabled(false); setStarting(false); setHeartFill(0);
      });
    } else musicRef.current?.pause();
  }
  const [ropeVisible, setRopeVisible] = useState(false);
  const [playBlocked, setPlayBlocked] = useState(false);
  const [opening, setOpening] = useState(false);
  const [entered, setEntered] = useState(false);
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [journey, setJourney] = useState(null);
  const [following, setFollowing] = useState(false);
  const videoRef = useRef(null);
  useEffect(() => {
    if (!starting) return;
    let frame;
    const begin = performance.now();
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1000;
    function fill(now) {
      const progress = Math.min(1, (now - begin) / duration);
      setHeartFill(progress);
      if (progress < 1) frame = requestAnimationFrame(fill);
      else setStarted(true);
    }
    frame = requestAnimationFrame(fill);
    return () => cancelAnimationFrame(frame);
  }, [starting]);
  useEffect(() => {
    if (!started) return;
    videoRef.current?.play().catch(() => setPlayBlocked(true));
    const timer = setTimeout(() => setRopeVisible(true), 5000);
    return () => clearTimeout(timer);
  }, [started]);
  useEffect(() => {
    if (!opening) return;
    const timer = setTimeout(() => setEntered(true), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1100);
    return () => clearTimeout(timer);
  }, [opening]);

  return (
    <>
    <audio ref={musicRef} src={musicTrack} loop preload="metadata" />
    {!started ? <section className="sound-welcome" aria-labelledby="sound-title">
      <h1 id="sound-title">Sana küçük bir sürpriz</h1>
      <button className="welcome-heart-button" disabled={starting} onClick={() => { changeSound(true); setStarting(true); }}>
        <Heart progress={heartFill} /><span>Nedir?</span>
      </button>
      {audioError && <p role="status">Müzik başlatılamadı. Kalbe tekrar dokunabilirsin.</p>}
    </section> : <>
    <div className={`sea-opening${following ? ' is-following' : ''}`} aria-label="Rüzgârda sakin bir bahçe">
      <video className="sea-opening-video" src={`${import.meta.env.BASE_URL}media/garden-breeze.mp4`} autoPlay muted loop playsInline preload="auto"
        onPlaying={() => setPlayBlocked(false)} ref={videoRef} aria-label="Yeşil bahçe videosu" />
      <div className="garden-shade" aria-hidden="true" />
      <FlowerField following={following} />
      {playBlocked && <button className="sea-play" onClick={() => {
        videoRef.current?.play().then(() => setPlayBlocked(false)).catch(() => {});
      }}>Videoyu başlat</button>}
      {!journey && <div className={`curtain-carriage${dragging ? ' is-pulling' : ''}${opening ? ' is-opening' : ''}${entered ? ' is-entered' : ''}`}
        style={{ '--curtain-pull': `${pull}px` }}>
        <div className="curtain-panel" aria-hidden={!entered} inert={!entered}>
          {entered ? <HeartSurprise onBurst={setJourney} /> : <div className="curtain-preview"><Heart /></div>}
          <div className="curtain-hem" />
        </div>
        {!entered && <Rope visible={ropeVisible} onPull={() => { setDragging(false); setOpening(true); }}
          onDrag={(distance, active) => { setPull(distance); setDragging(active); }} />}
      </div>}
      {journey && <ButterflyJourney origin={journey} onFollow={() => setFollowing(true)} />}
    </div>
    </>}
    </>
  );
}
