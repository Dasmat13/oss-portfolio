# Dasmat Hansda — Open Source Portfolio

Open source portfolio tracking upstream Kubernetes, CNCF, OpenSSF, and Go systems engineering work at [dasmat13.github.io/oss-portfolio](https://dasmat13.github.io/oss-portfolio/).

## Expedition

Choose **Set sail** to pull back from the boat and explore the archipelago. Tap the water, use WASD or press arrow keys to steer. Choose a port by name to sail there automatically. Use **Keep sailing** to return to the sea. After visiting all four ports, the sailing view offers a shortcut to the engineering studio. Press Escape to return to the title.

Scroll, swipe or press the arrow keys to loop through four illustrated stops. Each stop offers a portfolio section and an optional engineering challenge. Solve all four challenges to unlock the Aurora studio for this visit.

Choose **Board ship** to fly to the helm. Walk with WASD or the directional buttons and drag to look. The wheel and the M key open the chart. Select an island to approach it, then open the matching portfolio section. Go Harbor leads to CLI tools, Kubernetes Keep to pull requests, Cloud Falls to credentials and Upstream Summit to open-source highlights. The weather control cycles through sunset, daylight and a storm.

Choose **Cabin** to enter the captain’s quarters. The chart, résumé, awards and workstation are interactive. The workstation launches the engineering studio. **Menu** provides direct access to every section, including on devices without WebGL 2. Choose **Engineering demos** for the six chapters.

## Engineering story

Scroll, swipe or use the arrow keys to move through six chapters. **Set sail** starts an illustrative whystuck diagnosis. The next chapter shows wiretrim masking fictional values. Both demos run in the browser with sample data.

The upstream view draws one block per merged PR in the synced dataset. Select a repository to highlight its blocks and inspect a change. The reviewer timeline links directly to the underlying PRs.

## Studio

Choose **3D room** for the city fly-in and first-person experience or **View portfolio** to go directly to the profile. Sound is optional.

Walk around the desk with WASD and drag to look around. On a phone, use the directional pad and swipe to look. Select an object to read its content, or use **Stations** for direct access. Scroll through the eight viewpoints in a continuous loop.

- Press 1–8 to travel to a station and Enter to open it.
- Press Escape to return, Home to reset the view, or Ctrl/Cmd + K to search.
- Select the PC for the technology library, the phone for contact details, or the wall displays for projects, credentials and contributions.
- Tap the floating robot or press B to switch desktops. Select the lamp or press L to change the lighting. Select the window or press R to toggle rain.
- Click the clock under the monitor or press T to switch between sunrise and night. The clock stays on Indian time. The animated terminal displays sample commands locally.
- Visit station 8 and tap the sleeping cat on the sofa.
- Open the notebook for projects, the badge for your passport, or the small network rack for the Kubernetes simulator.

Tap the rotating server cluster in Tech stack to separate its nodes. The room uses Three.js and WebGL 2. The directory works without WebGL. Technology marks come from Devicon and Simple Icons and belong to their respective owners.

## DasmatOS

Choose **Stations → Coffee break** to see the desktop up close. **Stations → Macro pad** brings six physical shortcuts into reach. Tap a key to open Terminal, Cluster, GitHub, Projects or Arcade, or toggle the lo-fi track.

Enter the room and select the central monitor or the DasmatOS button. Use the dock to open apps, drag title bars to move windows, and use the controls to minimize, maximize or close them. Escape returns to the room. Use **Stations** for the full portfolio, weather controls and a photo of the current camera view. The entrance is skippable and respects reduced-motion preferences.

- **Terminal** accepts local commands. Try `help`, `skills`, `stats`, `open Projects` and `kubectl get pods`. The terminal has no shell, network or cluster access.
- **Projects** includes project descriptions and read-only source files from this portfolio. **GitHub** uses the synced repository dataset and shows its sync date.
- **Cluster** models three workers with three slots each. Deploy an image, change desired replicas, take a worker offline and restore it. Each step removes unavailable pods, starts a scheduled pod, or schedules a replacement on the least occupied worker. This teaching model simplifies Kubernetes scheduling and eviction timing.
- **Arcade** includes Packet Catch and a shortcut to the flight simulator. Use the arrow keys or tap the lanes.
- **Studio** offers wallpaper and lighting presets, camera capture and an original synthesized music loop. Collect the five floating marks around the room to unlock Aurora. Unlocks and simulator state are local to the session.
- **Passport** shows education, certifications and reviewer milestones. The trophies link to credentials and the books to the technology library.

Room lighting follows India Standard Time on entry. Use the clock to override it or choose **IST auto** to resume. The skyline and weather are artistic simulations. Music and room sounds have separate controls.

## Sailing route

Click the framed mural above the sofa or choose **Stations → Set sail**. Swipe, scroll, use the arrows or select one of the four diamonds to move between stories. Each story opens an existing portfolio section. Close the section to return to the same stop. Select **Room** or press Escape to leave the voyage. The homepage and mural share a sunset ocean and respect reduced motion. Choose the name on the upper left in the room to return home.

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
