import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Terminal,
  Files,
  ChartNoAxesCombined,
  Boxes,
  Gamepad2,
  Palette,
  Power,
  Minus,
  X,
  Square,
  Folder,
  UserRound,
  Camera,
  Disc3,
} from 'lucide-react';
import {
  PROFILE,
  FEATURED_PROJECTS,
  REPO_BREAKDOWN,
  METRICS,
  EDUCATION,
  CERTIFICATIONS,
  ALL_PULL_REQUESTS,
} from '../data/portfolioData';
import { stack } from './stack';
import sunset from './art/voyage.webp';
import city from './art/city.webp';
import dawn from './art/morning.webp';
import space from './art/nebula.webp';
import code from './studio.ts?raw';
import beatSource from './beats.ts?raw';
import podSource from './Pods.tsx?raw';
import './desktop.css';
const Pods = lazy(() => import('./Pods').then((m) => ({ default: m.Pods })));
const apps = {
  Welcome: UserRound,
  Terminal,
  Projects: Files,
  GitHub: ChartNoAxesCombined,
  Cluster: Boxes,
  Arcade: Gamepad2,
  Passport: Folder,
  Studio: Palette,
};
export type App = keyof typeof apps;
export type Action = App | 'Voyage' | 'Record' | 'Snapshot' | 'Badges' | 'Learning';
type Props = {
  islandReward:boolean;
  initial: App;
  exit: () => void;
  open: (n: number) => void;
  theme: number;
  setTheme: (n: number) => void;
  found: number[];
  record: () => void;
  playing: boolean;
  capture: () => void;
  fly: () => void;
};
import { tokens } from './studio';
const names = Object.keys(apps) as App[];
const colors = ['#e4a6ff', '#65f7b9', '#ffb369', '#e1ecff', '#6ebdff', '#ff769d', '#ffce72', '#bf99ff'];
const sources: Record<string, string> = { 'studio.ts': code, 'beats.ts': beatSource, 'Pods.tsx': podSource };
function Explorer({ open }: Pick<Props, 'open'>) {
  const [file, select] = useState('open-ev-sim');
  const project = FEATURED_PROJECTS.find((p) => p.title === file);
  return (
    <div className="os-explorer">
      <aside>
        <small>PROJECTS</small>
        {FEATURED_PROJECTS.map((p) => (
          <button aria-pressed={file === p.title} key={p.title} onClick={() => select(p.title)}>
            ▸ {p.title}
          </button>
        ))}
        <small>PORTFOLIO / SRC</small>
        {Object.keys(sources).map((n) => (
          <button key={n} aria-pressed={file === n} onClick={() => select(n)}>
            {n}
          </button>
        ))}
      </aside>
      <article>
        <small>
          {file}
          {project ? '/README.md' : ''}
        </small>
        {project ? (
          <>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <pre>{project.tech.join('  ·  ')}</pre>
            <button onClick={() => open(2)}>Open project portfolio ↗</button>
          </>
        ) : (
          <pre>
            {sources[file]?.split('\n').map((line, i) => (
              <div key={i}>
                <span>{String(i + 1).padStart(3)} </span>
                {line}
              </div>
            ))}
          </pre>
        )}
      </article>
    </div>
  );
}
function Shell({ launch, secret }: { launch: (app: App) => void; secret: () => void }) {
  const [lines, set] = useState([
    'DasmatOS 1.0  /  local portfolio shell',
    'Type help for commands. Try the name of the animal on the couch.',
  ]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' });
  }, [lines]);
  return (
    <form
      className="os-shell"
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem('cmd') as HTMLInputElement;
        const line = input.value.trim();
        input.value = '';
        if (!line) return;
        const key = line.toLowerCase();
        if (key === 'clear') {
          set([]);
          return;
        }
        const commands: Record<string, string> = {
          help: 'whoami · ls · skills · contact · stats · clear\nopen <app> · kubectl get pods · theme · sudo make me a sandwich',
          whoami: PROFILE.name + ' — ' + PROFILE.title,
          ls: names.join('  '),
          skills: stack.map((x) => x.name).join(' · '),
          contact: PROFILE.email,
          stats: METRICS.mergedPrs + ' merged PRs in ' + METRICS.cncfRepos + ' repositories',
          'sudo make me a sandwich': '🥪  Permission granted. Extra cheese.',
          cat: ' /ᐠ｡ꞈ｡ᐟ\\  Aurora theme unlocked.',
        };
        const target =
          key === 'kubectl get pods'
            ? 'Cluster'
            : key === 'theme'
              ? 'Studio'
              : names.find((n) => key === 'open ' + n.toLowerCase());
        if (key === 'cat') secret();
        set([
          ...lines,
          '❯ ' + line,
          target
            ? 'Opening ' + target + '…'
            : Object.hasOwn(commands, key)
              ? commands[key]
              : 'Unknown command. Try help.',
        ]);
        if (target) launch(target);
      }}
    >
      <pre>{lines.join('\n')}</pre>
      <label>
        dasmat ~ ❯ <input name="cmd" autoFocus autoComplete="off" spellCheck={false} aria-label="Command" />
      </label>
      <div ref={end} />
    </form>
  );
}
function Arcade({ fly, active }: { fly: () => void; active: boolean }) {
  const [turn, set] = useState(0),
    [running, run] = useState(false),
    [score, points] = useState(0),
    [lost, lose] = useState(false);
  const target = [1, 2, 0, 2, 1, 0, 1, 0, 2, 0, 1, 2, 2, 1, 0][Math.floor(turn / 8) % 15];
  const lane = useRef(1),
    [position, show] = useState(1);
  function move(n: number) {
    lane.current = n;
    show(n);
  }
  useEffect(() => {
    if (!running || !active) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        move(Math.max(0, Math.min(2, lane.current + (e.key === 'ArrowRight' ? 1 : -1))));
      }
    };
    window.addEventListener('keydown', key);
    const timer = setTimeout(
      () => {
        if (turn % 8 === 7) {
          if (lane.current !== target) {
            lose(true);
            run(false);
            return;
          }
          points((s) => s + 1);
        }
        set(turn + 1);
      },
      Math.max(72, 185 - score * 6)
    );
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', key);
    };
  }, [turn, running, score, active, target]);

  return (
    <>
      <small>PACKET CATCH / {score} CAUGHT</small>
      <h2>{lost ? 'Packet lost' : 'Catch the signal'}</h2>
      <p>Tap a lane or use ← → to catch each falling packet.</p>
      <div className="os-game">
        {[0, 1, 2].map((i) => (
          <button aria-label={'Lane ' + (i + 1)} key={i} onClick={() => move(i)}>
            {i === target && <b style={{ top: (turn % 8) * 11 + '%' }}>◆</b>}
            {i === position && <i />}
          </button>
        ))}
      </div>
      <button
        onClick={() => {
          if (lost) {
            set(0);
            points(0);
            lose(false);
          }
          run(!running);
        }}
      >
        {running ? 'Pause' : lost ? 'Play again' : turn ? 'Resume' : 'Start game'}
      </button>{' '}
      <button onClick={fly}>Flight simulator ↗</button>
    </>
  );
}

