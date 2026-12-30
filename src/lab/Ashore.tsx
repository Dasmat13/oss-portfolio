import { surface, lantern } from './patina';
import { useEffect, useRef, useState } from 'react';
import * as T from 'three';
import sky from './art/trade.webp';
import { merges, save, recall } from './ledger';
import { CERTIFICATIONS } from '../data/portfolioData';
import { chime } from './audio';
import { harbors } from './harbors';

const labels = [
  'Go Harbor',
  'Kubernetes Kingdom',
  'Cloud City',
  'Observatory',
  'Odisha Island',
  'Beacon Lab',
];
const guides = [
  'I trace pending jobs with whystuck. Start with the job, then check events and queue capacity.',
  'I run the cluster. Pods need a single node with enough allocatable resources.',
  'I build private networks. Put the load balancer at the edge and keep the database private.',
  'I catalogue merged work. Follow the glowing exhibition plinths to inspect a pull request.',
  'Follow the coast to the cave. Look for a glowing shell at the end of the passage.',
  'The museum holds merged work and credentials. Select a display to open its record.',
];
const exhibits = [140999, 13802, 7719].map((n, i) => merges.find((p) => p.number === n) ?? merges[i]);
const gallery = [
  ...exhibits.map((p) => [p.repo + ' #' + p.number, p.title]),
  ...CERTIFICATIONS.slice(0, 2).map((c) => [c.title, c.focus]),
];
type Room = 'shore' | 'cave' | 'museum';
export function Ashore({
  id,
  back,
  mission,
  still,
  hat,
}: {
  id: number;
  back: () => void;
  mission: () => void;
  still: boolean;
  hat: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null),
    stick = useRef([0, 0]),
    pin = useRef<HTMLDivElement>(null),
    compass = useRef<HTMLSpanElement>(null);
  const [room, enter] = useState<Room>(id === 5 ? 'museum' : 'shore'),
    [near, setNear] = useState(''),
    [talk, speak] = useState(''),
    [fail, failed] = useState(false);
  const [shell, collect] = useState(() => recall('shell').length > 0);
  const nav = useRef<(x: number, z: number) => void>(() => {});
  function interact() {
    if (['Cave', 'Exit', 'Museum'].includes(near)) {
      setNear('');
      speak('');
    }
    if (near === 'Guide') speak(guides[id]);
    else if (near === 'Cave') enter('cave');
    else if (near === 'Museum') enter('museum');
    else if (near === 'Shell') {
      save('shell', [1]);
      collect(true);
      chime(5, true);
      speak('Moon shell recovered · 50 XP. Check the atlas for your XP total.');
    } else if (near === 'Exit') enter('shore');
    else if (near.startsWith('Exhibit')) speak(gallery[Number(near.slice(8))].join(' · '));
  }
  useEffect(() => {
    const el = canvas.current!;
    if (!el) return;
    let r: T.WebGLRenderer;
    try {
      r = new T.WebGLRenderer({ canvas: el, antialias: true });
    } catch {
      failed(true);
      return;
    }
    const scene = new T.Scene(),
      cam = new T.PerspectiveCamera(70, 1, 0.035, 145);
    const outside = room === 'shore',
      museum = room === 'museum';
    const load = new T.TextureLoader(),
      blue = load.load(sky);
    blue.colorSpace = T.SRGBColorSpace;
    scene.background = outside ? blue : new T.Color(0x030d20);
    scene.fog = new T.FogExp2(outside ? 0x90dcef : 0x091b34, outside ? 0.011 : 0.038);
    const sun = new T.DirectionalLight(0xffe1b9, 2);
    sun.position.set(6, 13, 5);
    scene.add(sun, new T.HemisphereLight(0xe6fbff, 0x485771, 1.75));
    const cube = new T.BoxGeometry(),
      sphere = new T.SphereGeometry(1, 14, 10),
      stone = new T.DodecahedronGeometry(1);
    const glow = 0x5dfdff,
      gold = 0xffc463,
      iron = 0x102941;
    const weathered = surface('slate'),
      wood = surface('timber'),
      glimmer = lantern();
    const materials = new Map<number, T.Material>();
    function shape(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      c: number,
      g: T.BufferGeometry = cube,
    ) {
      const tex = [0x986042, 0x754629, 0x80512b].includes(c) ? wood : weathered;
      if (!materials.has(c))
        materials.set(
          c,
          c === glow || c === gold
            ? new T.MeshBasicMaterial({ color: c })
            : new T.MeshStandardMaterial({ color: c, map: tex, bumpMap: tex, bumpScale: 0.048 }),
        );
      const m = new T.Mesh(g, materials.get(c)!);
      m.position.set(x, y, z);
      m.scale.set(w, h, d);
      scene.add(m);
      return m;
    }
    const targets: [number, number, string][] = [];
    function spot(x: number, z: number, label: string) {
      targets.push([x, z, label]);
      const circle = shape(x, 0.054, z, 1, 1, 1, gold, new T.TorusGeometry(0.88, 0.035, 6, 40));
      circle.rotation.x = Math.PI / 2;
    }
    const cameraStart = outside ? 8 : 5;
    let sea: T.Mesh | undefined, port: ReturnType<typeof harbors> | undefined;
    if (outside) {
      sea = shape(0, -0.78, 0, 180, 0.5, 180, 0x007b9e);
      shape(0, -0.34, 0, 18, 0.63, 14, 0xe7bc7d);
      shape(0, -0.22, 0, 16, 0.42, 12, 0x5b9464);
      for (let i = 0; i < 48; i++) {
        const x = Math.sin(i * 12) * 7,
          z = Math.cos(i * 1.46) * 5.5;
        if (Math.abs(x) > 1.6)
          shape(x, 0.02, z, 0.15 + 0.05 * (i % 4), 0.08, 0.2, i % 3 ? 0x59844b : 0x9fb871, stone);
      }

      for (let i = 0; i < 28; i++) shape(0, 0, 11 - i * 0.54, 2, 0.09, 0.5, i % 2 ? 0x986042 : 0x754629);
      for (const x of [-1.1, 1.1])
        for (let j = 0; j < 5; j++) shape(x, 0.25, 10 - j * 1.4, 0.16, 0.9, 0.16, iron);
      for (const x of [-1.1, 1.1]) {
        for (let j = 0; j < 4; j++) {
          const z = 10 - j * 1.4;
          glimmer(scene, x, 0.83, z, 1.45);
          shape(x, 0.79, z, 0.16, 0.23, 0.16, gold);
          shape(x, 0.94, z, 0.22, 0.06, 0.22, iron);
          const rope = new T.QuadraticBezierCurve3(
            new T.Vector3(x, 0.58, z),
            new T.Vector3(x, 0.12, z - 0.7),
            new T.Vector3(x, 0.58, z - 1.4),
          );
          shape(0, 0, 0, 1, 1, 1, 0x95673e, new T.TubeGeometry(rope, 12, 0.023, 6, false));
        }
      }
      port = harbors(scene);
      for (let j = 0; j < 15; j++) {
        const a = j * 2.4;
        if (Math.abs(Math.cos(a)) < 0.4) continue;
        const x = Math.cos(a) * 7.9,
          z = Math.sin(a) * 5.7;
        shape(x, 1, z, 0.22, 2.5, 0.22, 0x80512b);
        for (let k = 0; k < 4; k++) {
          const m = shape(x, 2.3, z, 1.43, 0.19, 0.37, 0x228957, stone);
          m.rotation.y = k * 0.85;
          m.rotation.z = 0.25;
        }
      }
      // Museum entrance and cave mouth.
      for (const s of [-1, 1]) {
        shape(-4.9 + 1.6 * s, 1.44, -3.7, 0.52, 2.98, 3.7, iron);
        shape(-4.9 + 1.6 * s, 1.44, -1.82, 0.12, 2.92, 0.1, glow);
        for (let j = 0; j < 4; j++) shape(4.85 + s * 1.64, j * 0.64, -3, 0.76, 0.98, 1.86, 0x414761, stone);
      }
      shape(-4.9, 3.06, -3.7, 4.6, 0.35, 4.34, iron);
      shape(-4.9, 3.09, -1.5, 4.6, 0.08, 0.12, glow);
      shape(4.85, 2.85, -3, 2.4, 0.86, 1.9, 0x374059, stone);
      shape(4.85, 1, -4, 2.5, 2.95, 0.1, 0x07142a);
      spot(-4.9, -1.4, 'Museum');
      spot(4.85, -1.4, 'Cave');
    } else {
      shape(0, -0.18, 0, 18, 0.32, 17, iron);
      for (const s of [-1, 1]) {
        shape(s * 8, 2.7, 0, 0.25, 6, 17, iron);
        shape(0, 2.7, s * 8, 16, 6, 0.2, iron);
        for (let i = -7; i < 8; i += 2) {
          if (museum) {
            shape(i, 0, 0, 0.023, 0.01, 16, glow);
            shape(0, 0, i, 16, 0.01, 0.023, glow);
            shape(i, 2.5, s * 7.8, 0.08, 5, 0.1, glow);
          } else {
            shape(s * 6.9, 1.6, i, 2 + Math.sin(i), 3.4, 2.1, 0x213452, stone);
            shape(s * 5.45, 0.6, i, 0.38, 1.6, 0.38, i % 3 ? glow : gold, stone).rotation.z = 0.41 * s;
          }
        }
      }
      shape(0, 5.7, 0, 18, 0.3, 18, iron);
      spot(0, 7, 'Exit');
      if (museum) {
        const halos = [1.2, 2.15, 3.1].map((radius, i) =>
          shape(0, 4.3, -1, 1, 1, 1, i === 1 ? gold : glow, new T.TorusGeometry(radius, 0.046, 6, 64)),
        );
        halos.forEach((o) => (o.rotation.x = Math.PI / 2));
        gallery.forEach(([name], i) => {
          const x = (i - 2) * 3;
          shape(x, 0.6, -3, 2.2, 1.2, 1.8, 0x24527a);
          shape(x, 1.21, -3, 2.3, 0.055, 1.93, glow);
          const card = document.createElement('canvas');
          card.width = 512;
          card.height = 320;
          const ctx = card.getContext('2d')!;
          ctx.fillStyle = '#042541';
          ctx.fillRect(0, 0, 512, 320);
          ctx.fillStyle = '#64ffec';
          ctx.font = 'bold 25px monospace';
          ctx.fillText('0' + (i + 1) + '  /  ' + (i < 3 ? 'UPSTREAM' : 'CREDENTIAL'), 28, 56);
          ctx.fillStyle = '#ffdf96';
          ctx.font = 'bold 34px sans-serif';
          name
            .split(/(?= #)|(?= Associate)|(?= Engineer)/)
            .slice(0, 3)
            .forEach((line, j) => ctx.fillText(line, 30, 145 + j * 56, 455));
          const image = new T.CanvasTexture(card);
          image.colorSpace = T.SRGBColorSpace;
          const display = new T.Mesh(new T.PlaneGeometry(2.5, 1.6), new T.MeshBasicMaterial({ map: image }));
          display.position.set(x, 2.24, -3);
          scene.add(display);
          spot(x, -1.57, 'Exhibit ' + i);
        });
      } else {
        shape(0, 1, -4, 1, 0.94, 0.8, gold, stone);
        spot(0, -3, 'Shell');
      }
    }
    const guideX = outside ? 1.7 : -3,
      guideZ = outside ? 2.6 : 2;
    spot(guideX, guideZ, 'Guide');
    const face = 0xbd7447;
    shape(guideX, 1.38, guideZ + 0.248, 0.072, 0.02, 0.026, 0x391913);
    shape(guideX, 1.19, guideZ + 0.16, 0.15, 0.16, 0.04, gold);
    shape(guideX, 1.78, guideZ + 0.21, 0.38, 0.035, 0.23, iron);
    for (let i = 0; i < 3; i++) shape(guideX, 1.05 - i * 0.14, guideZ + 0.19, 0.03, 0.03, 0.035, gold);

    shape(guideX, 1.52, guideZ, 0.28, 0.34, 0.28, face, sphere);
    shape(guideX, 1.82, guideZ, 0.36, 0.14, 0.34, 0x223973, sphere);
    shape(guideX, 1, guideZ, 0.61, 0.69, 0.36, 0x2273a2);
    for (const s of [-1, 1]) {
      shape(guideX + s * 0.17, 0.34, guideZ, 0.23, 0.68, 0.25, iron);
      shape(guideX + s * 0.4, 1, guideZ, 0.16, 0.65, 0.19, face);
      shape(guideX + s * 0.105, 1.57, guideZ + 0.26, 0.032, 0.033, 0.036, iron, sphere);
    }
    const parrot = shape(0, 0, 0, 1, 1, 1, 0xf45132, sphere);
    for (const [x, y, z, w, h, d, c] of [
      [0, 0.16, 0, 0.136, 0.13, 0.135, 0xff4b24],
      [0, 0.145, 0.135, 0.075, 0.09, 0.08, gold],
      [0, -0.21, -0.09, 0.064, 0.17, 0.074, 0x186af7],
      [0.1, 0.2, 0.07, 0.026, 0.026, 0.03, iron],
    ]) {
      const m = shape(x, y, z, w, h, d, c, sphere);
      parrot.add(m);
    }
    const wings = [-1, 1].map((s) => {
      const m = shape(0.21 * s, 0.037, 0, 0.2, 0.043, 0.116, 0x1cc592, sphere);
      parrot.add(m);
      return m;
    });
    parrot.geometry = new T.SphereGeometry(0.137, 12, 8);
    const keys = new Set<string>();
    let yaw = 0,
      pitch = 0,
      t = 0,
      frame = 0,
      last = 0,
      drag: number[] | undefined,
      goal: T.Vector3 | undefined,
      lastHint = '';
    cam.position.set(0, 1.58, cameraStart);
    nav.current = (x, z) => {
      goal = new T.Vector3(x, 1.58, z);
      yaw = Math.atan2(cam.position.x - x, cam.position.z - z);
      pitch = 0;
    };
    const ac = new AbortController(),
      options = { signal: ac.signal };
    window.addEventListener('keydown', (e) => keys.add(e.key.toLowerCase()), options);
    window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()), options);
    window.addEventListener('blur', () => keys.clear(), options);
    el.addEventListener(
      'pointerdown',
      (e) => {
        el.setPointerCapture(e.pointerId);
        drag = [e.clientX, e.clientY];
      },
      options,
    );
    el.addEventListener(
      'pointermove',
      (e) => {
        if (!drag) return;
        yaw -= (e.clientX - drag[0]) * 0.005;
        pitch = T.MathUtils.clamp(pitch - (e.clientY - drag[1]) * 0.005, -1, 1);
        drag = [e.clientX, e.clientY];
      },
      options,
    );
    el.addEventListener('lostpointercapture', () => (drag = undefined), options);
    function tick(now: number) {
      if (!el.isConnected) return;
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.075, (now - last) / 1000);
      last = now;
      if (!still) t += dt;
      if (el.width !== el.clientWidth || el.height !== el.clientHeight) {
        r.setSize(el.clientWidth, el.clientHeight, false);
        cam.aspect = el.width / el.height;
        cam.updateProjectionMatrix();
      }
      const forward = Number(keys.has('w')) - Number(keys.has('s')) - stick.current[1],
        side = Number(keys.has('d')) - Number(keys.has('a')) + stick.current[0];
      yaw += dt * (Number(keys.has('arrowleft')) - Number(keys.has('arrowright'))) * 1.8;
      const p = cam.position;
      if (forward || side) {
        goal = undefined;
        p.x += 4 * dt * (side * Math.cos(yaw) - forward * Math.sin(yaw));
        p.z -= 4 * dt * (side * Math.sin(yaw) + forward * Math.cos(yaw));
      }
      if (goal) {
        const v = goal.clone().sub(p);
        if (v.length() < 1.48) goal = undefined;
        else p.addScaledVector(v, Math.min(dt * 6, v.length() - 1.41) / v.length());
      }
      p.z = T.MathUtils.clamp(p.z, outside ? -5 : -7, outside ? 10 : 7.3);
      const limit = outside && p.z > 6 ? 1 : 7.35;
      p.x = T.MathUtils.clamp(p.x, -limit, limit);
      cam.rotation.set(pitch, yaw, 0, 'YXZ');
      parrot.position.set(guideX - 0.72, 1.86 + 0.14 * Math.sin(t * 2), guideZ + 0.35);
      wings.forEach((m, i) => (m.rotation.z = Math.sin(t * 12) * (i ? 1 : -1) * 0.73));
      if (port) port(id + 1, t, 0, [], 1, false);
      if (sea) sea.position.y = -0.78 + 0.1 * Math.sin(t);
      let best = 1.7,
        hit = '';
      for (const [x, z, name] of targets) {
        const d = Math.hypot(p.x - x, p.z - z);
        if (d < best) {
          best = d;
          hit = name;
        }
      }
      if (lastHint !== hit) {
        lastHint = hit;
        setNear(hit);
      }
      if (compass.current)
        compass.current.textContent =
          ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][((Math.round((-yaw * 4) / Math.PI) % 8) + 8) % 8] +
          ' · ' +
          p.x.toFixed(1) +
          ' / ' +
          (-p.z).toFixed(1);
      if (pin.current)
        pin.current.style.transform =
          'translate(' + p.x * 5 + 'px,' + p.z * 4 + 'px) rotate(' + -yaw + 'rad)';
      r.render(scene, cam);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      ac.abort();
      cancelAnimationFrame(frame);
      stick.current = [0, 0];
      scene.traverse((o) => {
        if (o instanceof T.Sprite) {
          o.material.map?.dispose();
          o.material.dispose();
        }
        if (o instanceof T.Mesh) {
          if (o instanceof T.InstancedMesh) o.dispose();
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      blue.dispose();
      r.dispose();
    };
  }, [id, room, still]);
  const destinations: [string, number, number][] =
    room === 'shore'
      ? [
          ['Guide', 1.7, 2.6],
          ['Museum', -4.9, -1.4],
          ['Cave', 4.85, -1.4],
        ]
      : room === 'museum'
        ? gallery.map((_, i) => ['Case ' + (i + 1), (i - 2) * 3, -1.57])
        : [['Shell', 0, -3]];
  return (
    <div className="ashore">
      <canvas ref={canvas} aria-label="Drag to look. Walk with WASD or the joystick." />
      <header>
        <button onClick={back}>← Atlas</button>
        <span ref={compass} />
        <button onClick={mission}>Mission</button>
      </header>
      <div className="minisea">
        <i ref={pin}>▲</i>
        {destinations.map(([name, x, z]) => (
          <b key={name} style={{ left: 50 + x * 5, top: 48 + z * 4 }}>
            •
          </b>
        ))}
      </div>
      <aside>
        <small>
          {labels[id]} · {room}
        </small>
        <button
          className="bird"
          aria-label="Parrot hint"
          onClick={() =>
            speak(
              room === 'cave'
                ? 'Fly north to 0 / 3 and collect the golden shell.'
                : room === 'museum'
                  ? 'Select a case, then inspect it. The first three hold pull requests.'
                  : 'WASD or joystick to walk, drag to look. Follow the gold rings or select a destination.',
            )
          }
        >
          🦜 Hint
        </button>
        {fail ? (
          <p>3D requires WebGL 2. Use Mission to continue.</p>
        ) : (
          <>
            {talk && <p onClick={() => speak('')}>{talk}</p>}
            {near && (
              <button className="gold" onClick={interact}>
                {near.startsWith('Exhibit')
                  ? 'Inspect exhibit'
                  : near === 'Guide'
                    ? 'Talk to engineer'
                    : near === 'Shell'
                      ? shell
                        ? 'Moon shell ✓'
                        : 'Collect shell'
                      : near === 'Exit'
                        ? 'Exit'
                        : 'Enter ' + near}
              </button>
            )}
            <div className="rowboat">
              {destinations.map(([name, x, z]) => (
                <button
                  key={name}
                  onClick={() => {
                    speak('');
                    nav.current(x, z);
                  }}
                >
                  {name}
                </button>
              ))}
              {room !== 'shore' && (
                <button
                  onClick={() => {
                    enter('shore');
                    speak('');
                    setNear('');
                  }}
                >
                  Exit
                </button>
              )}
            </div>
          </>
        )}
      </aside>
      <button
        className="stick"
        aria-label="Walk joystick"
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const r = e.currentTarget.getBoundingClientRect();
          stick.current = [
            (e.clientX - r.left - r.width / 2) / 38,
            (e.clientY - r.top - r.height / 2) / 38,
          ].map((v) => T.MathUtils.clamp(v, -1, 1));
        }}
        onLostPointerCapture={() => (stick.current = [0, 0])}
      >
        <span>{['⚓', '✦', '◆'][hat]}</span>
      </button>
    </div>
  );
}
