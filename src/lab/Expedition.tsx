import { Challenge, Route, Story } from './Crossing';
import './live.css';
import { Odyssey } from './Odyssey';
import { merges, recall, save } from './ledger';
import { ports } from './ports';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Map,
  ShipWheel,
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
import './winds.css';
import type { tide } from './tide';

const islands = [
  ['Go Harbor', 'Tools for debugging clusters', 1],
  ['Kubernetes Keep', 'Scheduling and controllers', 6],
  ['Cloud Falls', 'Azure and certifications', 3],
  ['Upstream Summit', 'Open source and review', 7],
] as const;
type Panel = 'adventure' | 'quest' | 'map' | 'index' | null;
type View = 'cover' | 'ship' | 'log';
const names = ['At the helm', 'Captain’s cabin', 'The bow', ...islands.map((p) => p[0])];
function Air({ still, scene }: { still: boolean; scene: number }) {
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
      if (scene === 1) {
        g.strokeStyle = '#b4eaff63';
        g.lineWidth = 0.8;
        g.beginPath();
        for (let i = 0; i < 230; i++) {
          const u = (i * 0.371 + t * (0.66 + (i % 4) * 0.11)) % 1,
            x = ((i * 0.618 - u * 0.15 + 1) % 1) * w;
          g.moveTo(x, u * h);
          g.lineTo(x - 4, u * h + 14);
        }
        g.stroke();
        for (let i = 0; i < 42; i++) {
          const u = (0.39 * i + t * (0.052 + 0.004 * (i % 7))) % 1;
          const x = ((0.618 * i) % 1) * w + Math.sin(u * 8) * 4,
            y = u * h;
          g.beginPath();
          g.ellipse(x, y, 1 + (i % 4), 2 + (i % 5), 0.14, 0, Math.PI * 2);
          g.fillStyle = '#cee9ff20';
          g.fill();
          g.beginPath();
          g.arc(x - 1, y + 1, 1 + (i % 3), 0, 1.3);
          g.stroke();
        }
        return;
      }
      if (scene === 4 || scene === 3) {
        if (scene === 4)
          for (let i = 0; i < 5; i++) {
            const ph = (t * 0.21 + i * 0.184) % 1;
            if (ph > 0.24) continue;
            const x = (i * 0.179 + ph) * w,
              y = (i * 0.026 + ph * 0.65) * h;
            g.strokeStyle = 'rgba(220,255,255,' + Math.sin(ph * 13) + ')';
            g.lineWidth = 1.3;
            g.beginPath();
            g.moveTo(x - 68, y - 31);
            g.lineTo(x, y);
            g.stroke();
          }
        for (let i = 0; i < 140; i++) {
          const x = ((i * 0.641 + Math.sin(i + t) * 0.008) % 1) * w,
            y = ((i * 0.393 + t * (0.014 + (i % 3) * 0.018)) % 1) * h;
          g.fillStyle = 'rgba(211,248,255,' + (0.36 + Math.sin(t + i) * 0.26) + ')';
          g.beginPath();
          g.arc(x, y, (i % 4) * 0.65, 0, Math.PI * 2);
          g.fill();
        }
        return;
      }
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
  }, [still, scene]);
  return <canvas ref={ref} aria-hidden="true" />;
}
export function Expedition(
  props: Props & { solved: number[]; earn: (n: number) => void; unlock: () => void },
) {
  const [sailing, sail] = useState(false);
  const [available, enable] = useState(false);
  const [landed, land] = useState(() => recall('ports').filter((n) => n < 5));
  const [won, mark] = useState(() => recall('marks').filter((n) => n < 7));
  const [pigment, dye] = useState(() => Math.min(4, recall('color')[0] || 0));
  const [start, begin] = useState(10);
  const [climate, change] = useState(() => {
    const h = new Date().getHours();
    return h < 5 || h >= 20 ? 2 : h < 8 ? 4 : h < 17 ? 0 : 1;
  });
  const [stage, setStage] = useState(10);
  const [opening, introduce] = useState(true);
  useEffect(() => {
    if (!available) return;
    const timeout = setTimeout(() => introduce(false), 3100);
    return () => clearTimeout(timeout);
  }, [available]);
  function adventure(n: number) {
    if (view === 'ship') setView('cover');
    setStage(n);
    begin(n);
    show('adventure');
  }
  useEffect(() => save('ports', landed), [landed]);
  useEffect(() => save('marks', won), [won]);

  const ocean = useRef<HTMLCanvasElement>(null);
  const fleet = useRef<ReturnType<typeof tide> | null>(null);
  const [index, setIndex] = useState(0);
  const [quiz, ask] = useState(0);
  const [direction, turn] = useState(1);
  const jump = useCallback(
    (n: number) => {
      sail(false);
      const i = (n + 5) % 5;
      turn(n > index ? 1 : -1);
      setIndex(i);
      chime(i);
    },
    [index],
  );
  function play(n: number) {
    ask(n);
    show('quest');
  }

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
  const oceanActive = view === 'cover';
  useEffect(() => {
    const target =
      panel === 'adventure' ? ([1, 2, 3, 4, 5, 3, 2, 0, 5, 0, 0, 3, 2, 4, 4, 6, 0, 6][stage] ?? 0) : index;
    fleet.current?.chapter(
      stage === 15 && panel === 'adventure' && (won.length < 7 || !recall('extras').includes(12))
        ? 0
        : target,
    );
    fleet.current?.skyMode(target ? [0, 3, 1, 0, 2, 4, 2][target] : sailing ? 0 : climate);
  }, [available, oceanActive, sailing, climate, index, stage, panel, won.length]);
  useEffect(() => {
    if (available && oceanActive) fleet.current?.dye(pigment);
    save('color', [pigment]);
  }, [available, pigment, oceanActive]);
  useEffect(() => {
    if (!oceanActive || index !== 0 || still || panel || sailing || props.paused) return;
    const id = window.setInterval(() => change((n) => (n + 1) % 5), 24000);
    return () => clearInterval(id);
  }, [oceanActive, index, still, panel, sailing, props.paused, climate]);
  useEffect(() => {
    if (!oceanActive) return;
    let dead = false;
    enable(false);
    import('./tide')
      .then(({ tide }) => {
        if (dead) return;
        fleet.current = tide(ocean.current!, (id) => {
          begin(id);
          show('adventure');
          land((old) => (old.includes(id) ? old : [...old, id]));
          if (id === 4) return;
          sail(false);
          setIndex(id + 1);
          chime(id + 1);
        });
        enable(true);
      })
      .catch(() => {
        if (!dead) {
          enable(false);
          sail(false);
        }
      });
    return () => {
      dead = true;
      fleet.current?.dispose();
      fleet.current = null;
    };
  }, [oceanActive]);
  useEffect(() => {
    fleet.current?.settings(
      sailing && panel !== 'adventure',
      still,
      (!!panel && (panel !== 'adventure' || stage === -1)) || props.paused || props.leaving,
    );
  }, [sailing, still, panel, props.paused, props.leaving, available, index, stage]);
  function go(i: number) {
    sail(false);
    show(null);
    setView('ship');
    travel(i);
    if (i >= 3) setIndex(i - 2);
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
      if (props.paused || props.leaving || panel === 'adventure') return;
      if (
        view === 'cover' &&
        !sailing &&
        !panel &&
        !e.repeat &&
        !e.metaKey &&
        !e.ctrlKey &&
        ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)
      ) {
        e.preventDefault();
        jump(
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? 4
              : index + (['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1),
        );
      }
      if (e.key === 'Escape') {
        if (panel) show(null);
        else if (sailing) sail(false);
        else setView('cover');
      }
      if (view === 'ship' && !e.repeat && e.key.toLowerCase() === 'm') show(panel ? null : 'map');
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [view, panel, props.paused, props.leaving, index, jump, sailing]);
  const down = useRef([0, 0]),
    scroll = useRef(-1000);
  if (view === 'log') return <Arrival {...props} back={() => setView('cover')} />;
  return (
    <div
      data-scene={index}
      data-climate={index ? [0, 3, 1, 0, 2][index] : sailing ? 0 : climate}
      className={
        'expedition ' +
        view +
        (sailing ? ' sailing' : '') +
        (props.leaving ? ' departing' : '') +
        (still ? ' still' : '')
      }
      onWheel={(e) => {
        if (
          view === 'cover' &&
          !sailing &&
          !panel &&
          !props.paused &&
          !e.ctrlKey &&
          Math.abs(e.deltaY) > 8 &&
          performance.now() - scroll.current > 740
        ) {
          scroll.current = performance.now();
          jump(index + Math.sign(e.deltaY));
        }
      }}
      onTouchStart={(e) => (down.current = [e.touches[0].clientX, e.touches[0].clientY])}
      onTouchEnd={(e) => {
        if (view !== 'cover' || sailing || panel || props.paused || e.touches.length) return;
        const x = down.current[0] - e.changedTouches[0].clientX,
          y = down.current[1] - e.changedTouches[0].clientY;
        const delta = Math.abs(x) > Math.abs(y) ? x : y;
        if (Math.abs(delta) > 52) jump(index + Math.sign(delta));
      }}
    >
      {view === 'cover' ? (
        <>
          <div className="fallback-sea" />
          {oceanActive && (
            <canvas
              className={'tide ' + (available ? 'active' : '')}
              ref={ocean}
              aria-hidden="true"
              onPointerDown={(e) => fleet.current?.sail(e.clientX / innerWidth, e.clientY / innerHeight)}
            />
          )}
          <div className="haze" />
          {opening && !still && !index && !sailing && available && (
            <button
              className="skip-voyage"
              onClick={() => {
                fleet.current?.skip();
                introduce(false);
              }}
            >
              Skip intro
            </button>
          )}
          {!index && !sailing && (
            <div className="skyfx" aria-hidden="true">
              <i />
              {climate === 2 &&
                merges.map((pr, i) => (
                  <b
                    key={pr.url}
                    style={{ left: ((i * 0.618) % 1) * 100 + '%', top: ((i * 0.317) % 1) * 100 + '%' }}
                  />
                ))}
            </div>
          )}
          <Air
            scene={index === 0 && climate === 2 ? 4 : index === 0 && climate === 3 ? 1 : index}
            still={still || props.paused || !!panel || sailing}
          />
          <div key={index} className={'sea-cut ' + (direction < 0 ? 'reverse' : '')} aria-hidden="true" />
        </>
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
          <button
            className="crest"
            onClick={() => {
              sail(false);
              setIndex(0);
              setView('cover');
            }}
            aria-label="Home"
          >
            <ShipWheel />
            <span>
              Dasmat Hansda<small>Odisha · India</small>
            </span>
          </button>
          <nav>
            <button aria-label="Sea chart" onClick={() => show('map')}>
              <Map /> <span>Sea chart</span>
            </button>
            <button onClick={() => adventure(9)}>Recruiter</button>
            {view === 'cover' && !index && !sailing && (
              <button aria-label="Cycle sky" className="seasons" onClick={() => change((climate + 1) % 5)}>
                <Sunset />
                {['Day', 'Sunset', 'Night', 'Storm', 'Dawn'][climate]}
              </button>
            )}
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
        {sailing ? (
          <>
            <div className="archipelago">
              {ports.map((port, i) => (
                <button
                  key={port.name}
                  onClick={() => fleet.current?.sail(i % 2 ? 0.8 : 0.2, i < 2 ? 0.32 : 0.72, i)}
                >
                  <span>{landed.includes(i) ? '✓' : '0' + (i + 1)}</span>
                  {['Go Harbor', 'Kubernetes Kingdom', 'Cloud City', 'Open Source Castle'][i]}
                </button>
              ))}
            </div>
            <div className="sail-tools">
              <button onClick={() => adventure(5)}>Dive</button>
              <button onClick={() => fleet.current?.sail(0.5, 0.29, 4)}>
                {landed.includes(4) ? '✓ ' : ''}Odisha Island
              </button>
              <button onClick={() => adventure(7)}>Shipyard</button>
            </div>
            <footer className="pilot-bar">
              <button onClick={() => sail(false)}>
                <ChevronLeft /> Return
              </button>
              {landed.length === 5 ? (
                <button className="gold" onClick={props.launch}>
                  Enter studio <ArrowRight />
                </button>
              ) : (
                <span>Tap the sea or use WASD to sail · {landed.length}/5 ports</span>
              )}
              <button onClick={() => go(0)}>
                <ShipWheel /> Board ship
              </button>
            </footer>
          </>
        ) : view === 'cover' ? (
          <>
            {index > 0 ? (
              <Story
                resume={
                  landed.length
                    ? () => {
                        setIndex(0);
                        sail(true);
                      }
                    : undefined
                }
                id={index - 1}
                won={props.solved.includes(index - 1)}
                play={() => play(index - 1)}
                board={() => go(index + 2)}
                open={read}
              />
            ) : (
              <section className="title">
                <small>Open source engineer</small>
                <h1>
                  Dasmat <em>Hansda</em>
                </h1>
                <p>I build Go tools for Kubernetes and review Cilium networking changes in Kubespray.</p>
                <button className="proof" onClick={() => read(6)}>
                  {METRICS.mergedPrs} merged PRs　·　{METRICS.cncfRepos} upstream repos <ArrowUpRight />
                </button>
                <div>
                  <button className="gold" onClick={() => (available ? sail(true) : jump(1))}>
                    {available ? 'Set sail' : 'Start the story'} <ArrowRight />
                  </button>
                  <button onClick={() => go(0)}>
                    <ShipWheel /> Board ship
                  </button>
                </div>
              </section>
            )}
            {index > 0 && (
              <button className="shore-link" onClick={() => adventure(index - 1)}>
                Explore island →
              </button>
            )}
            <footer className="manifest">
              <div className="chapter-id">
                <small>0{index + 1}　/　05</small>
                <span>{index ? ports[index - 1].name : 'Scroll for story'}</span>
              </div>
              <Route index={index} solved={props.solved} jump={jump} />
              <button aria-label="Open Odyssey" className="log atlas-launch" onClick={() => adventure(10)}>
                <BookOpen /> Odyssey {won.length > 0 && won.length + '/7'}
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
            {place >= 3 && (
              <button className="at-port" onClick={() => play(place - 3)}>
                {props.solved.includes(place - 3) ? '✓ Solved' : 'Island challenge'}
              </button>
            )}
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
      {panel === 'quest' && (
        <Challenge
          key={quiz}
          id={quiz}
          close={() => show(null)}
          solved={props.solved}
          earn={() => props.earn(quiz)}
          unlock={() => {
            show(null);
            props.unlock();
          }}
          next={() => {
            const n = [1, 2, 3].map((v) => (v + quiz) % 4).find((v) => !props.solved.includes(v));
            if (n === undefined) return;
            if (view === 'ship') go(n + 3);
            else jump(n + 1);
            show(null);
          }}
        />
      )}
      {panel === 'adventure' && (
        <Odyssey
          start={start}
          stage={setStage}
          close={() => show(null)}
          still={still}
          won={won}
          earn={(n) => mark((old) => (old.includes(n) ? old : [...old, n]))}
          read={read}
          color={pigment}
          dye={dye}
          demos={() => {
            show(null);
            sail(false);
            setView('log');
          }}
        />
      )}
      {panel && panel !== 'quest' && panel !== 'adventure' && (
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
                        {props.solved.includes(i) ? '★ ' : seen.includes(i + 3) ? '✓ ' : ''}
                        {name}
                      </span>
                      <small>{sub}</small>
                    </button>
                  ))}
                </div>
                <button className="gold" onClick={() => adventure(10)}>
                  Explore all missions →
                </button>
                <p>Choose an island to sail there.　{seen.length} of 4 visited.</p>
              </>
            ) : (
              <div className="links">
                {document.fullscreenEnabled && (
                  <button
                    onClick={() => {
                      const task = document.fullscreenElement
                        ? document.exitFullscreen()
                        : document.documentElement.requestFullscreen();
                      void task.catch(() => {});
                      show(null);
                    }}
                  >
                    Fullscreen
                  </button>
                )}
                <button onClick={() => adventure(14)}>Ask the Captain</button>
                <button onClick={() => adventure(10)}>Odyssey atlas</button>
                <button onClick={() => adventure(9)}>Recruiter view</button>
                <button onClick={() => adventure(7)}>Shipyard</button>
                <button
                  onClick={() => {
                    change((climate + 1) % 5);
                    show(null);
                    setIndex(0);
                    sail(false);
                    setView('cover');
                  }}
                >
                  Sky · {['Day', 'Sunset', 'Night', 'Storm', 'Sunrise'][climate]} →
                </button>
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
