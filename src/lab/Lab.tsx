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
  X
} from 'lucide-react';
import { stations } from './stations';
import type { pilot } from './pilot';

type Props = { paused: boolean; open: (index: number) => void; search: () => void; visited: Set<string> };

export function Lab({ paused, open, search, visited }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof pilot> | null>(null);
  const [focus, setFocus] = useState(0);
  const [menu, setMenu] = useState(false);
  const [status, setStatus] = useState<'loading' | 'live' | 'fallback'>('loading');
  const blocked = paused || menu;
  const blockRef = useRef(blocked);
  useEffect(() => {
    let alive = true;
    const canvas = ref.current!;
    const fallback = () => setStatus('fallback');
    canvas.addEventListener('webglcontextlost', fallback);
    import('./pilot')
      .then(({ pilot }) => {
        if (!alive) return;
        engine.current = pilot(canvas, open, setFocus);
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
  }, [open]);
  useEffect(() => {
    blockRef.current = blocked;
    engine.current?.pause(blocked);
    if (!blocked) ref.current?.focus({ preventScroll: true });
  }, [blocked]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const show = menu || status === 'fallback';
  return (
    <main className="lab" inert={paused}>
      <canvas
        ref={ref}
        tabIndex={0}
        aria-label="First-person lab. Drag to look, WASD to walk, scroll to cycle through screens, Enter to open."
      />
      <header className="flight-top">
        <button
          className="lab-brand"
          onClick={() => engine.current?.home()}
          aria-label="Return to starting point"
        >
          <span>DH</span>
          <div>
            Dasmat Hansda<small>ORBITAL LAB &nbsp; / &nbsp; 01</small>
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
      {status === 'loading' && <div className="boot">Initializing lab…</div>}
      {!show && status === 'live' && (
        <>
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
        </>
      )}
      {show && (
        <section className="directory">
          <header>
            <h1>Lab stations</h1>
            {status === 'live' && (
              <button aria-label="Close stations" onClick={() => setMenu(false)}>
                <X />
              </button>
            )}
          </header>
          <p>
            {status === 'fallback'
              ? '3D is unavailable on this device. All eight stations are accessible here.'
              : 'Open a screen or return to the lab to explore on foot.'}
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
        </section>
      )}
    </main>
  );
}
