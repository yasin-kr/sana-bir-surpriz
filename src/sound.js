let context;
let enabled = false;
const buffers = new Map();
const files = { balloon: `${import.meta.env.BASE_URL}media/balloon-soft.wav`, firework: `${import.meta.env.BASE_URL}media/firework-soft.wav` };
let loading;
export function setSoundEnabled(value) {
  enabled = value;
  if (!value) { context?.suspend().catch(() => {}); return; }
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  context ??= new Audio();
  context.resume().catch(() => {});
  loading ??= Promise.all(Object.entries(files).map(async ([key, url]) => {
    try {
      const response = await fetch(url);
      if (!response.ok) return;
      buffers.set(key, await context.decodeAudioData(await response.arrayBuffer()));
    } catch { /* A missing effect must not interrupt the experience. */ }
  }));
}
let lastFirework = -Infinity;
function play(key, level, maxDuration) {
  if (!enabled || !context || context.state !== 'running' || !buffers.has(key)) return;
  const buffer = buffers.get(key);
  const duration = Math.min(buffer.duration, maxDuration);
  const source = context.createBufferSource();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();
  source.buffer = buffer;
  filter.type = 'lowpass'; filter.frequency.value = 3800;
  const now = context.currentTime;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(level, now + .012);
  gain.gain.setValueAtTime(level, now + Math.max(.013, duration - .15));
  gain.gain.linearRampToValueAtTime(0, now + duration);
  source.connect(filter).connect(gain).connect(context.destination);
  source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
  source.start(now); source.stop(now + duration);
}
export function balloonPop() { play('balloon', .09, 1.3); }
export function fireworkBoom() {
  const now = performance.now();
  if (now - lastFirework < 1700) return;
  lastFirework = now;
  play('firework', .075, 2.2);
}