function Window({
  title,
  children,
  raise,
  close,
  minimize,
  offset,
  active,
}: {
  title: App;
  children: ReactNode;
  raise: () => void;
  close: () => void;
  minimize: () => void;
  offset: number;
  active: boolean;
}) {
  const [xy, place] = useState({ x: 0, y: 0 }),
    [full, expand] = useState(false);
  const drag = useRef<{ x: number; y: number } | null>(null);
  return (
    <section
      aria-label={title}
      onPointerDown={raise}
      onFocus={raise}
      className={'os-window ' + (full ? 'os-full' : '')}
      style={{ zIndex: offset + 2, transform: full ? '' : `translate(${xy.x}px,${xy.y}px)` }}
    >
      <header
        onPointerDown={(e) => {
          if (full || (e.target as Element).closest('button')) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX - xy.x, y: e.clientY - xy.y };
        }}
        onLostPointerCapture={() => (drag.current = null)}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = (innerWidth - e.currentTarget.clientWidth) / 2,
            dy = (innerHeight - e.currentTarget.parentElement!.clientHeight) / 2;
          place({
            x: Math.max(-dx, Math.min(dx, e.clientX - drag.current.x)),
            y: Math.max(43 - dy, Math.min(dy - 30, e.clientY - drag.current.y)),
          });
        }}
      >
        <b>{title}</b>
        <button aria-label="Minimize" onClick={minimize}>
          <Minus />
        </button>
        <button
          aria-label="Maximize"
          onClick={() => {
            place({ x: 0, y: 0 });
            expand(!full);
          }}
        >
          <Square />
        </button>
        <button aria-label="Close app" onClick={close}>
          <X />
        </button>
      </header>
      <div className="os-content" inert={!active}>
        {children}
      </div>
    </section>
  );
}

