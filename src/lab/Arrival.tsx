import { useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { METRICS } from '../data/portfolioData';

export function AudioButton({ on, toggle }: { on: boolean; toggle: () => void }) {
  return (
    <button aria-label="Sound" className="audio-switch" aria-pressed={on} onClick={toggle}>
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
      <span>Sound {on ? 'on' : 'off'}</span>
    </button>
  );
}

type Props = { launch: () => void; quick: () => void; on: boolean; toggle: () => void; leaving: boolean };
export function Arrival({ launch, quick, on, toggle, leaving }: Props) {
  const particles = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = particles.current!,
      ctx = canvas.getContext('2d')!;
    const motes = Array.from({ length: 185 }, () => [Math.random(), Math.random(), Math.random()]);
    let frame = 0;
    const start = performance.now();
    const paint = (now: number) => {
      frame = requestAnimationFrame(paint);
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const time = (now - start) * 0.001;
      ctx.clearRect(0, 0, w, h);
      for (const [x, y, z] of motes) {
        const drift = (time * (z + 0.14) * 0.025 + y) % 1;
        const px = ((x + 0.16 * drift) % 1) * w,
          py = (1 - drift) * h;
        ctx.globalAlpha = Math.sin(drift * Math.PI) * (0.42 + 0.27 * Math.cos(time * 1.7 + x * 50));
        ctx.fillStyle = z > 0.65 ? '#ffaf68' : '#cceaff';
        ctx.fillRect(px, py, z * 1.8 + 0.35, z * 1.8 + 0.35);
      }
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div
      className={'arrival' + (leaving ? ' departing' : '')}
      onWheel={(e) => {
        if (e.deltaY > 25 && !e.ctrlKey) launch();
      }}
    >
      <canvas ref={particles} aria-hidden="true" />
      <header>
        <div className="mission-mark">
          <svg
            viewBox="0 0 50 44"
            width="47"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <circle cx="25" cy="22" r="15" />
            <ellipse cx="25" cy="22" rx="25" ry="6" transform="rotate(-35 25 22)" />
            <circle cx="43" cy="7" r="3" fill="#ff8244" stroke="none" />
          </svg>
          ORBITAL LAB
        </div>
        <AudioButton on={on} toggle={toggle} />
      </header>
      <section className="boarding">
        <div className="flight-label">
          <i /> Open source engineer
        </div>
        <h1>
          Dasmat
          <br />
          Hansda<span>.</span>
        </h1>
        <p>I build Go tools for Kubernetes and review Cilium networking changes in Kubespray.</p>
        <div className="boarding-buttons">
          <button className="launch" onClick={launch}>
            Enter the lab <ArrowRight size={20} />
          </button>
          <button className="direct" onClick={quick}>
            View portfolio <ArrowUpRight size={17} />
          </button>
        </div>
      </section>
      <footer>
        <dl>
          {[
            [METRICS.mergedPrs, 'Merged PRs'],
            [METRICS.cncfRepos, 'Upstream repos'],
            [METRICS.releasedPrs, 'Released PRs']
          ].map(([n, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
        <div className="telemetry">
          <i /> Rourkela, India <span> / </span> 22° N &nbsp; 84° E
        </div>
      </footer>
    </div>
  );
}
