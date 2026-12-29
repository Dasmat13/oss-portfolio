import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowLeft, Volume2, VolumeX, Box, Pause, Play } from 'lucide-react';
import { METRICS } from '../data/portfolioData';
import { Chapter, type Reader } from './Chapters';
import { chime } from './audio';
import './control.css';

const chapters = ['Home', 'Diagnosis', 'Security', 'Upstream', 'Review', 'Contact'];
const turn = (i: number) => (i + chapters.length) % chapters.length;

export function AudioButton({ on, toggle }: { on: boolean; toggle: () => void }) {
  return (
    <button aria-label="Sound" className="audio-switch" aria-pressed={on} onClick={toggle}>
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
      <span>Sound {on ? 'on' : 'off'}</span>
    </button>
  );
}

function Signals({ chapter, frozen }: { chapter: number; frozen: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx || frozen) return;
    const dots = Array.from({ length: 155 }, () => [Math.random(), Math.random(), Math.random()]);
    let frame = 0;
    function paint(now: number) {
      if (!ctx) return;
      frame = requestAnimationFrame(paint);
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      const time = now * 0.001;
      const hero = chapter === 0;
      const portrait = w < h;
      for (const [x, y, z] of dots) {
        const f = (y + time * (0.05 + z * 0.16)) % 1;
        const beam = hero && z > 0.4;
        const px = beam
          ? (portrait ? 0.51 : 0.724) * w + (x - 0.5) * (portrait ? 0.55 : 0.3) * w
          : x * w + Math.sin(time + x * 70) * 17;
        const py = beam ? (portrait ? 0.49 : 0.83) * h - f * h * (portrait ? 0.25 : 0.38) : h * (1 - f);
        ctx.globalAlpha =
          Math.sin(f * Math.PI) *
          (0.35 + 0.38 * Math.sin(z * 380 + time) ** 2) *
          (hero || chapter === 5 ? 1 : 0.45);
        ctx.fillStyle = z > 0.32 ? '#ff9b4d' : '#cce4ef';
        ctx.fillRect(px, py, beam ? 1.15 : 1.9, beam ? 3 + z * 7 : 1.9);
      }
    }
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [chapter, frozen]);
  return <canvas ref={ref} aria-hidden="true" />;
}