export function Desktop(p: Props) {
  const [order, arrange] = useState<App[]>([p.initial]),
    [mounted, mount] = useState<App[]>([p.initial]);
  const [time, tick] = useState(new Date()),
    [rare, unlock] = useState(false);
  const [query, filter] = useState('');
  useEffect(() => {
    const id = setInterval(() => tick(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  function launch(n: App) {
    mount((a) => (a.includes(n) ? a : [...a, n]));
    arrange((a) => (a.at(-1) === n ? a : [...a.filter((x) => x !== n), n]));
  }
  function hide(n: App) {
    arrange((a) => a.filter((x) => x !== n));
  }
  function content(n: App) {
    switch (n) {
      case 'Welcome':
        return (
          <>
            <small>ROURKELA · INDIA</small>
            <h2>{PROFILE.name}</h2>
            <p>{PROFILE.bio}</p>
            <div className="os-stats">
              <b>
                {METRICS.mergedPrs}
                <small>MERGED PRs</small>
              </b>
              <b>
                {METRICS.cncfRepos}
                <small>REPOSITORIES</small>
              </b>
              <b>
                {METRICS.totalReviews}
                <small>REVIEWS</small>
              </b>
            </div>
            <p>
              Explore my projects, try a Kubernetes failure drill, or type <code>help</code> in the terminal.
            </p>
            <button onClick={() => p.open(0)}>Full profile ↗</button>{' '}
            <button onClick={() => launch('Cluster')}>Launch cluster</button>
          </>
        );
      case 'Projects':
        return <Explorer open={p.open} />;
      case 'Terminal':
        return (
          <Shell
            launch={launch}
            secret={() => {
              unlock(true);
              p.setTheme(2);
            }}
          />
        );
      case 'Cluster':
        return (
          <Suspense fallback="Starting cluster…">
            <Pods />
          </Suspense>
        );
      case 'Arcade':
        return <Arcade fly={p.fly} active={order.at(-1) === 'Arcade'} />;
      case 'GitHub':
        return (
          <>
            <small>SYNCED {METRICS.syncedAt}</small>
            <h2>{METRICS.mergedPrs} merged pull requests</h2>
            {REPO_BREAKDOWN.slice(0, 5).map((r) => (
              <div className="os-bar" key={r.label}>
                {r.label}
                <i style={{ width: (r.count / REPO_BREAKDOWN[0].count) * 100 + '%' }} />
                {r.count}
              </div>
            ))}
            <p>
              <input
                aria-label="Filter pull requests"
                placeholder="Search repositories and PRs"
                value={query}
                onChange={(e) => filter(e.target.value)}
              />
            </p>
            {ALL_PULL_REQUESTS.filter((r) => (r.title + r.repo).toLowerCase().includes(query.toLowerCase()))
              .slice(0, 10)
              .map((r) => (
                <p key={r.url}>
                  <small>
                    {r.repo} #{r.number} · {r.state}
                  </small>
                  {r.title}
                </p>
              ))}
            <button onClick={() => p.open(6)}>Contribution history ↗</button>
          </>
        );
      case 'Passport':
        return (
          <>
            <small>TRAVEL LOG / DH-13</small>
            <h2>Odisha → Punjab → open source</h2>
            <p>
              {EDUCATION.period} · {EDUCATION.degree}
              <br />
              {EDUCATION.school}
            </p>
            {CERTIFICATIONS.map((c) => (
              <p key={c.title}>
                <small>{c.badge}</small>
                {c.title}
              </p>
            ))}
            <button onClick={() => p.open(3)}>Credentials ↗</button>
          </>
        );
      case 'Studio':
        return (
          <>
            <small>STUDIO / APPEARANCE</small>
            <h2>Make it yours</h2>
            <p>
              {p.islandReward
                ? "You solved all four island challenges. Aurora is unlocked for this visit."
                : "Solve all four island challenges or collect the five technology marks near the screens and shelves to unlock Aurora."}
            </p>
            <div className="os-tokens">
              {tokens.map((id, i) => (
                <span key={id} title={stack[id].name}>
                  <img src={stack[id].src} alt={stack[id].name} />
                  {p.found.includes(i) ? '✓' : '○'}
                </span>
              ))}
            </div>
            {['Night', 'Sunrise', 'Aurora', 'Voyage'].map((name, i) => (
              <button
                key={name}
                aria-pressed={p.theme === i}
                disabled={i === 2 && !p.islandReward && !rare && p.found.length < 5 && p.theme !== 2}
                onClick={() => p.setTheme(i)}
              >
                {name}
              </button>
            ))}
            <p>
              <button onClick={p.record}>
                <Disc3 />
                {p.playing ? 'Stop record' : 'Play lo-fi record'}
              </button>{' '}
              <button onClick={p.capture}>
                <Camera />
                Save room photo
              </button>
            </p>
          </>
        );
    }
  }
  return (
    <div
      className="dasmat"
      style={{
        backgroundImage: 'linear-gradient(#12122e44,#0d112891),url(' + [city, dawn, space, sunset][p.theme] + ')',
      }}
    >
      <header>
        <strong>◈ DasmatOS</strong>
        <span>{order.at(-1) || 'Desktop'}</span>
        <time>
          {time.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })}{' '}
          IST
        </time>
        <button onClick={p.exit}>
          <Power />
          Room
        </button>
      </header>
      {mounted.map((n) => (
        <div key={n} hidden={!order.includes(n)}>
          <Window
            title={n}
            offset={order.indexOf(n)}
            active={order.at(-1) === n}
            raise={() => launch(n)}
            close={() => {
              hide(n);
              mount((a) => a.filter((x) => x !== n));
            }}
            minimize={() => hide(n)}
          >
            {content(n)}
          </Window>
        </div>
      ))}
      <nav aria-label="DasmatOS apps">
        {names.map((n, i) => {
          const Icon = apps[n];
          return (
            <button
              key={n}
              title={n}
              aria-label={n}
              aria-pressed={order.at(-1) === n}
              onClick={() => launch(n)}
            >
              <Icon style={{ color: colors[i] }} />
              <span>{n}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
