import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Volume2,
  VolumeX,
  Compass,
  Box,
  Pause,
  Play,
} from 'lucide-react';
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

export type Props = Reader & {
  launch: () => void;
  on: boolean;
  toggle: () => void;
  leaving: boolean;
  paused: boolean;
};
export function Arrival({
  launch,
  open,
  inspect,
  on,
  toggle,
  leaving,
  paused,
  back,
}: Props & { back?: () => void }) {
  const [index, setIndex] = useState(0);
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const backdrop = useRef<HTMLCanvasElement>(null);
  const sea = useRef<ReturnType<typeof import('./ocean').ocean> | null>(null);
  const course = useRef(0);
  useEffect(() => {
    let dead = false;
    const canvas = backdrop.current!;
    import('./ocean')
      .then(({ ocean }) => {
        if (dead || !canvas.getContext('webgl2', { alpha: true, antialias: true })) return;
        sea.current = ocean(canvas);
        sea.current.go(course.current);
      })
      .catch(() => {
        /* The illustrated panorama remains available without WebGL. */
      });
    return () => {
      dead = true;
      sea.current?.dispose();
      sea.current = null;
    };
  }, []);
  useEffect(() => {
    course.current = [0, 1, 3, 2, 1, 2][index];
    sea.current?.go(course.current);
  }, [index]);
  const body = useRef<HTMLElement>(null);
  const start = useRef({ x: 0, y: 0 });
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
        start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        if (paused || leaving || e.touches.length) return;
        const dx = start.current.x - e.changedTouches[0].clientX;
        const dy = start.current.y - e.changedTouches[0].clientY;
        if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy)) {
          go(index + Math.sign(dx));
          return;
        }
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
      <canvas ref={backdrop} aria-hidden="true" data-paused={still || paused || leaving} />
      <header>
        <button className="brand-cp" onClick={back ?? (() => go(0))} aria-label="Portfolio home">
          <Compass size={28} /> <span>{back ? 'Back to ship' : 'Dasmat Hansda'}</span>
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
              <em>Hansda</em>
            </h1>
            <p>
              I build Go tools to explain why Kubernetes workloads stall and review Cilium networking changes
              in Kubespray.
            </p>
            <div className="choices">
              <button className="hot" onClick={() => go(1)}>
                Set sail <ArrowRight />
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
          <button aria-label="Previous chapter" onClick={() => go(index - 1)}>
            <ArrowLeft />
          </button>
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
          <button aria-label="Next chapter" onClick={() => go(index + 1)}>
            <ArrowRight />
          </button>
        </nav>
        <span className="scroll-note">Scroll to explore</span>
      </footer>
    </div>
  );
}
