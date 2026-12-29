# Dasmat Hansda — Open Source Portfolio

Open source portfolio tracking upstream Kubernetes, CNCF, OpenSSF, and Go systems engineering work at [dasmat13.github.io/oss-portfolio](https://dasmat13.github.io/oss-portfolio/).

## Control Plane

Scroll, swipe or use the arrow keys to move through six chapters. **Follow the trace** starts an illustrative whystuck diagnosis. The next chapter shows wiretrim masking fictional values. Both demos run in the browser with sample data.

The upstream view draws one block per merged PR in the synced dataset. Select a repository to highlight its blocks and inspect a change. The reviewer timeline links directly to the underlying PRs.

## Night Shift

Choose **3D room** for the first-person experience or **View portfolio** to go directly to the profile. Sound is optional.

Walk around the desk with WASD and drag to look around. On a phone, use the directional pad and swipe to look. Select an object to read its content, or use **Stations** for direct access. Scroll through the eight viewpoints in a continuous loop.

- Press 1–8 to travel to a station and Enter to open it.
- Press Escape to return, Home to reset the view, or Ctrl/Cmd + K to search.
- Select the PC for the technology library, the phone for contact details, or the wall displays for projects, credentials and contributions.
- Tap the floating robot or press B to switch desktops. Select the lamp or press L to change the lighting. Select the window or press R to toggle rain.
- Click the clock under the monitor or press T to switch between sunrise and night. The clock stays on Indian time. The animated terminal displays sample commands locally.
- Visit station 8 and tap the sleeping cat on the sofa.
- Open the notebook for projects, the badge for open source, or the small network rack for the tech stack.

Tap the rotating server cluster on the homepage to separate its nodes. The room uses Three.js and WebGL 2. The directory works without WebGL. Technology marks come from Devicon and Simple Icons and belong to their respective owners.

## Flight deck

Launch Orbit to fly through eight gates. Move the mouse, drag on a touchscreen or use WASD to align the ship with the targeting brackets. They turn green when you’re on course. Press Space to pause or use the on-screen pause button.

Visit all eight stations in one session to unlock Eclipse, a faster twelve-gate run. The room’s progress lights and flight scores reset on reload. Neither flight is required to access any portfolio details.

## Highlights

- Upstream pull requests, issues, and reviews across Kubernetes SIGs, Backstage, Cilium, Argo CD and other projects. The contribution explorer uses the synced data in `src/data`.
- **Official Kubernetes Krew Plugins**: [`kubecorrelate`](https://github.com/Dasmat13/kubecorrelate) and [`kubectl-tripwire`](https://github.com/Dasmat13/kubectl-tripwire)
- **Go Systems Tooling**: [`wiretrim`](https://github.com/Dasmat13/wiretrim) and [`whystuck`](https://github.com/Dasmat13/whystuck)
- **Command Palette (`Cmd+K` / `Ctrl+K`)**, SIG/category filter tabs, and slide-over PR details drawer.

## Tech Stack

- **UI**: React 19 + TypeScript
- **Build**: Vite 8
- **Lint**: Oxlint
- **Deploy**: GitHub Pages via GitHub Actions

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```

## License

MIT — see [LICENSE](LICENSE).
