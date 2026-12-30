import * as T from 'three';
import { surface } from './surfaces';

// Inlaid compass, bearing ticks and a star field on the recessed ceiling panel.
export function starChart() {
  const map = surface(1024, 1024, (c) => {
    c.translate(512, 512);
    const wash = c.createRadialGradient(0, 0, 0, 0, 0, 512);
    wash.addColorStop(0, '#243954');
    wash.addColorStop(0.55, '#111932');
    wash.addColorStop(0.93, '#182544');
    wash.addColorStop(1, '#bd8950');
    c.fillStyle = wash;
    c.fillRect(-512, -512, 1024, 1024);
    for (let i = 0; i < 420; i++) {
      const radius = Math.sqrt((i + 1) / 420) * 461;
      const a = i * 2.4 + Math.sin(i * 7);
      c.fillStyle = i % 5 ? '#a5c5f6' : '#ffdfa3';
      c.beginPath();
      c.arc(radius * Math.cos(a), radius * Math.sin(a), i % 11 ? 1.25 : 3.2, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = '#edbf79';
    for (const r of [53, 164, 172, 315, 424, 475, 482]) {
      c.lineWidth = r === 475 ? 5 : 2;
      c.beginPath();
      c.arc(0, 0, r, 0, 2 * Math.PI);
      c.stroke();
    }
    c.fillStyle = '#ffdb9c';
    for (let i = 0; i < 120; i++) {
      c.fillRect(-1.5, -463, 3, i % 5 ? 12 : 32);
      c.rotate(Math.PI / 60);
    }
    for (let i = 0; i < 8; i++) {
      const tip = i % 2 ? 198 : 290;
      for (const side of [-1, 1]) {
        c.beginPath();
        c.moveTo(0, -tip);
        c.lineTo(31 * side, -69);
        c.lineTo(0, 0);
        c.closePath();
        c.fillStyle = side < 0 ? '#ffe3a2' : '#9d642e';
        c.fill();
      }
      c.rotate(Math.PI / 4);
    }
    c.fillStyle = '#ffde9a';
    c.font = '48px Georgia';
    c.textAlign = 'center';
    for (const label of 'NESW') {
      c.fillText(label, 0, -354);
      c.rotate(Math.PI / 2);
    }
  });
  return new T.MeshBasicMaterial({ map });
}

// Low-contrast brass constellation lines between the two long light channels.
export function constellationPanel() {
  const map = surface(768, 1024, (c) => {
    const wash = c.createLinearGradient(0, 0, 768, 0);
    wash.addColorStop(0, '#332637');
    wash.addColorStop(0.5, '#0b1127');
    wash.addColorStop(1, '#211d39');
    c.fillStyle = wash;
    c.fillRect(0, 0, 768, 1024);
    for (let i = 1; i <= 460; i++) {
      const x = (i * 474.65) % 768;
      const y = 512 + 505 * Math.sin(i * 135.4);
      const radius = i % 9 === 0 ? 1.85 : 0.94;
      c.fillStyle = i % 7 ? '#b1cfffaa' : '#ffd997';
      c.beginPath();
      c.arc(x, y, radius, 0, 2 * Math.PI);
      c.fill();
    }
    for (const points of [
      [[85, 260], [182, 177], [254, 213], [330, 145], [394, 175]],
      [[451, 383], [495, 452], [541, 488], [580, 542], [689, 590], [639, 670], [537, 633], [580, 542]],
      [[120, 628], [221, 558], [276, 748], [120, 628]],
      [[311, 862], [417, 905], [474, 827], [566, 873]],
    ]) {
      c.strokeStyle = '#eab87877';
      c.lineWidth = 1.8;
      c.beginPath();
      for (const [x, y] of points) c.lineTo(x, y);
      c.stroke();
      for (const [x, y] of points) {
        c.fillStyle = '#ffe5ab';
        c.shadowColor = '#ffb667';
        c.shadowBlur = 14;
        c.beginPath();
        c.arc(x, y, 4, 0, Math.PI * 2);
        c.fill();
      }
      c.shadowBlur = 0;
    }
  });
  return new T.MeshBasicMaterial({ map });
}
