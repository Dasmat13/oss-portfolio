import * as T from 'three';
import { stack } from './stack';
import { FEATURED_PROJECTS, METRICS, PROFILE } from '../data/portfolioData';
import projects from './art/projects.webp';
import sunset from './art/voyage.webp';

export function artwork(id: number) {
  const c = document.createElement('canvas');
  c.width = 1200;
  c.height = id === 4 ? 2300 : id === 1 ? 1190 : 680;
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  const g = c.getContext('2d')!;
  function rect(x: number, y: number, w: number, h: number, color: string, r = 0) {
    g.fillStyle = color;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  }
  function text(s: string, x: number, y: number, size: number, color = '#fff', font = 'monospace') {
    g.fillStyle = color;
    g.font = 'bold ' + size + 'px ' + font;
    g.fillText(s, x, y);
  }
  function icon(i: number, x: number, y: number, size: number) {
    const img = new Image();
    img.onload = () => {
      g.drawImage(img, x, y, size, size);
      t.needsUpdate = true;
    };
    img.src = stack[i].src;
  }
  rect(0, 0, c.width, c.height, '#101328');
  if (id === 0) {
    const bg = new Image();
    bg.onload = () => {
      g.drawImage(bg, 0, 0, 1200, 680);
      rect(0, 0, 1200, 680, '#21113269');
      rect(0, 0, 1200, 43, '#0a0b1ea1');
      text('◈   Activities       Workspace  01', 24, 29, 19);
      text('IND   •   100%', 1000, 29, 19);
      text('OPEN SOURCE   •   GO   •   KUBERNETES', 64, 203, 26, '#ffca9b');
      text('Dasmat Hansda', 58, 313, 104, '#fff5df', 'Georgia');
      text('Cloud Native  +  Systems Engineering', 64, 378, 30);
      rect(225, 553, 750, 102, '#101020af', 28);
      [0, 1, 2, 4, 5, 6, 8, 12, 20].forEach((n, i) => icon(n, 245 + i * 81, 573, 62));
      t.needsUpdate = true;
    };
    bg.src = sunset;
  } else if (id === 1) {
    rect(0, 0, 1200, 90, '#27273b');
    ['#ff7165', '#ffcb67', '#41e599'].forEach((col, i) => rect(35 + i * 54, 30, 32, 32, col, 18));
    text('dasmat@voyage  ~/go', 330, 58, 38);
    const lines = [
      '$ kubectl whystuck demo',
      '',
      '  NAMESPACE     default',
      '  PHASE         Pending',
      '  NODE          <none>',
      '',
      '! FailedScheduling',
      '  Insufficient nvidia.com/gpu',
      '',
      '$ kubectl wiretrim --help',
      '  Redact sensitive fields',
      '  before sharing logs.',
      '',
      '❯  ▊',
    ];
    lines.forEach((s, i) =>
      text(
        s,
        54,
        190 + i * 70,
        52,
        s.startsWith('$') || i === 13 ? '#ffdc94' : i === 6 ? '#ff9a66' : '#c3c5ff'
      )
    );
  } else if (id === 4) {
    const grad = g.createLinearGradient(0, 0, 980, 2300);
    grad.addColorStop(0, '#1c1840');
    grad.addColorStop(0.47, '#6575ba');
    grad.addColorStop(0.73, '#ff9f81');
    grad.addColorStop(1, '#272241');
    g.fillStyle = grad;
    g.fillRect(0, 0, 1200, 2300);
    rect(414, 42, 372, 92, '#070818', 50);
    const now = new Date(),
      timeZone = 'Asia/Kolkata';
    g.textAlign = 'center';
    text(
      now.toLocaleDateString('en-US', { timeZone, weekday: 'short', month: 'short', day: 'numeric' }),
      600,
      346,
      85
    );
    text(
      now.toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }),
      600,
      680,
      342,
      'white',
      'Arial'
    );
    text(PROFILE.location, 600, 814, 69);
    rect(65, 1080, 1070, 452, '#141726bb', 82);
    text('✉  Contact', 600, 1286, 154, 'white', 'Arial');
    text('@' + PROFILE.handle, 600, 1435, 81, '#ffe9cc');
    rect(350, 2212, 500, 23, 'white', 20);
  } else if (id === 2) {
    rect(0, 0, 1200, 680, '#ac7347');
    for (let i = 0; i < 60000; i++)
      rect(
        Math.random() * 1200,
        Math.random() * 680,
        Math.random() * 6,
        Math.random() * 4,
        i % 2 ? '#ffcf9928' : '#301c1c3a'
      );
    rect(33, 25, 686, 82, '#251d1b');
    text('FROM MY WORKBENCH', 60, 82, 48, '#ffe5bd');
    const img = new Image();
    FEATURED_PROJECTS.slice(0, 3).forEach(({ title, tech }, i) => {
      const x = 41 + 380 * i;
      rect(x + 8, 146, 354, 501, '#36232077');
      rect(x, 137, 354, 501, '#fff5db');
      text(title, x + 19, 544, 34, '#241e25', 'Arial');
      text(tech[0], x + 19, 596, 27, '#97512f');
    });
    img.onload = () => {
      for (let i = 0; i < 3; i++)
        g.drawImage(img, (i * img.width) / 3, 0, img.width / 3, img.height, 58 + i * 380, 174, 320, 320);
      t.needsUpdate = true;
    };
    img.src = projects;
  } else if (id === 3) {
    rect(0, 0, 1200, 680, '#fff4e3');
    rect(28, 28, 1144, 624, '#ad8941');
    rect(35, 35, 1130, 610, '#fff4e3');
    icon(6, 85, 85, 110);
    text('Microsoft Certified', 236, 157, 54, '#171c3a', 'Georgia');
    text('Azure Security Engineer Associate', 85, 331, 49, '#153965', 'Arial');
    text('Azure Administrator Associate', 85, 412, 49, '#153965', 'Arial');
    text('Dasmat Hansda', 85, 564, 48, '#967337', 'Georgia');
  } else if (id === 6) {
    text('UPSTREAM   /   MERGED', 64, 96, 37, '#81f4b6');
    text(String(METRICS.mergedPrs) + ' pull requests', 55, 220, 88, 'white', 'Arial');
    for (let i = 0; i < METRICS.mergedPrs; i++) {
      const n = Math.max(30, Math.ceil(METRICS.mergedPrs / 9)),
        w = 1080 / n;
      rect(
        60 + (i % n) * w,
        300 + Math.floor(i / n) * w,
        w - 6,
        w - 6,
        ['#29b484', '#53edad', '#197767'][i % 3],
        5
      );
    }
  } else {
    text('OPEN SOURCE', 54, 146, 115, '#ffa770', 'Arial');
    text('From contributor to reviewer', 60, 240, 56);
    [0, 13, 14].forEach((n, i) => {
      rect(65 + i * 370, 312, 330, 278, '#f3efe9', 24);
      icon(n, 126 + i * 370, 350, 200);
    });
  }
  return t;
}
