# Dasmat Hansda — Open Source Portfolio

Interactive Bento portfolio tracking upstream Kubernetes, CNCF, OpenSSF, and Go systems engineering work at [dasmat13.github.io/oss-portfolio](https://dasmat13.github.io/oss-portfolio/).

## Highlights

- **244 Upstream Pull Requests** across **38 repositories** (**134 merged**, **41 open**, **69 closed**), including:
  - `kubernetes-sigs/kueue` (95 PRs, 72 merged)
  - `kubernetes-sigs/lws` (36 PRs, 23 merged)
  - `backstage/backstage` & `backstage/community-plugins` (24 PRs, 11 merged)
  - `kubernetes-sigs/kubespray` (9 PRs, 6 merged — appointed Cilium plugin reviewer)
  - `kubernetes/kubernetes`, `cilium/cilium`, `argoproj/argo-cd`, `mindersec/minder`, `meshery/meshery`, `ClickHouse/ClickHouse`, `SigNoz/signoz`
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
