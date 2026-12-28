import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { METRICS, PROFILE } from '../data/portfolioData';
import { createSky } from './sky';
import './story.css';

const chapters = [
  {
    label: 'Origin',
    tag: 'Open source engineer',
    title: 'Dasmat',
    accent: 'Hansda',
    text: 'I build tools in Go and contribute to Kubernetes from Rourkela, India.',
    link: 'Explore my work',
    href: '#archive'
  },
  {
    label: 'Contributor',
    tag: 'Kubernetes · Kueue & LeaderWorkerSet',
    title: 'Into the',
    accent: 'source.',
    text: `When should a workload run? What if a worker fails? Questions like these led me to ${METRICS.mergedPrs} merged pull requests across open source.`,
    link: 'Browse contributions',
    href: '#prs'
  },
  {
    label: 'Reviewer',
    tag: 'Kubespray · Cilium',
    title: 'A second',
    accent: 'pair of eyes.',
    text: 'I started by submitting patches. Now I also review changes to the Cilium network plugin in Kubespray.',
    link: 'See the reviewer PR',
    href: 'https://github.com/kubernetes-sigs/kubespray/pull/13802'
  },
  {
    label: 'Builder',
    tag: 'Go · Kubernetes CLI',
    title: 'Follow the',
    accent: 'signals.',
    text: 'I built kubecorrelate to see logs, events and rollout changes in one timeline when a cluster misbehaves.',
    link: 'Try my CLI tools',
    href: '#tools'
  },
  {
    label: 'Contact',
    tag: 'Rourkela, India · UTC +5:30',
    title: 'Let’s build',
    accent: 'together.',
    text: 'Working on a Kubernetes problem, or looking for someone to join your team? I’d love to hear from you.',
    link: 'Get in touch',
    href: 'mailto:' + PROFILE.email
  }
];

const count = chapters.length;
const wrap = (x: number) => ((x % count) + count) % count;

export function Story() {
  const stage = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const stop = useRef(paused);
  const navigate = useRef<(index: number) => void>(() => {});
  useEffect(() => {
    stop.current = paused;
  }, [paused]);
  useEffect(() => {
    const root = stage.current!;
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.scene'));
    const sky = createSky(root.querySelector('canvas')!);
    let width = 0,
      height = 0,
      step = 0,
      position = 0,
      frame = 0,
      time = 0,
      last = performance.now();
    let current = 0,
      previous = -1,
      dirty = true,
      lastScroll = 0;
    const resize = () => {
      width = root.clientWidth;
      height = root.clientHeight;
      step = Math.max(420, height * 0.87);
      root.parentElement!.style.height = 3 * count * step + height + 'px';
      sky.resize(width, height);
      window.scrollTo({ top: (count + wrap(position)) * step, behavior: 'instant' });
      dirty = true;
    };
    // Keep native touch, trackpad and keyboard scrolling in the middle copy.
    const scroll = () => {
      lastScroll = performance.now();
      const value = window.scrollY / step;
      if (value < count * 0.5 || value > count * 2.5)
        window.scrollTo({ top: (count + wrap(value)) * step, behavior: 'instant' });
      dirty = true;
    };
    navigate.current = (index) => {
      const value = window.scrollY / step;
      const delta = wrap(index - value + count / 2) - count / 2;
      window.scrollTo({ top: (value + delta) * step, behavior: stop.current ? 'instant' : 'smooth' });
    };
    const key = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        navigate.current(
          e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : current + (e.key === 'ArrowRight' ? 1 : -1)
        );
      }
    };
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(64, now - last);
      last = now;
      if (stop.current && !dirty) return;
      if (!stop.current) time += dt * 0.001;
      // Settle the visual chapter at rest without snapping the native scrollbar.
      const offsetY = window.scrollY / step;
      const target = now - lastScroll > 210 ? Math.round(offsetY) : offsetY;
      const delta = wrap(target - position + count / 2) - count / 2;
      position += stop.current ? delta : delta * (1 - Math.exp(-dt / 80));
      dirty = Math.abs(delta) > 0.001;
      const p = wrap(stop.current ? Math.round(position) : position);
      current = Math.round(p) % count;
      if (current !== previous) {
        setActive(current);
        previous = current;
        cards.forEach((card, i) => {
          card.inert = current !== i;
        });
      }
      cards.forEach((card, i) => {
        const offset = wrap(i - p + count / 2) - count / 2;
        const distance = Math.abs(offset);
        const opacity = Math.max(0, Math.min(1, (0.52 - distance) * 5));
        card.style.opacity = String(opacity);
        if (opacity) card.style.transform = `translate3d(0,${offset * height * 0.32}px,0)`;
      });
      const horizon = Math.min(p, count - p);
      root.style.setProperty('--horizon', String(Math.max(0, 1 - horizon * 1.2)));

      sky.draw(p, time);
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('keydown', key);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', key);
    };
  }, []);
  return (
    <div className="film-track">
      <main ref={stage} className="film" aria-label="Portfolio story">
        <div className="horizon" />
        <canvas aria-hidden="true" />
        <header className="film-nav">
          <button className="signature" onClick={() => navigate.current(0)} aria-label="Back to opening">
            <svg width="33" height="33" viewBox="-17 -17 34 34" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <path key={i} d="M-1 0 0-16 1 0 0 16Z" transform={`rotate(${i * 15})`} fill="currentColor" />
              ))}
            </svg>{' '}
            DH
          </button>
          <nav>
            <a href="#archive">Work</a>
            <a href={PROFILE.github}>
              GitHub <ArrowUpRight />
            </a>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
              Résumé <ArrowUpRight />
            </a>
          </nav>
          <a className="say-hi" href={'mailto:' + PROFILE.email}>
            Let’s talk <ArrowUpRight />
          </a>
        </header>
        <div className="scenes">
          {chapters.map(({ tag, title, accent, text, link, href }, i) => (
            <section className="scene" key={tag} aria-hidden={active !== i}>
              <p className="film-tag">{tag}</p>
              <h1>
                {title}
                <br />
                <em>{accent}</em>
              </h1>
              <p className="film-blurb">{text}</p>
              <a href={href}>
                {link} <ArrowUpRight size={18} />
              </a>
            </section>
          ))}
        </div>
        <footer className="film-controls">
          <button className="scroll-cue" onClick={() => navigate.current(active + 1)}>
            <ArrowDown size={17} />
            <span>Scroll to {active === 0 ? 'begin' : 'continue'}</span>
          </button>
          <nav aria-label="Chapters">
            {chapters.map(({ label }, i) => (
              <button
                key={label}
                aria-label={label}
                title={label}
                aria-current={active === i ? 'step' : undefined}
                onClick={() => navigate.current(i)}
              >
                <span />
              </button>
            ))}
          </nav>
          <div className="transport">
            <span>
              0{active + 1} <b>/ 05</b>
            </span>
            <button aria-label="Previous chapter" onClick={() => navigate.current(active - 1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next chapter" onClick={() => navigate.current(active + 1)}>
              <ArrowRight />
            </button>
            <button
              aria-label={paused ? 'Play animation' : 'Pause animation'}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
