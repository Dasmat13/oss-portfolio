import * as T from 'three';
import { surface } from './surfaces';

export function latte() {
  return surface(512, 512, (c) => {
    const crema = c.createRadialGradient(230, 240, 35, 256, 256, 256);
    for (const [r, color] of [
      [0, '#7c3416'],
      [0.76, '#b46632'],
      [0.94, '#e6b777'],
      [0.98, '#82401e'],
      [1, '#421e10'],
    ] as const)
      crema.addColorStop(r, color);
    c.fillStyle = crema;
    c.fillRect(0, 0, 512, 512);
    c.fillStyle = '#fff0cf91';
    for (let i = 0; i < 560; i++) {
      const a = i * 2.4,
        r = 213 + 29 * Math.sin(i * 23);
      c.beginPath();
      c.arc(256 + r * Math.cos(a), 256 + r * Math.sin(a), 0.6 + (i % 5) * 0.56, 0, 2 * Math.PI);
      c.fill();
    }
    c.translate(256, 256);
    c.rotate(0.34);
    c.fillStyle = '#fff0d3';
    for (let i = 0; i < 7; i++) {
      const y = 133 - i * 37,
        w = 186 - i * 18;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(0, y + 17);
        c.bezierCurveTo(s * w * 0.54, y + 18, s * w * 0.91, y - 30, s * w * 0.85, y - 70);
        c.bezierCurveTo(s * w * 0.77, y - 53, s * w * 0.41, y - 10, 0, y - 4);
        c.fill();
      }
    }
    c.beginPath();
    c.moveTo(0, -80);
    c.bezierCurveTo(-122, -199, -22, -212, 0, -171);
    c.bezierCurveTo(22, -212, 122, -199, 0, -80);
    c.fill();
    c.beginPath();
    c.moveTo(-11, -145);
    c.lineTo(0, 206);
    c.lineTo(11, -145);
    c.fill();
  });
}

export function deskPrint() {
  return surface(1430, 615, (c) => {
    c.strokeStyle = '#939ac2aa';
    c.lineWidth = 2;
    c.setLineDash([6, 4]);
    c.strokeRect(10, 10, 1410, 595);
    c.setLineDash([]);
    c.strokeStyle = '#838dbb61';
    c.lineWidth = 1.6;
    for (let i = 0; i < 35; i++) {
      c.beginPath();
      for (let j = 0; j <= 160; j++) {
        const a = (j * Math.PI) / 80,
          r = 64 + i * 13 + 28 * Math.cos(a * 3 + i * 0.04) + 13 * Math.sin(6 * a);
        c.lineTo(1240 + r * Math.cos(a), 305 + r * 0.72 * Math.sin(a));
      }
      c.stroke();
    }
    c.fillStyle = '#b7bee1';
    c.font = 'bold 20px monospace';
    c.fillText('DH   /   ODISHA     +     INDIA', 36, 575);
    c.fillStyle = '#ff9350';
    for (let i = 0; i < 5; i++) c.fillRect(1330 + i * 12, 552, 6, 22);
  });
}

export function keyLight() {
  const map = surface(512, 16, (c) => {
    const g = c.createLinearGradient(0, 0, 512, 0);
    ['#49daff', '#6666ff', '#e95dcf', '#ff9371', '#49daff'].forEach((v, i) => g.addColorStop(i / 4, v));
    c.fillStyle = g;
    c.fillRect(0, 0, 512, 16);
  });
  map.wrapS = T.RepeatWrapping;
  return new T.MeshBasicMaterial({ map });
}

export function padScreen(icon: string, name: string, color: string) {
  return surface(192, 192, (c) => {
    c.fillStyle = '#0b1121';
    c.fillRect(0, 0, 192, 192);
    c.strokeStyle = color;
    c.lineWidth = 5;
    c.beginPath();
    c.roundRect(4, 4, 184, 184, 22);
    c.stroke();
    c.textAlign = 'center';
    c.fillStyle = color;
    c.shadowColor = color;
    c.shadowBlur = 14;
    c.font = 'bold 74px monospace';
    c.fillText(icon, 96, 103);
    c.shadowBlur = 0;
    c.fillStyle = '#f5f5ff';
    c.font = 'bold 27px monospace';
    c.fillText(name, 96, 153);
  });
}
