import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react';
import { ocean } from './ocean';
import './voyage.css';

const ports = [
  [
    'Odisha',
    'Home waters',
    'I’m from Rourkela and studied computer science in Punjab. My open-source work starts with a familiar question. Why is this pod still pending?',
    0,
    'Meet Dasmat',
  ],
  [
    'Go utilities',
    'Stuck in queue',
    'A pending pod can leave you digging through events. I built whystuck to bring the scheduling clues into one terminal view.',
    1,
    'Explore CLI tools',
  ],
  [
    'Upstream fixes',
    'Inside the loop',
    'A controller can check a job before it has a status. In Kueue, I worked on handling that gap without crashing the controller.',
    6,
    'Browse pull requests',
  ],
  [
    'Kubespray',
    'Taking watch',
    'Kubespray added me as a reviewer for its Cilium network plugin in PR #13802. Now I get to review changes from other contributors, too.',
    7,
    'Open source highlights',
  ],
] as const;

export function Voyage({
  exit,
  open,
  paused,
}: {
  exit: () => void;
  open: (n: number) => void;
  paused: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const sea = useRef<ReturnType<typeof ocean> | null>(null);
  const [i, set] = useState(0);
  const start = useRef(0),
    last = useRef(0);
  function sail(d: number) {
    set((v) => (v + d + ports.length) % ports.length);
  }
  useEffect(() => {
    if (paused) return;
    const el = canvas.current!;
    if (el.getContext('webgl2', { alpha: true, antialias: true })) {
      const scene = ocean(el);
      sea.current = scene;
      return () => {
        scene.dispose();
        sea.current = null;
      };
    }
  }, [paused]);
  useEffect(() => {
    if (paused) return;
    sea.current?.go(i);
    function key(e: KeyboardEvent) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        sail(e.key === 'ArrowRight' ? 1 : -1);
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [i, paused]);
  const [place, title, story, station, cta] = ports[i];
  return (
    <section
      className="voyage"
      aria-label="Open source voyage"
      onWheel={(e) => {
        if (Math.abs(e.deltaY) > 9 && e.timeStamp - last.current > 750) {
          last.current = e.timeStamp;
          sail(Math.sign(e.deltaY));
        }
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = start.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 55) sail(Math.sign(dx));
      }}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <header>
        <span>
          <Compass /> DASMAT HANSDA
        </span>
        <button onClick={exit} autoFocus>
          <X size={17} />
          Room
        </button>
      </header>
      <article aria-live="polite" key={i}>
        <small>
          0{i + 1} / 04　·　{place}
        </small>
        <h2>{title}</h2>
        <p>{story}</p>
        <button onClick={() => open(station)}>
          {cta}
          <ArrowRight size={17} />
        </button>
      </article>
      <nav aria-label="Sailing route">
        <button aria-label="Previous stop" onClick={() => sail(-1)}>
          <ArrowLeft />
        </button>
        {ports.map(([place], n) => (
          <button
            key={place}
            aria-current={n === i ? 'step' : undefined}
            aria-label={place}
            onClick={() => set(n)}
          >
            <i />
          </button>
        ))}
        <button aria-label="Next stop" onClick={() => sail(1)}>
          <ArrowRight />
        </button>
      </nav>
    </section>
  );
}
