import { useEffect, useRef, useState } from 'react';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

type Pod = { id: number; node: number; ready: boolean };
type Cluster = { pods: Pod[]; up: boolean[]; desired: number; image: string; next: number; log: string[] };
const fresh: Cluster = {
  pods: [],
  up: [true, true, true],
  desired: 0,
  image: 'nginx',
  next: 1,
  log: ['Select an image and deploy a workload.'],
};
function reconcile(c: Cluster): Cluster {
  const pods = c.pods.filter((p) => c.up[p.node]).slice(0, c.desired);
  const log = (line: string) => ({ ...c, pods, log: [line, ...c.log].slice(0, 8) });
  if (pods.length !== c.pods.length) return log('Removed excess or unreachable pods.');
  const pending = pods.find((p) => !p.ready);
  if (pending) {
    pods[pods.indexOf(pending)] = { ...pending, ready: true };
    return log(c.image + '-' + pending.id + ' is running.');
  }
  if (pods.length >= c.desired) return c;
  const counts = c.up.map((ok, i) => (ok ? pods.filter((p) => p.node === i).length : Infinity));
  const node = counts.indexOf(Math.min(...counts));
  if (counts[node] >= 3) return c;
  pods.push({ id: c.next, node, ready: false });
  return {
    ...log('Scheduled ' + c.image + '-' + c.next + ' on worker ' + (node + 1) + '.'),
    next: c.next + 1,
  };
}
function Diagram({ cluster }: { cluster: Cluster }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const current = useRef(cluster);
  useEffect(() => {
    current.current = cluster;
  }, [cluster]);
  useEffect(() => {
    const el = canvas.current!;
    if (!el.getContext('webgl2', { antialias: true, alpha: true })) return;
    const renderer = new T.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
    const scene = new T.Scene(),
      camera = new T.OrthographicCamera(-5, 5, 2.15, -2.15, 0.1, 60);
    camera.position.set(0, 5, 12);
    camera.lookAt(0, 0, 0);
    const sun = new T.DirectionalLight(0xffeecc, 2.5);
    sun.position.set(3, 6, 4);
    scene.add(sun, new T.HemisphereLight(0xd6faff, 0x636bb1, 1.85));
    const base = new RoundedBoxGeometry(2.66, 0.35, 2.25, 2, 0.15),
      cube = new RoundedBoxGeometry(0.84, 0.84, 0.84, 2, 0.085);
    const nodes = [-3, 0, 3].map((x) => {
      const m = new T.Mesh(base, new T.MeshStandardMaterial());
      m.position.set(x, -0.85, 0);
      scene.add(m);
      return m;
    });
    const meshes = new Map<number, T.Mesh<typeof cube, T.MeshStandardMaterial>>();
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let frame = 0;
    function draw(t: number) {
      const c = current.current;
      frame = requestAnimationFrame(draw);
      if (!el.clientWidth) return;
      const w = Math.min(1200, Math.round(el.clientWidth * devicePixelRatio));
      if (el.width !== w) renderer.setSize(w, Math.round(w * 0.43), false);
      nodes.forEach((n, i) => n.material.color.set(c.up[i] ? 0x435482 : 0xb93651));
      for (const [id, m] of meshes)
        if (!c.pods.some((p) => p.id === id)) {
          scene.remove(m);
          m.material.dispose();
          meshes.delete(id);
        }
      const occupied = [0, 0, 0];
      for (const p of c.pods) {
        let m = meshes.get(p.id);
        if (!m) {
          m = new T.Mesh(cube, new T.MeshStandardMaterial());
          scene.add(m);
          meshes.set(p.id, m);
          m.position.y = 3;
        }
        const slot = occupied[p.node]++;
        m.position.x = nodes[p.node].position.x + [-0.6, 0.6, 0][slot];
        m.position.z = slot === 2 ? 0.45 : -0.35;
        const height = slot === 2 ? 0.55 : -0.09;
        m.position.y = reduce
          ? height
          : T.MathUtils.lerp(m.position.y, height + 0.055 * Math.sin(t * 0.003 + p.id), 0.095);
        m.rotation.y = 0.34;
        m.material.color.set(!c.up[p.node] ? 0xed4d5e : p.ready ? 0x47efbb : 0xffb457);
      }
      renderer.render(scene, camera);
    }
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      base.dispose();
      cube.dispose();
      nodes.forEach((m) => m.material.dispose());
      meshes.forEach((m) => m.material.dispose());
      renderer.dispose();
    };
  }, []);
  return (
    <canvas
      className="pod-scene"
      ref={canvas}
      aria-label="Three simulated worker nodes. Mint pods are ready, amber pods are starting."
    />
  );
}
export function Pods() {
  const [c, set] = useState(fresh);
  useEffect(() => {
    const timer = setInterval(() => set(reconcile), 650);
    return () => clearInterval(timer);
  }, []);
  const ready = c.pods.filter((p) => p.ready && c.up[p.node]).length;
  const capacity = 3 * c.up.filter(Boolean).length;
  function scale(n: number) {
    set({ ...c, desired: n, log: ['Desired replicas → ' + n, ...c.log].slice(0, 8) });
  }
  return (
    <div className="pods">
      <small>KUBERNETES / LOCAL SIMULATION</small>
      <h2>Keep the service running</h2>
      <p>
        Deploy a container, scale it up, then take a worker offline. The controller tries to restore the
        requested count. Each worker has three slots.
      </p>
      <div className="pod-tools">
        <select
          aria-label="Container image"
          value={c.image}
          disabled={!!(c.desired || c.pods.length)}
          onChange={(e) => set({ ...c, image: e.target.value })}
        >
          {['nginx', 'redis', 'httpd'].map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
        <button disabled={!!c.desired} onClick={() => scale(3)}>
          Deploy
        </button>
        <button aria-label="Scale down" disabled={!c.desired} onClick={() => scale(c.desired - 1)}>
          −
        </button>
        <b>{c.desired} pods</b>
        <button aria-label="Scale up" disabled={c.desired === 9} onClick={() => scale(c.desired + 1)}>
          +
        </button>
        <button onClick={() => set(fresh)}>Reset</button>
      </div>
      <Diagram cluster={c} />
      <div className="workers">
        {c.up.map((ok, i) => (
          <button
            key={i}
            onClick={() =>
              set({
                ...c,
                up: c.up.map((x, j) => (j === i ? !x : x)),
                log: ['Worker ' + (i + 1) + (ok ? ' offline' : ' restored'), ...c.log],
              })
            }
          >
            Worker {i + 1} · {c.pods.filter((p) => p.node === i && p.ready && ok).length}/3{' '}
            <strong>{ok ? 'Fail node' : 'Restore'}</strong>
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {ready}/{c.desired} ready ·{' '}
        {c.desired > capacity
          ? c.desired - capacity + ' pending — restore capacity'
          : ready === c.desired
            ? 'In sync'
            : 'Reconciling…'}
      </p>
      <pre>{c.log.slice(0, 4).join('\n')}</pre>
    </div>
  );
}
