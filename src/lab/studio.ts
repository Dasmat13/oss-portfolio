export const tokens=[0,1,2,6,15]
import * as T from 'three';
import { surface } from './surfaces';
import { METRICS, PROFILE } from '../data/portfolioData';

export function bookshelf() {
  const titles = [
    'THE GO LANGUAGE',
    'NETWORKING',
    'CLOUD NATIVE',
    'KUBERNETES',
    'LINUX',
    'DISTRIBUTED SYSTEMS',
    'DATABASES',
    'ALGORITHMS',
    'OBSERVABILITY',
    'COMPUTER SYSTEMS',
    'CONCURRENCY',
    'API DESIGN',
    'RELIABILITY',
    'NETWORK SECURITY',
    'GIT',
    'TERRAFORM',
    'CONTAINERS',
    'SYSTEM DESIGN',
  ];
  return new T.MeshBasicMaterial({
    transparent: true,
    map: surface(1800, 512, (c) => {
      c.fillStyle = '#fff2cc';
      for (let i = 0; i < titles.length; i++) {
        c.save();
        c.translate(50 + i * 100, 50);
        c.font = 'bold 26px monospace';
        c.textAlign = 'center';
        c.fillText(String(i + 1).padStart(2, '0'), 0, 0);
        c.rotate(Math.PI / 2);
        c.textAlign = 'left';
        c.font = 'bold 33px Georgia';
        c.fillText(titles[i], 42, 11, 342);
        c.restore();
      }
    }),
  });
}

// A little second desktop inspired by GitWorld Engine.
export function skylineDesktop() {
  const map = surface(840, 476, (c) => {
    const sky = c.createLinearGradient(0, 0, 0, 400);
    sky.addColorStop(0, '#1e1842');
    sky.addColorStop(0.7, '#a85585');
    sky.addColorStop(1, '#ffb26c');
    c.fillStyle = sky;
    c.fillRect(0, 0, 840, 476);
    for (let i = 0; i < 110; i++) {
      c.fillStyle = '#fff9df';
      c.fillRect((i * 137) % 840, (i * i * 31) % 230, 2, 2);
    }
    c.fillStyle = '#ffedaa';
    c.beginPath();
    c.arc(646, 144, 87, 0, Math.PI * 2);
    c.fill();
    for (let layer = 0; layer < 3; layer++)
      for (let j = 0; j < 22; j++) {
        const x = j * 42 - layer * 18,
          y = 196 + layer * 50 + Math.round(Math.cos(j * 11.3 + layer * 2) * 11) * 6;
        c.fillStyle = ['#764773', '#392957', '#161831'][layer];
        c.fillRect(x, y, 38, 476 - y);
        c.fillRect(x + 8, y - 8, 17, 10);
        if (j % 3 === 0) c.fillRect(x + 28, y - 37, 2, 39);
        for (let k = 0; k < 100; k++)
          if (Math.sin(k * 79 + j * 21) > 0.38) {
            c.fillStyle = ['#ffa684', '#8583cf', '#ffde92'][layer];
            c.fillRect(x + 4 + (k % 4) * 8, y + 6 + Math.floor(k / 4) * 11, 5, 6);
          }
      }
    c.fillStyle = '#101129ee';
    c.fillRect(0, 388, 840, 88);
    c.fillStyle = '#ffe3b2';
    c.font = 'bold 32px monospace';
    c.fillText('GitWorld Engine', 33, 443);
    c.fillStyle = '#77edc7';
    c.font = 'bold 22px monospace';
    c.fillText(METRICS.mergedPrs + ' merged PRs', 596, 441);
  });
  map.magFilter = T.NearestFilter;
  return map;
}

export function print(title: string, caption: string, variant: number) {
  return new T.MeshBasicMaterial({
    map: surface(480, 660, (c) => {
      c.fillStyle = '#f2e6d0';
      c.fillRect(0, 0, 480, 660);
      c.fillStyle = ['#162337', '#b5492c', '#193e40'][variant];
      c.fillRect(24, 24, 432, 478);
      c.save();
      c.beginPath();
      c.rect(24, 24, 432, 478);
      c.clip();
      c.translate(240, 264);
      c.strokeStyle = '#fdd79e';
      c.lineWidth = 3;
      if (variant === 0) {
        for (let i = 0; i < 28; i++) {
          c.rotate(0.086);
          c.beginPath();
          c.ellipse(0, 0, 170, 79, 0, 0, Math.PI * 2);
          c.stroke();
        }
      } else if (variant === 1) {
        for (let i = 0; i < 10; i++) {
          c.beginPath();
          c.arc(0, 0, 30 + i * 17, 0, Math.PI * 2);
          c.stroke();
        }
        for (let i = 0; i < 8; i++) {
          c.rotate(Math.PI / 4);
          c.fillStyle = '#fdd79e';
          c.fillRect(-5, -220, 10, 200);
        }
      } else {
        for (let i = 0; i < 30; i++) {
          c.beginPath();
          for (let j = -240; j <= 240; j += 4)
            c.lineTo(
              j,
              135 +
                i * 8 -
                225 * Math.exp(-Math.pow((j - i * 3 + 65) / 100, 2)) +
                11 * Math.sin(j * 0.06 + i * 0.3)
            );
          c.stroke();
        }
      }
      c.restore();
      c.fillStyle = '#202635';
      c.font = 'bold 44px Arial';
      c.fillText(title, 26, 566, 424);
      c.font = '22px monospace';
      c.fillText(caption, 28, 612, 424);
    }),
  });
}
export function badge() {
  return new T.MeshBasicMaterial({
    map: surface(320, 464, (c) => {
      c.fillStyle = '#ece5cc';
      c.fillRect(0, 0, 320, 464);
      c.fillStyle = '#2555a8';
      c.fillRect(0, 0, 320, 78);
      c.fillStyle = 'white';
      c.font = 'bold 31px monospace';
      c.fillText('OPEN SOURCE', 22, 54);
      c.fillStyle = '#151e31';
      c.font = 'bold 110px Arial';
      c.fillText('DH', 24, 203);
      c.font = 'bold 30px Arial';
      c.fillText(PROFILE.name, 24, 258);
      c.font = '24px monospace';
      c.fillText('@' + PROFILE.handle, 24, 302);
      for (let j = 0; j < 55; j++) c.fillRect(24 + j * 5, 360, 1 + (j % 4), 61);
    }),
  });
}
