import { useEffect, useRef } from 'react';
import { fireworkBoom } from '../sound.js';

export default function Fireworks() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const compact = matchMedia('(max-width: 700px), (pointer: coarse)').matches;
    let width, height, frame, previous, elapsed = 0, nextLaunch = .3;
    const rockets = [], sparks = [];
    function resize() {
      width = canvas.clientWidth; height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, compact ? 1 : 2);
      canvas.width = width * ratio; canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    resize(); window.addEventListener('resize', resize);
    function burst(x, y) {
      fireworkBoom();
      const hue = [38, 350, 18, 45][Math.floor(Math.random() * 4)];
      const number = reduced ? 35 : compact ? 60 : 150;
      for (let i = 0; i < number; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (40 + Math.random() * 160) * Math.min(width / 700, 1);
        const life = 1.5 + Math.random() * 1.8;
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          life, max: life, hue: hue + Math.random() * 10, trail: [] });
      }
    }
    function draw(now) {
      const dt = Math.min((now - (previous ?? now)) / 1000, .035);
      previous = now; elapsed += dt;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      if (elapsed > nextLaunch && elapsed < 23) {
        rockets.push({ x: width * (.12 + Math.random() * .76), y: height + 10,
          target: height * (.12 + Math.random() * .3), vx: (Math.random() - .5) * 45, vy: -height * .78, trail: [] });
        nextLaunch = elapsed + (reduced ? 3.5 : (compact ? 1.8 : 1.05) + Math.random() * .8);
      }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push([r.x,r.y]); if (r.trail.length > 18) r.trail.shift();
        r.x += r.vx * dt; r.y += r.vy * dt;
        ctx.strokeStyle = '#ffe4b7'; ctx.lineWidth = 1.6;
        ctx.beginPath(); r.trail.forEach(([x,y],n) => n ? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.stroke();
        if (r.y <= r.target) { burst(r.x,r.y); rockets.splice(i,1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.life -= dt;
        if (s.life <= 0) { sparks.splice(i,1); continue; }
        s.trail.push([s.x,s.y]); if (s.trail.length > 7) s.trail.shift();
        s.vx *= Math.exp(-.6 * dt); s.vy = s.vy * Math.exp(-.6 * dt) + 45 * dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
        const alpha = Math.pow(s.life / s.max, .65);
        ctx.strokeStyle = `hsla(${s.hue},85%,72%,${alpha * .6})`; ctx.lineWidth = 1;
        ctx.beginPath(); s.trail.forEach(([x,y],n) => n ? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.stroke();
        ctx.fillStyle = `hsla(${s.hue},90%,85%,${alpha})`;
        ctx.beginPath(); ctx.arc(s.x,s.y,s.life > s.max * .8 ? 1.9 : 1,0,Math.PI*2); ctx.fill();
      }
      if (elapsed < 28 || sparks.length || rockets.length) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize',resize); };
  }, []);
  return <canvas ref={canvasRef} className="final-fireworks" aria-hidden="true" />;
}
