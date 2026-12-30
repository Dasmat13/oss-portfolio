import type { BathSettings, Fixture } from './water';
import { ShowerHead, Droplets, Sparkles, Palette, DoorClosed } from 'lucide-react';
import { recall, save } from './ledger';
import { lazy, Suspense, useCallback } from 'react';
import type { Action, App } from './Desktop';
import { playRecord } from './beats';
import { Monitor, Bath, Lightbulb, PanelsLeftRight, DoorOpen } from 'lucide-react';
const Voyage = lazy(() => import('./Voyage').then((m) => ({ default: m.Voyage })));
const Desktop = lazy(() => import('./Desktop').then((m) => ({ default: m.Desktop })));
import type { Reader } from './Chapters';
import { AudioButton } from './Arrival';
import { Expedition } from './Expedition';
import { sound, chime } from './audio';
import type { Report } from './flight';
import { Rocket, Pause, Play } from 'lucide-react';
import './odyssey.css';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Scan,
  Search,
  LayoutGrid,
  RotateCcw,
  X,
} from 'lucide-react';
import { stations } from './stations';
import type { pilot } from './pilot';

type Props = Reader & { paused: boolean; search: () => void; visited: Set<string> };

export function Lab({ paused, open, inspect, search, visited }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof pilot> | null>(null);
  const [closed, closeCurtains] = useState(() => recall('studio').includes(4));
  const [lights, setLights] = useState(() => !recall('studio').includes(5));
  const [fixtures, setFixtures] = useState<BathSettings>({ shower: false, tap: false, wipe: 0, door: false });
  const [presets, showPresets] = useState(false);
  const toggleFixture = useCallback((key: Fixture) => {
    setFixtures((f) => (key === 'wipe' ? { ...f, wipe: f.wipe + 1 } : { ...f, [key]: !f[key] }));
  }, []);
  const bathroomChange = useCallback((inside: boolean) => {
    setBath(inside);
    showPresets(false);
    if (!inside) setFixtures((f) => ({ ...f, door: false, tap: false, shower: false }));
  }, []);
  const [bath, setBath] = useState(false);
  const [focus, setFocus] = useState(0);
  const [menu, setMenu] = useState(false);
  const [status, setStatus] = useState<'loading' | 'live' | 'fallback'>('loading');
  const [boarding, setBoarding] = useState(true);
  const [loadLab, setLoadLab] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [audio, setAudio] = useState(false);
  const [mode, setMode] = useState<'lab' | 'brief' | 'flying' | 'pause' | 'finish'>('lab');
  const [report, setReport] = useState<Report>({ passed: 0, hits: 0, total: 8, complete: false });
  const [advanced, setAdvanced] = useState(false);
  const [best, setBest] = useState([0, 0]);
  const [voyage, setVoyage] = useState(false);
  const [app, setApp] = useState<App | null>(null);
  const [found, foundSet] = useState<number[]>([]);
  const [solved, solve] = useState(() => recall('quiz').filter((n) => n < 4));
  useEffect(() => save('quiz', solved), [solved]);
  const [theme, style] = useState(() => recall('studio').find((i) => i < 4) ?? 3);
  useEffect(() => {
    save('studio', [theme, ...(closed ? [4] : []), ...(lights ? [] : [5])]);
  }, [theme, closed, lights]);
  useEffect(() => {
    if (status !== 'live') return;
    engine.current?.settings(fixtures);
  }, [fixtures, status]);
  useEffect(() => {
    if (status !== 'live') return;
    if (theme === 3) engine.current?.clockMode();
    else engine.current?.theme(theme);
  }, [status, theme]);
  const [intro, setIntro] = useState(false);
  const [notice, say] = useState('');
  const stop = useRef<(() => void) | null>(null);
  const [playing, spin] = useState(false);
  const timer = useRef(0);
  const notify = useCallback((message: string) => {
    say(message);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => say(''), 3200);
  }, []);
  const record = useCallback(() => {
    if (stop.current) {
      stop.current();
      stop.current = null;
    } else stop.current = playRecord();
    spin(!!stop.current);
    engine.current?.record(!!stop.current);
    notify(stop.current ? 'Now playing · Night Bus, 80 BPM' : 'Record stopped');
  }, [notify]);
  useEffect(
    () => () => {
      stop.current?.();
      clearTimeout(timer.current);
    },
    []
  );
  const act = useCallback(
    (a: Action) => {
      setMenu(false);
      if (a === 'Voyage') setVoyage(true);
      else if (a === 'Badges') open(3);
      else if (a === 'Learning') open(5);
      else if (a === 'Snapshot') engine.current?.capture();
      else if (a === 'Record') record();
      else setApp(a);
    },
    [open, record]
  );
  const pickup = useCallback((i: number) => foundSet((prev) => (prev.includes(i) ? prev : [...prev, i])), []);
  useEffect(() => {
    if (found.length)
      notify(
        found.length === 5
          ? 'Aurora unlocked · DasmatOS → Studio'
          : found.length + ' / 5 technology marks collected'
      );
  }, [found, notify]);
  const blocked =
    voyage ||
    paused ||
    app !== null ||
    menu ||
    (boarding && !leaving) ||
    (mode !== 'lab' && mode !== 'flying');
  function toggle() {
    sound(!audio);
    setAudio(!audio);
  }
  function launch() {
    if (leaving) return;
    setIntro(true);
    setLoadLab(true);
    chime(0, true);
    setLeaving(true);
    window.setTimeout(
      () => {
        setBoarding(false);
        setLeaving(false);
      },
      matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 720
    );
  }
  function fly(hard: boolean) {
    setAdvanced(hard);
    setReport({ passed: 0, hits: 0, total: hard ? 12 : 8, complete: false });
    chime(2, true);
    engine.current?.fly(hard, (r) => {
      setReport(r);
      if (r.complete) {
        setMode('finish');
        setBest((previous) => previous.map((n, i) => (i === Number(hard) ? Math.max(n, r.hits) : n)));
        chime(3, true);
      }
    });
    setMode('flying');
  }
  function land() {
    engine.current?.land();
    setMode('lab');
  }
  useEffect(() => {
    engine.current?.mark(visited);
  }, [visited, status]);
  useEffect(() => {
    if (paused && mode === 'flying') setMode('pause');
    const hide = () => {
      if (document.hidden && mode === 'flying') setMode('pause');
    };
    document.addEventListener('visibilitychange', hide);
    return () => document.removeEventListener('visibilitychange', hide);
  }, [mode, paused, app, intro, voyage]);
  useEffect(() => {
    if (!intro || boarding) return;
    if (status === 'fallback') {
      setIntro(false);
      return;
    }
    if (status === 'live' && theme === 2) engine.current?.theme(2);
    if (status === 'live')
      engine.current?.enter(() => {
        setIntro(false);
        notify('Tap a monitor to explore · Collect five floating marks');
      });
  }, [intro, boarding, status, notify, theme]);
  useEffect(() => {
    if (status === 'live') {
      engine.current?.curtains(closed);
      engine.current?.roomPower(lights);
    }
  }, [status, closed, lights]);
  const blockRef = useRef(blocked);
  useEffect(() => {
    if (!loadLab) return;
    let alive = true;
    const canvas = ref.current!;
    const fallback = () => setStatus('fallback');
    canvas.addEventListener('webglcontextlost', fallback);
    import('./pilot')
      .then(({ pilot }) => {
        if (!alive) return;
        engine.current = pilot(canvas, open, setFocus, act, pickup, bathroomChange, toggleFixture);
        engine.current.pause(blockRef.current);
        setStatus('live');
      })
      .catch((error) => {
        console.warn('Lab rendering unavailable', error);
        if (alive) fallback();
      });
    return () => {
      alive = false;
      engine.current?.dispose();
      canvas.removeEventListener('webglcontextlost', fallback);
    };
  }, [open, loadLab, act, pickup, bathroomChange, toggleFixture]);
  useEffect(() => {
    blockRef.current = blocked;
    engine.current?.pause(blocked);
    if (!blocked) ref.current?.focus({ preventScroll: true });
  }, [blocked]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (paused) return;
      if (e.key === 'Escape') {
        if (voyage) {
          setVoyage(false);
          return;
        }
        if (app) {
          setApp(null);
          return;
        }
        if (intro) {
          engine.current?.skip();
          return;
        }
        if (mode === 'flying') setMode('pause');
        else if (mode === 'pause') setMode('flying');
        else if (mode !== 'lab') land();
        else setMenu(false);
      }
      if (e.code === 'Space' && document.activeElement === ref.current) {
        e.preventDefault();
        if (mode === 'flying') setMode('pause');
        else if (mode === 'pause') setMode('flying');
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [mode, paused, app, intro, voyage]);
  const show = menu || status === 'fallback';
  return (
    <main className="lab" inert={paused}>
      <canvas
        ref={ref}
        tabIndex={0}
        aria-label="First-person room. Drag to look, WASD to walk, scroll to cycle through screens, Enter to open."
      />
      {boarding && (
        <Expedition
          solved={solved}
          earn={(id) => solve((prev) => (prev.includes(id) ? prev : [...prev, id]))}
          unlock={() => {
            style(2);
            launch();
          }}
          on={audio}
          toggle={toggle}
          launch={launch}
          leaving={leaving}
          open={open}
          inspect={inspect}
          paused={paused}
        />
      )}
      {intro && !boarding && (
        <div className="approach">
          <span>Approaching Studio 13</span>
          <button
            onClick={() => {
              engine.current?.skip();
              setIntro(false);
            }}
          >
            Skip intro →
          </button>
        </div>
      )}
      {voyage && (
        <Suspense fallback={<div className="boot">Setting sail…</div>}>
          <Voyage paused={paused} open={open} exit={() => setVoyage(false)} />
        </Suspense>
      )}
      {app && (
        <Suspense fallback={<div className="boot">Starting DasmatOS…</div>}>
          <Desktop
            islandReward={solved.length === 4}
            initial={app}
            found={found}
            open={open}
            theme={theme}
            setTheme={(i) => {
              style(i);
              if (i === 3) engine.current?.clockMode();
              else engine.current?.theme(i);
            }}
            record={record}
            playing={playing}
            capture={() => engine.current?.capture()}
            exit={() => setApp(null)}
            fly={() => {
              setApp(null);
              setMode('brief');
            }}
          />
        </Suspense>
      )}
      {mode === 'lab' ? (
        <div
          inert={boarding || intro || !!app || voyage}
          style={{ visibility: intro || app || voyage ? 'hidden' : undefined }}
        >
          <header className="flight-top">
            <button
              className="lab-brand"
              onClick={() => {
                engine.current?.home();
                setBoarding(true);
                setMenu(false);
              }}
              aria-label="Return to sailing homepage"
            >
              <span>DH</span>
              <div>
                Dasmat Hansda<small>RETURN TO SEA</small>
              </div>
            </button>
            <div className="visited">
              {visited.size === 8 ? 'All stations explored' : visited.size + ' / 8 explored'}
              <div>
                {stations.map((s) => (
                  <i key={s.id} className={visited.has(s.id) ? 'found' : ''} />
                ))}
              </div>
            </div>
            <button
              className="os-launch"
              title="DasmatOS"
              aria-label="DasmatOS"
              onClick={() => act('Welcome')}
            >
              <Monitor size={17} />
              <span>DasmatOS</span>
            </button>
            <AudioButton on={audio} toggle={toggle} />
            {status === 'live' && (
              <button
                className="launch-flight"
                aria-label="Flight deck"
                onClick={() => {
                  setMenu(false);
                  setMode('brief');
                }}
              >
                <Rocket size={17} />
                <span>{visited.size === 8 ? 'Eclipse unlocked' : 'Flight deck'}</span>
              </button>
            )}
            <button aria-label="Reset view" title="Reset view" onClick={() => engine.current?.home()}>
              <RotateCcw size={17} />
            </button>
            <button aria-label="Search" title="Search (Ctrl K)" onClick={search}>
              <Search size={18} />
            </button>
            <button className="index-btn" onClick={() => setMenu((v) => !v)}>
              <LayoutGrid size={17} /> Stations
            </button>
          </header>
          {status === 'loading' && <div className="boot">Setting up the desk…</div>}
          {!show && status === 'live' && (
            <>
              {visited.size === 8 && (
                <button className="unlocked" onClick={() => setMode('brief')}>
                  All stations explored · Fly Eclipse ↗
                </button>
              )}
              {presets && !bath && (
                <section className="mood-list" aria-label="Lighting presets">
                  {['Rainy night', 'Sunrise', 'Aurora', 'Local time · IST'].map((name, i) => (
                    <button
                      key={name}
                      aria-pressed={theme === i}
                      disabled={i === 2 && solved.length < 4 && found.length < 5 && theme !== 2}
                      title={
                        i === 2
                          ? 'Earn Aurora through the four island challenges or five studio marks'
                          : undefined
                      }
                      onClick={() => {
                        style(i);
                        if (i === 3) engine.current?.clockMode();
                        else engine.current?.theme(i);
                        closeCurtains(false);
                        setLights(true);
                        showPresets(false);
                      }}
                    >
                      {name}
                    </button>
                  ))}
                </section>
              )}
              <nav className="suite-controls" aria-label="Studio switches">
                {bath ? (
                  <>
                    <button onClick={() => toggleFixture('shower')} aria-pressed={fixtures.shower}>
                      <ShowerHead size={16} />
                      {fixtures.shower ? 'Stop shower' : 'Start shower'}
                    </button>
                    <button onClick={() => toggleFixture('tap')} aria-pressed={fixtures.tap}>
                      <Droplets size={16} />
                      {fixtures.tap ? 'Stop tap' : 'Run tap'}
                    </button>
                    <button onClick={() => toggleFixture('wipe')}>
                      <Sparkles size={16} />
                      Wipe mirror
                    </button>
                    <button onClick={() => toggleFixture('door')} aria-pressed={fixtures.door}>
                      <DoorClosed size={16} />
                      {fixtures.door ? 'Open door' : 'Close door'}
                    </button>
                  </>
                ) : (
                  <>
                    <button aria-expanded={presets} onClick={() => showPresets((v) => !v)}>
                      <Palette size={16} />
                      Lighting
                    </button>
                    <button
                      aria-label={closed ? 'Open curtains' : 'Close curtains'}
                      onClick={() => closeCurtains(!closed)}
                    >
                      <PanelsLeftRight size={16} />
                      {closed ? 'Open curtains' : 'Close curtains'}
                    </button>
                    <button
                      aria-label={lights ? 'Turn room lights off' : 'Turn room lights on'}
                      onClick={() => setLights(!lights)}
                    >
                      <Lightbulb size={16} />
                      {lights ? 'Lights off' : 'Lights on'}
                    </button>
                  </>
                )}
                <button onClick={() => engine.current?.bathroom()}>
                  {bath ? <DoorOpen size={16} /> : <Bath size={16} />}
                  {bath ? 'Back to studio' : 'Bathroom'}
                </button>
              </nav>
              <div className="reticle" aria-hidden="true" />
              <div className="touch-pad">
                {['w', 'a', 's', 'd'].map((k, i) => {
                  const Icon = [ChevronUp, ChevronLeft, ChevronDown, ChevronRight][i];
                  return (
                    <button
                      key={k}
                      aria-label={['Walk forward', 'Move left', 'Walk backward', 'Move right'][i]}
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        engine.current?.move(k, true);
                      }}
                      onLostPointerCapture={() => engine.current?.move(k, false)}
                    >
                      <Icon size={18} />
                    </button>
                  );
                })}
              </div>
              {!bath && (
                <footer className="flight-bottom">
                  <div className="instructions">
                    <span>W A S D</span> Walk <span>Drag</span> Look
                  </div>
                  <div className="control-bar">
                    <button aria-label="Previous station" onClick={() => engine.current?.travel(focus - 1)}>
                      <ArrowLeft size={19} />
                    </button>
                    <button className="enter" onClick={() => open(focus)}>
                      <Scan size={19} />
                      {stations[focus].name}
                      <small>↵</small>
                    </button>
                    <button aria-label="Next station" onClick={() => engine.current?.travel(focus + 1)}>
                      <ArrowRight size={19} />
                    </button>
                  </div>
                  <div className="instructions">
                    Scroll to tour <span>Click</span> Open
                  </div>
                </footer>
              )}
            </>
          )}
          {notice && !show && <output className="os-toast">{notice}</output>}
          {show && (
            <section className="directory">
              <header>
                <h1>Inside the room</h1>
                {status === 'live' && (
                  <button aria-label="Close stations" onClick={() => setMenu(false)}>
                    <X />
                  </button>
                )}
              </header>
              <p>
                {status === 'fallback'
                  ? '3D is unavailable on this device. All eight stations are accessible here.'
                  : 'Try the robot (B), lamp (L), window (R) and clock (T).'}
              </p>
              <div>
                {stations.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setMenu(false);
                      engine.current?.travel(i);
                      open(i);
                    }}
                  >
                    <small style={{ color: s.color }}>
                      0{i + 1} {visited.has(s.id) ? ' / VISITED' : ''}
                    </small>
                    {s.name}
                  </button>
                ))}
              </div>
              {status === 'live' && (
                <nav aria-label="Room controls" className="room-options">
                  {['Desk lamp', 'Rain', 'Desktop', 'Time of day'].map((label, i) => (
                    <button
                      key={label}
                      onClick={() => {
                        engine.current?.changeRoom(i);
                        setMenu(false);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      const storm = engine.current?.weather();
                      setMenu(false);
                      notify(storm ? 'Thunderstorm on' : 'Thunderstorm off');
                    }}
                  >
                    Storm
                  </button>
                  <button
                    onClick={() => {
                      style(3);
                      engine.current?.clockMode();
                      setMenu(false);
                      notify('Lighting follows Indian time');
                    }}
                  >
                    IST auto
                  </button>
                  <button onClick={() => act('Voyage')}>Set sail</button>
                  <button onClick={() => act('Snapshot')}>Photo</button>
                  <button onClick={() => act('Record')}>{playing ? 'Stop music' : 'Lo-fi'}</button>
                  {[
                    'Arcade view',
                    'Turntable',
                    'Camera view',
                    'Laptop view',
                    'Coffee break',
                    'Macro pad',
                    'One Piece',
                  ].map((name, i) => (
                    <button
                      key={name}
                      onClick={() => {
                        setMenu(false);
                        engine.current?.visit(i);
                      }}
                    >
                      {name}
                    </button>
                  ))}
                </nav>
              )}
            </section>
          )}
        </div>
      ) : (
        <>
          {mode === 'flying' ? (
            <div className="cockpit">
              <strong>
                {advanced ? 'ECLIPSE' : 'ORBIT'} / {report.passed} of {report.total}
              </strong>
              <span>{report.hits} hits</span>
              <button aria-label="Pause flight" onClick={() => setMode('pause')}>
                <Pause size={17} />
              </button>
              <progress max={report.total} value={report.passed} />
            </div>
          ) : (
            <section className="sortie">
              <div className="flight-label">
                <i /> Flight deck / {mode === 'brief' ? '01' : advanced ? '02' : '01'}
              </div>
              <h2>
                {mode === 'pause'
                  ? 'Flight paused'
                  : mode === 'finish'
                    ? report.hits === report.total
                      ? 'Perfect run'
                      : 'Flight complete'
                    : 'Orbital run'}
              </h2>
              {mode === 'brief' ? (
                <p>
                  Guide the ship through eight glowing gates. Aim for the bracketed circle. It turns green
                  when you’re lined up. Steer with WASD, your mouse or a finger. Space pauses the run.
                </p>
              ) : (
                <p>
                  {report.hits} gates cleared out of {report.passed}.{' '}
                  {mode === 'finish' && 'Session best: ' + best[Number(advanced)] + ' / ' + report.total}
                </p>
              )}
              {mode === 'pause' ? (
                <button className="launch" onClick={() => setMode('flying')}>
                  <Play size={15} /> Resume
                </button>
              ) : (
                <>
                  <button className="launch" onClick={() => fly(false)}>
                    {mode === 'finish' ? 'Retry orbit' : 'Launch orbit'} <Rocket size={17} />
                  </button>
                  {visited.size === 8 ? (
                    <button onClick={() => fly(true)}>Launch Eclipse · 12 gates</button>
                  ) : (
                    <small>Explore all eight stations to unlock Eclipse. {visited.size} / 8 visited.</small>
                  )}
                </>
              )}
              <button onClick={land}>Return to room</button>
            </section>
          )}
        </>
      )}
    </main>
  );
}