type Props = Reader & {
  launch: () => void;
  on: boolean;
  toggle: () => void;
  leaving: boolean;
  paused: boolean;
};
export function Arrival({ launch, open, inspect, on, toggle, leaving, paused }: Props) {
  const [index, setIndex] = useState(0);
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const cube = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (still) return;
    let dead = false,
      cleanup: (() => void) | undefined;
    import('./cluster')
      .then(async ({ cluster }) => {
        if (dead) return;
        cleanup = await cluster(cube.current!);
        if (dead) cleanup();
      })
      .catch(() => {
        /* Keep the illustrated cover on devices without WebGL. */
      });
    return () => {
      dead = true;
      cleanup?.();
    };
  }, [still]);
  const body = useRef<HTMLElement>(null);
  const start = useRef(0);
  const wheel = useRef({ last: 0, delta: 0 });

  function go(next: number) {
    const n = turn(next);
    if (n === index) return;
    chime(n);
    setIndex(n);
  }
  function scrollStep(direction: number) {
    const el = body.current;
    if (!el) return;
    if (direction > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) return;
    if (direction < 0 && el.scrollTop > 2) return;
    go(index + direction);
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (paused || leaving || e.altKey || e.ctrlKey || e.metaKey) return;
      if (
        ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'PageUp'].includes(
          e.key
        )
      ) {
        e.preventDefault();
        if (e.repeat) return;
        if (e.key === 'Home') go(0);
        else if (e.key === 'End') go(chapters.length - 1);
        else go(index + (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) ? 1 : -1));
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  return (
    <div
      className={'control-plane' + (leaving ? ' departing' : '') + (still ? ' still' : '')}
      data-step={index}
      onTouchStart={(e) => {
        start.current = e.touches[0].clientY;
      }}
      onTouchEnd={(e) => {
        const dy = start.current - e.changedTouches[0].clientY;
        if (Math.abs(dy) > 54 && body.current && body.current.scrollHeight <= body.current.clientHeight + 2)
          scrollStep(Math.sign(dy));
      }}
      onWheel={(e) => {
        if (e.ctrlKey || paused || leaving) return;
        const now = performance.now();
        if (now - wheel.current.last < 640) return;
        wheel.current.delta += e.deltaY * (e.deltaMode ? 18 : 1);
        if (Math.abs(wheel.current.delta) < 38) return;
        const direction = Math.sign(wheel.current.delta);
        wheel.current = { last: now, delta: 0 };
        scrollStep(direction);
      }}
    >
      <div className="scenery" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {!still && <canvas ref={cube} className="cluster" aria-hidden="true" />}
      <Signals chapter={index} frozen={still || paused} />
      <header>
        <button className="brand-cp" onClick={() => go(0)} aria-label="Control Plane home">
          <svg
            viewBox="-22 -24 44 48"
            width="36"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            aria-hidden="true"
          >
            <path d="M0-21 19-11 0 0-19-11Z M-19-6 0 5 19-6M-19 0 0 11 19 0M-19 6 0 17 19 6" />
          </svg>
          Control Plane
        </button>
        <nav>
          <button onClick={() => open(2)}>Projects</button>
          <button onClick={() => open(4)}>Résumé</button>
          <button onClick={launch}>
            <Box size={15} /> 3D room
          </button>
        </nav>
        <div className="prefs">
          <button
            aria-label={still ? 'Play animation' : 'Pause animation'}
            title={still ? 'Play animation' : 'Pause animation'}
            onClick={() => setStill(!still)}
          >
            {still ? <Play /> : <Pause />}
          </button>
          <AudioButton on={on} toggle={toggle} />
        </div>
      </header>
      <section ref={body} key={index} className="chapter" aria-label={chapters[index]}>
        {index !== 0 ? (
          <Chapter index={index} open={open} inspect={inspect} />
        ) : (
          <div className="copy">
            <small>Go &nbsp; / &nbsp; Kubernetes &nbsp; / &nbsp; Open source</small>
            <h1>
              Dasmat
              <br />
              Hansda<em>.</em>
            </h1>
            <p>
              I build tools that explain why Kubernetes workloads stall. I also review Cilium networking
              changes in Kubespray.
            </p>
            <div className="choices">
              <button className="hot" onClick={() => go(1)}>
                Follow the trace <ArrowRight />
              </button>
              <button onClick={() => open(0)}>
                View portfolio <ArrowUpRight />
              </button>
            </div>
            <div className="evidence">
              <button onClick={() => open(6)}>
                <strong>{METRICS.mergedPrs}</strong> merged PRs
              </button>
              <button onClick={() => open(7)}>
                <strong>{METRICS.cncfRepos}</strong> upstream repos
              </button>
              <button onClick={() => open(1)}>
                <strong>2</strong> Krew plugins
              </button>
            </div>
          </div>
        )}
      </section>
      <footer>
        <div className="readout" aria-live="polite">
          0{index + 1} <b>/ 06</b> <span>{chapters[index]}</span>
        </div>
        <nav aria-label="Chapter navigation">
          {chapters.map((item, i) => (
            <button
              key={item}
              aria-label={item}
              aria-current={index === i ? 'step' : undefined}
              title={item}
              onClick={() => go(i)}
            >
              <i />
            </button>
          ))}
        </nav>
        <div className="arrows">
          <span>Scroll to explore</span>
          <button aria-label="Previous chapter" onClick={() => go(index - 1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next chapter" onClick={() => go(index + 1)}>
            <ArrowRight />
          </button>
        </div>
      </footer>
    </div>
  );
}
