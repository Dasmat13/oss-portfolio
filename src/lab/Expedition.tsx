import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Map,
  ShipWheel,
  Compass,
  CloudLightning,
  Sun,
  Sunset,
  X,
  Menu,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Anchor,
  BookOpen,
} from 'lucide-react';
import { Arrival, AudioButton, type Props } from './Arrival';
import { stations } from './stations';
import { METRICS } from '../data/portfolioData';
import { chime } from './audio';
import type { deck } from './deck';
import './expedition.css';

const islands = [
  ['Go Harbor', 'Tools for debugging clusters', 1],
  ['Kubernetes Keep', 'Scheduling and controllers', 6],
  ['Cloud Falls', 'Azure and certifications', 3],
  ['Upstream Summit', 'Open source and review', 7],
] as const;
type Panel = 'map' | 'index' | null;
type View = 'cover' | 'ship' | 'log';
const names = ['At the helm', 'Captain’s cabin', 'The bow', ...islands.map((p) => p[0])];
function Air({ still }: { still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (still) return;
    const canvas = ref.current!,
      g = canvas.getContext('2d');
    if (!g) return;
    let frame = 0;
    function paint(time: number) {
      frame = requestAnimationFrame(paint);
      if (!g || document.hidden) return;
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      g.clearRect(0, 0, w, h);
      const t = time * 0.001;
      for (let i = 0; i < 90; i++) {
        const u = (i * 0.618 + t * 0.07) % 1;
        g.fillStyle = 'rgba(255,207,118,' + 0.6 * Math.sin(u * Math.PI) + ')';
        g.beginPath();
        g.arc(w * ((i * 0.827 + u * 0.12) % 1), h * (1 - u * 0.74), 0.5 + (i % 3) * 0.5, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = 0; i < 9; i++) {
        const x = (((t * 0.024 + i * 0.034) % 1.4) - 0.2) * w,
          y = h * (0.15 + Math.cos(i * 7.6) * 0.044 + Math.sin(t + i) * 0.013);
        const size = 4 + (i % 4) * 1.45;
        g.lineWidth = 1.4;
        g.strokeStyle = '#251931ba';
        for (const s of [-1, 1]) {
          g.beginPath();
          g.moveTo(x, y);
          g.quadraticCurveTo(x + size * s * 0.4, y - 4, x + s * size, y - size * 0.6 * Math.sin(t * 3 + i));
          g.stroke();
        }
      }
    }
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [still]);
  return <canvas ref={ref} aria-hidden="true" />;
}
export function Expedition(props: Props) {
  const [view, setView] = useState<View>('cover'),
    [panel, show] = useState<Panel>(null);
  const [still, freeze] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [place, travel] = useState(0),
    [weather, setWeather] = useState(0),
    [fail, failed] = useState(false),
    [ready, loaded] = useState(false);
  const [seen, visit] = useState<number[]>([]);
  const canvas = useRef<HTMLCanvasElement>(null),
    engine = useRef<ReturnType<typeof deck> | null>(null);
  const [hint, label] = useState('');
  const actions = useRef<(n: number) => void>(() => {});
  function go(i: number) {
    show(null);
    setView('ship');
    travel(i);
    engine.current?.go(i);
    label('');
    if (i >= 3) visit((old) => (old.includes(i) ? old : [...old, i]));
    chime(i);
  }
  function read(n: number) {
    show(null);
    label('');
    props.open(n);
  }
  actions.current = (n) => {
    if (n === -1) show('map');
    else if (n === -2) props.launch();
    else if (n === -3) go(1);
    else if (n >= 10) {
      if (place === n - 7) read(islands[n - 10][2]);
      else go(n - 7);
    } else read(n);
  };
  useEffect(() => {
    if (view !== 'ship') return;
    let dead = false;
    loaded(false);
    failed(false);
    const el = canvas.current!;
    import('./deck')
      .then(({ deck }) => {
        if (dead) return;
        engine.current = deck(el, (n) => actions.current(n), label);
        loaded(true);
      })
      .catch(() => {
        if (!dead) failed(true);
      });
    return () => {
      dead = true;
      engine.current?.dispose();
      engine.current = null;
    };
  }, [view]);
  useEffect(() => {
    if (ready && view === 'ship') engine.current?.go(place);
  }, [ready, place, view]);
  useEffect(() => {
    engine.current?.settings(weather, still, !!panel || props.paused || props.leaving);
  }, [ready, weather, still, panel, props.paused, props.leaving]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (props.paused || props.leaving) return;
      if (e.key === 'Escape') {
        if (panel) show(null);
        else setView('cover');
      }
      if (view === 'ship' && !e.repeat && e.key.toLowerCase() === 'm') show(panel ? null : 'map');
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [view, panel, props.paused, props.leaving]);
  const down = useRef(0),
    scroll = useRef(-1000);
  if (view === 'log') return <Arrival {...props} back={() => setView('cover')} />;
  return (
    <div
      className={'expedition ' + view + (props.leaving ? ' departing' : '') + (still ? ' still' : '')}
      onWheel={(e) => {
        if (view === 'cover' && !panel && e.deltaY > 18 && performance.now() - scroll.current > 500) {
          scroll.current = performance.now();
          go(0);
        }
      }}
      onTouchStart={(e) => (down.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (view === 'cover' && !panel && down.current - e.changedTouches[0].clientY > 64) go(0);
      }}
    >
      {view === 'cover' ? (
        <Air still={still || props.paused || !!panel} />
      ) : (
        <canvas
          className="deck"
          ref={canvas}
          tabIndex={0}
          aria-label="Walk with WASD or the directional controls. Drag to look. Press M for the chart."
        />
      )}
      <div className="bridge" inert={!!panel}>
        <header>
          <button className="crest" onClick={() => setView('cover')} aria-label="Home">
            <ShipWheel />
            <span>
              Dasmat Hansda<small>Engineering portfolio</small>
            </span>
          </button>
          <nav>
            <button aria-label="Sea chart" onClick={() => show('map')}>
              <Map /> <span>Sea chart</span>
            </button>
            <button onClick={() => read(2)}>Projects</button>
            <button onClick={() => read(4)}>Résumé</button>
          </nav>
          {view === 'ship' && (
            <button
              className="round"
              aria-label="Change weather"
              title={['Sunset', 'Daylight', 'Storm'][weather]}
              onClick={() => setWeather((weather + 1) % 3)}
            >
              {weather === 0 ? <Sunset /> : weather === 1 ? <Sun /> : <CloudLightning />}
            </button>
          )}
          <button
            className="round"
            onClick={() => freeze(!still)}
            aria-label={still ? 'Play motion' : 'Pause motion'}
          >
            {still ? <Play /> : <Pause />}
          </button>
          <AudioButton on={props.on} toggle={props.toggle} />
          <button className="index" aria-label="Portfolio menu" onClick={() => show('index')}>
            <Menu />
            <span>Menu</span>
          </button>
        </header>
        {view === 'cover' ? (
          <>
            <section className="title">
              <small>Go　 /　 Kubernetes　 /　 Open source</small>
              <h1>
                Dasmat <em>Hansda</em>
              </h1>
              <p>
                I build tools to debug Kubernetes workloads and review Cilium networking changes in Kubespray.
              </p>
              <div>
                <button className="gold" onClick={() => go(0)}>
                  Board the ship <ArrowRight />
                </button>
                <button onClick={() => show('map')}>
                  <Compass />
                  Explore map
                </button>
              </div>
            </section>
            <footer className="manifest">
              <button onClick={() => read(6)}>
                <b>{METRICS.mergedPrs}</b> Merged PRs
              </button>
              <button onClick={() => read(7)}>
                <b>{METRICS.cncfRepos}</b> Upstream repos
              </button>
              <button onClick={() => read(1)}>
                <b>2</b> Krew plugins
              </button>
              <button aria-label="Read my story" className="log" onClick={() => setView('log')}>
                <BookOpen /> Read my story <ArrowUpRight />
              </button>
            </footer>
          </>
        ) : (
          <>
            {!ready && !fail && <div className="getting">Boarding…</div>}
            {fail && (
              <div className="getting">
                3D needs WebGL 2. <button onClick={() => show('map')}>Open sea chart</button>
              </div>
            )}
            <div className="bearing">
              <small>
                {weather === 2 ? 'Storm' : weather === 1 ? 'Daylight' : 'Sunset'}　·　{seen.length}/4 islands
              </small>
              <h2>{names[place]}</h2>
            </div>
            {place === 1 && (
              <div className="cabin-actions">
                <button onClick={() => read(3)}>Credentials</button>
                <button onClick={() => read(4)}>Résumé</button>
              </div>
            )}
            {hint && <output>{hint}</output>}
            <div className="walk">
              {['w', 'a', 's', 'd'].map((key, i) => {
                const Icon = [ChevronUp, ChevronLeft, ChevronDown, ChevronRight][i];
                return (
                  <button
                    key={key}
                    aria-label={['Forward', 'Left', 'Backward', 'Right'][i]}
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      engine.current?.move(key, true);
                    }}
                    onLostPointerCapture={() => engine.current?.move(key, false)}
                  >
                    <Icon />
                  </button>
                );
              })}
            </div>
            <footer className="aboard">
              <small>WASD to walk　/　Drag to look</small>
              <div>
                <button onClick={() => go(place === 0 ? 1 : 0)}>
                  <ShipWheel />
                  {place === 0 ? 'Cabin' : 'Helm'}
                </button>
                {place === 1 ? (
                  <button className="gold" onClick={props.launch}>
                    Workstation <ArrowRight />
                  </button>
                ) : place >= 3 ? (
                  <button className="gold" onClick={() => read(islands[place - 3][2])}>
                    {stations[islands[place - 3][2]].name}
                    <ArrowRight />
                  </button>
                ) : (
                  <button className="gold" onClick={() => go(place === 2 ? 1 : 2)}>
                    {place === 2 ? 'Cabin' : 'Bow'}
                    <ArrowRight />
                  </button>
                )}
                <button onClick={() => show('map')}>
                  <Map />
                  Map
                </button>
              </div>
              <button onClick={() => setView('cover')}>
                <Anchor />
                Home
              </button>
            </footer>
          </>
        )}
      </div>
      {panel && (
        <div
          className="sheet"
          onClick={(e) => {
            if (e.target === e.currentTarget) show(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={panel === 'map' ? 'Sea chart' : 'Portfolio menu'}
          >
            <header>
              <h2>{panel === 'map' ? 'Sea chart' : 'Portfolio'}</h2>
              <button autoFocus aria-label="Close menu" className="round" onClick={() => show(null)}>
                <X />
              </button>
            </header>
            {panel === 'map' ? (
              <>
                <div className="chart">
                  {islands.map(([name, sub, n], i) => (
                    <button key={n} onClick={() => (fail ? read(n) : go(i + 3))}>
                      <span>
                        {seen.includes(i + 3) ? '✓ ' : ''}
                        {name}
                      </span>
                      <small>{sub}</small>
                    </button>
                  ))}
                </div>
                <p>Choose an island to sail there.　{seen.length} of 4 visited.</p>
              </>
            ) : (
              <div className="links">
                {stations.map((s, i) => (
                  <button key={s.id} onClick={() => read(i)}>
                    {s.name}
                    <ArrowUpRight />
                  </button>
                ))}
                <button onClick={() => go(1)}>Captain’s cabin</button>
                <button
                  onClick={() => {
                    show(null);
                    props.launch();
                  }}
                >
                  3D studio
                </button>
                <button
                  onClick={() => {
                    show(null);
                    setView('log');
                  }}
                >
                  My story
                </button>
                <button onClick={() => show('map')}>Sea chart</button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
