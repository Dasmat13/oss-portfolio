export interface LinkedIssueRef {
  number: number;
  repo: string;
  url: string;
  title: string;
}

export interface LinkedPrRef {
  number: number;
  repo: string;
  url: string;
  state: 'merged' | 'open' | 'closed';
  title: string;
}

export interface PullRequest {
  number: number;
  repo: string;
  title: string;
  url: string;
  state: 'merged' | 'open' | 'closed';
  draft?: boolean;
  created_at: string;
  updated_at: string;
  mergedAt?: string;
  sig: string;
  tech: string;
  impact?: string;
  labels?: string[];
  additions?: number;
  deletions?: number;
  changedFiles?: number;
  commits?: number;
  milestone?: string;
  release?: string;
  bodyExcerpt?: string;
  linkedIssues?: LinkedIssueRef[];
}

export interface UpstreamIssue {
  number: number;
  repo: string;
  title: string;
  url: string;
  state: 'open' | 'closed';
  created_at: string;
  updated_at: string;
  sig: string;
  comments: number;
  labels?: string[];
  linkedPrs?: LinkedPrRef[];
}

export interface CodeReview {
  number: number;
  repo: string;
  title: string;
  url: string;
  prState: 'merged' | 'open' | 'closed';
  reviewState: 'APPROVED' | 'CHANGES_REQUESTED' | 'COMMENTED';
  reviewCount: number;
  reviewed_at: string;
  sig: string;
}

export interface OwnersRef {
  repo: string;
  path: string;
  role: string;
  url: string;
  prUrl: string;
  prLabel: string;
  scope: string;
}

export interface CliTool {
  name: string;
  repo: string;
  installCmd: string;
  altInstallCmd?: string;
  description: string;
  tech: string[];
  url: string;
  referenceUrl?: string;
  referenceLabel?: string;
  version: string;
  stars?: number;
  forks?: number;
  downloads?: number;
  updatedAt?: string;
  demoCmd?: string;
  demoOutput?: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  url: string;
  note: string;
}

export interface Certification {
  title: string;
  badge: string;
  issuer: string;
  focus: string;
}

export interface OrganizationMembership {
  login: string;
  role: string;
  url: string;
  avatar: string;
  description: string;
}

export interface UpstreamHighlight {
  repo: string;
  role: string;
  stats: string;
  summary: string;
  prs: { number: number; url: string; label: string }[];
}

export interface Article {
  title: string;
  date: string;
  url: string;
  topic: string;
  readingTime?: number;
  reactions?: number;
}

export interface MonthlyVelocityPoint {
  month: string;
  merged: number;
  open: number;
  closed: number;
}

export type ContributionDay = [string, number, number];

export interface ContributionCalendarData {
  label: string;
  total: number;
  commits: number;
  prs: number;
  issues: number;
  reviews: number;
  weeks: ContributionDay[][];
}

export const PROFILE = {
  name: 'Dasmat Hansda',
  handle: 'Dasmat13',
  title: 'Cloud Native & Go Systems Engineer',
  bio: 'Member of kubernetes-sigs and backstage GitHub organizations. Go and Kubernetes contributor across Kueue, LeaderWorkerSet, Kubespray (Cilium plugin reviewer), Cilium, and OpenSSF Minder. Author of kubecorrelate, kubectl-tripwire, whystuck, and wiretrim.',
  location: 'Rourkela, India',
  github: 'https://github.com/Dasmat13',
  linkedin: 'https://www.linkedin.com/in/dasmat-hansda-591625324/',
  devstats: 'https://devstats.cluster.fun/?user=dasmat13',
  devto: 'https://dev.to/dasmat13',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  email: 'hansdadasmat06@gmail.com',
  avatar: 'https://avatars.githubusercontent.com/u/164524276?v=4'
};

export const ORGANIZATIONS: OrganizationMembership[] = [
  {
    "login": "kubernetes-sigs",
    "role": "Org Member \u00b7 Kubespray Cilium Reviewer",
    "url": "https://github.com/kubernetes-sigs",
    "avatar": "https://avatars.githubusercontent.com/u/36015203?v=4",
    "description": "Kubernetes Special Interest Groups"
  },
  {
    "login": "backstage",
    "role": "Org Member",
    "url": "https://github.com/backstage",
    "avatar": "https://avatars.githubusercontent.com/u/72526453?v=4",
    "description": "CNCF Backstage Developer Portal"
  }
];

export const OWNERS_REFS: OwnersRef[] = [
  {
    "repo": "kubernetes-sigs/kubespray",
    "path": "roles/network_plugin/cilium/OWNERS",
    "role": "reviewer",
    "url": "https://github.com/kubernetes-sigs/kubespray/blob/master/roles/network_plugin/cilium/OWNERS",
    "prUrl": "https://github.com/kubernetes-sigs/kubespray/pull/13802",
    "prLabel": "#13802",
    "scope": "Cilium CNI roles, BGP config, and network plugin lifecycle"
  }
];

export const KREW_PLUGINS: CliTool[] = [
  {
    "name": "kubecorrelate",
    "repo": "Dasmat13/kubecorrelate",
    "installCmd": "kubectl krew install correlate",
    "altInstallCmd": "go install github.com/Dasmat13/kubecorrelate/cmd/kubecorrelate@latest",
    "description": "CLI stream that correlates container logs, Kubernetes events, rollout updates, and node pressure signals in a single view.",
    "tech": [
      "Go",
      "client-go",
      "Krew"
    ],
    "url": "https://github.com/Dasmat13/kubecorrelate",
    "referenceUrl": "https://github.com/kubernetes-sigs/krew-index/pull/6078",
    "referenceLabel": "krew-index #6078",
    "version": "v0.1.6",
    "demoCmd": "kubectl correlate -n payments deploy/checkout",
    "demoOutput": [
      "14:21:03.112 [EVENT]  Scaled up replica set checkout-7d8c9b4f (2 -> 3)",
      "14:21:04.408 [NODE]   worker-3 MemoryPressure=True (allocatable 180Mi)",
      "14:21:05.002 [LOG]    checkout-7d8c9b4f-xk2m9 listening on :8080",
      "14:21:06.881 [EVENT]  Back-off restarting failed container checkout (OOMKilled)",
      "14:21:06.910 [HINT]   Correlated 1 OOMKill with node MemoryPressure on worker-3"
    ],
    "stars": 7,
    "forks": 1,
    "updatedAt": "2026-08-01",
    "downloads": 59
  },
  {
    "name": "kubectl-tripwire",
    "repo": "Dasmat13/kubectl-tripwire",
    "installCmd": "kubectl krew install tripwire",
    "altInstallCmd": "go install github.com/Dasmat13/kubectl-tripwire@latest",
    "description": "Admission webhook analyzer that probes webhook endpoints and flags timeout risks or fail-closed rules on control-plane namespaces.",
    "tech": [
      "Go",
      "AdmissionReview",
      "Krew"
    ],
    "url": "https://github.com/Dasmat13/kubectl-tripwire",
    "referenceUrl": "https://github.com/kubernetes-sigs/krew-index/pull/6107",
    "referenceLabel": "krew-index #6107",
    "version": "v0.1.0",
    "demoCmd": "kubectl tripwire admission",
    "demoOutput": [
      "Webhook: istio-sidecar-injector  [Mutating \u00b7 failurePolicy: Fail]",
      "  Service:   istio-system/istiod:443  (Endpoints: 1 of 3 ready)",
      "  Pods:      3 on 1 unique node (worker-2a), 1 zone (us-east-1a)",
      "  [HIGH]     Fail-closed webhook with degraded endpoints (31 ns)",
      "  [MEDIUM]   All backend pods scheduled on a single node",
      "Summary: 8 webhooks analyzed \u00b7 0 critical \u00b7 1 high \u00b7 1 medium"
    ],
    "stars": 2,
    "forks": 0,
    "updatedAt": "2026-07-22",
    "downloads": 39
  },
  {
    "name": "whystuck",
    "repo": "Dasmat13/whystuck",
    "installCmd": "go install github.com/Dasmat13/whystuck/cmd/whystuck@latest",
    "altInstallCmd": "curl -fsSL https://raw.githubusercontent.com/Dasmat13/whystuck/main/install.sh | sh",
    "description": "Zero-dependency Go CLI and kubectl plugin that traces Pending workloads across native scheduling, Kueue, Karpenter, PVCs, and crash loops.",
    "tech": [
      "Go 1.24",
      "kubectl plugin",
      "Kueue",
      "Karpenter"
    ],
    "url": "https://github.com/Dasmat13/whystuck",
    "version": "v0.1.0",
    "demoCmd": "whystuck job/train-llama-8b -n ml-training",
    "demoOutput": [
      "Job/train-llama-8b -> Workload/job-train-llama-8b -> LocalQueue/team-gpu",
      "  ClusterQueue/gpu-pool: nvidia.com/gpu usage 8/8 (nominalQuota exhausted)",
      "  Blocker: QuotaReserved=False (insufficient flavor quota on h100-on-demand)",
      "  Next:    kubectl describe clusterqueue gpu-pool"
    ],
    "stars": 1,
    "forks": 0,
    "updatedAt": "2026-12-08",
    "downloads": 6
  },
  {
    "name": "wiretrim",
    "repo": "Dasmat13/wiretrim",
    "installCmd": "go install github.com/Dasmat13/wiretrim/cmd/wiretrim@latest",
    "altInstallCmd": "curl -fsSL https://raw.githubusercontent.com/Dasmat13/wiretrim/main/install.sh | sh",
    "description": "Prefix-cache-safe local HTTP proxy that compacts noisy tool logs, redacts leaked keys and .env secrets pre-egress, and exposes a /_ui/ diff viewer.",
    "tech": [
      "Go 1.24",
      "HTTP Proxy",
      "Secret Redaction"
    ],
    "url": "https://github.com/Dasmat13/wiretrim",
    "version": "v0.1.0",
    "demoCmd": "wiretrim bench --sessions --limit 30",
    "demoOutput": [
      "Total context tokens:  2178171 -> 1736455  (saved 441716 \u00b7 20.3%)",
      "Tool output tokens:    1562895 -> 1126532  (-27.9%)",
      "Reducers:              aggressive_cap -416k \u00b7 ansi_strip -13.8k \u00b7 dedup -3.8k",
      "Secrets redacted:      6  (ENV_SECRET x6 pre-egress)"
    ],
    "stars": 1,
    "forks": 0,
    "updatedAt": "2026-12-08",
    "downloads": 12
  }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    title: 'open-ev-sim',
    description: 'Pure-Python forward-facing electric vehicle powertrain simulator modeling 1-RC Thevenin battery dynamics, PMSM efficiency maps, and regenerative braking.',
    tech: ['Python', 'Physics Simulation', 'Battery Modeling'],
    url: 'https://github.com/Dasmat13/open-ev-sim',
    note: 'Open Source · EV Simulator'
  },
  {
    title: 'GitWorld Engine',
    description: 'GitHub Action and TypeScript SVG engine that renders repository commits, issues, and language activity as an animated pixel-art city for profile READMEs.',
    tech: ['TypeScript', 'GitHub Actions', 'SVG'],
    url: 'https://github.com/Dasmat13/git-world-action',
    note: '5 stars · GitHub Action'
  },
  {
    title: 'CropDesk',
    description: 'Peer-to-peer agricultural marketplace with geo-proximity bid scoring (Bid * 0.6 + Proximity * 0.4), Socket.io real-time updates, and Docker deployment on AWS EC2.',
    tech: ['Node.js', 'Express', 'Socket.io', 'MongoDB', 'Docker'],
    url: 'https://github.com/Dasmat13/cropdesk',
    note: 'Published · IJSRP 2025'
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Kubernetes SIGs & Backstage Organization Member',
    badge: 'Org Member',
    issuer: 'github.com/kubernetes-sigs · github.com/backstage',
    focus: 'Active member of both CNCF GitHub organizations across Kueue, LeaderWorkerSet, Kubespray, and Backstage.'
  },
  {
    title: 'Kubespray Cilium Network Plugin Reviewer',
    badge: 'Reviewer',
    issuer: 'kubernetes-sigs/kubespray',
    focus: 'Appointed reviewer for Cilium CNI networking roles, BGP configuration, and cluster lifecycle automation (#13802).'
  },
  {
    title: 'Microsoft Certified: Azure Security Engineer Associate',
    badge: 'AZ-500',
    issuer: 'Microsoft',
    focus: 'Identity governance, RBAC, network threat mitigation, host security, and encryption in Azure.'
  },
  {
    title: 'Microsoft Certified: Azure Administrator Associate',
    badge: 'AZ-104',
    issuer: 'Microsoft',
    focus: 'Azure virtual networking, compute workloads, storage policies, and Entra ID.'
  },
  {
    title: 'AWS Prompt-Builder 2025 (Top 5 of 100+ Teams)',
    badge: 'Top 5%',
    issuer: 'Amazon Web Services',
    focus: 'Prompt efficiency and agent workflow design.'
  }
];

export const UPSTREAM_HIGHLIGHTS: UpstreamHighlight[] = [
  {
    repo: 'kubernetes-sigs/kueue',
    role: 'kubernetes-sigs Member',
    stats: '72 merged PRs · 38 issues',
    summary: 'Extended kueuectl CLI with cohort/topology flags, output shell completion, hyphenated resource support, and toleration validation. Added DisableStatefulSetWorkloadNameFallback feature gate, workload name annotation fallback, and kueueviz scheduling views.',
    prs: [
      { number: 17708, url: 'https://github.com/kubernetes-sigs/kueue/pull/17708', label: '#17708' },
      { number: 17937, url: 'https://github.com/kubernetes-sigs/kueue/pull/17937', label: '#17937' },
      { number: 20753, url: 'https://github.com/kubernetes-sigs/kueue/pull/20753', label: '#20753' },
      { number: 13661, url: 'https://github.com/kubernetes-sigs/kueue/pull/13661', label: '#13661' }
    ]
  },
  {
    repo: 'kubernetes-sigs/lws',
    role: 'kubernetes-sigs Member',
    stats: '27 merged PRs · 19 issues',
    summary: 'Graduated the LeaderWorkerSet configuration API to v1, hardened admission webhooks against replica overflow and deadlock configs, fixed controller nil-pointer/deletion lifecycle bugs, and added Helm upgrade e2e coverage.',
    prs: [
      { number: 1094, url: 'https://github.com/kubernetes-sigs/lws/pull/1094', label: '#1094' },
      { number: 913, url: 'https://github.com/kubernetes-sigs/lws/pull/913', label: '#913' },
      { number: 1269, url: 'https://github.com/kubernetes-sigs/lws/pull/1269', label: '#1269' },
      { number: 1303, url: 'https://github.com/kubernetes-sigs/lws/pull/1303', label: '#1303' }
    ]
  },
  {
    repo: 'kubernetes-sigs/kubespray',
    role: 'Cilium Reviewer',
    stats: '7 merged PRs · OWNERS',
    summary: 'Appointed reviewer for the Cilium network plugin in Kubespray OWNERS. Prevented unnecessary etcd certificate regeneration, enforced 0600 bootstrap etcd cert permissions, and extracted the dns_config role.',
    prs: [
      { number: 13802, url: 'https://github.com/kubernetes-sigs/kubespray/pull/13802', label: '#13802' },
      { number: 13716, url: 'https://github.com/kubernetes-sigs/kubespray/pull/13716', label: '#13716' },
      { number: 13603, url: 'https://github.com/kubernetes-sigs/kubespray/pull/13603', label: '#13603' }
    ]
  },
  {
    repo: 'backstage/backstage',
    role: 'backstage Member',
    stats: '18 merged PRs (incl. community-plugins)',
    summary: 'Isolated DOMPurify instances in TechDocs to prevent sanitizer hook pollution, fixed missing GitHub App installation handling, fixed catalog-backend 400 validation errors, and added viewer-aware scaffolder filtering.',
    prs: [
      { number: 34811, url: 'https://github.com/backstage/backstage/pull/34811', label: '#34811' },
      { number: 34833, url: 'https://github.com/backstage/backstage/pull/34833', label: '#34833' },
      { number: 36527, url: 'https://github.com/backstage/backstage/pull/36527', label: '#36527' },
      { number: 36096, url: 'https://github.com/backstage/backstage/pull/36096', label: '#36096' }
    ]
  },
  {
    repo: 'Kubernetes Core, Cilium, Argo CD & OpenSSF Minder',
    role: 'Contributor',
    stats: 'Merged PRs across core CNCF & OpenSSF',
    summary: 'Fixed deterministic preemption victim sorting in kubernetes/kubernetes, migrated ipcache node events to netip.Addr in cilium/cilium, normalized nested JQ numbers in mindersec/minder, added util/hash tests in argoproj/argo-cd, and fixed connection chip icons in meshery/meshery.',
    prs: [
      { number: 140999, url: 'https://github.com/kubernetes/kubernetes/pull/140999', label: 'k8s #140999' },
      { number: 47683, url: 'https://github.com/cilium/cilium/pull/47683', label: 'cilium #47683' },
      { number: 7465, url: 'https://github.com/mindersec/minder/pull/7465', label: 'minder #7465' },
      { number: 28867, url: 'https://github.com/argoproj/argo-cd/pull/28867', label: 'argo-cd #28867' },
      { number: 25491, url: 'https://github.com/meshery/meshery/pull/25491', label: 'meshery #25491' }
    ]
  }
];

export const ARTICLES: Article[] = [
  {
    "title": "I built kubectl-tripwire to find admission webhook problems before they break a cluster",
    "date": "2026-07-29",
    "url": "https://dev.to/dasmat13/i-built-kubectl-tripwire-to-find-admission-webhook-problems-before-they-break-a-cluster-4bh2",
    "topic": "GO / Kubernetes",
    "readingTime": 2,
    "reactions": 0
  },
  {
    "title": "Chronological K8s Debugging: Merging Logs, Events, and Node Alerts on the Fly",
    "date": "2026-07-15",
    "url": "https://dev.to/dasmat13/chronological-k8s-debugging-merging-logs-events-and-node-alerts-on-the-fly-c62",
    "topic": "Kubernetes / GO",
    "readingTime": 3,
    "reactions": 0
  },
  {
    "title": "Inside a Kubernetes Bug Fix: Investigating an Integer Overflow in Dynamic Resource Allocation (DRA)",
    "date": "2026-07-13",
    "url": "https://dev.to/dasmat13/inside-a-kubernetes-bug-fix-investigating-an-integer-overflow-in-dynamic-resource-allocation-dra-2mn2",
    "topic": "Kubernetes / Opensource",
    "readingTime": 2,
    "reactions": 0
  },
  {
    "title": "I Built GitWorld Engine: A GitHub Action That Turns Your Contributions into an Animated City",
    "date": "2026-07-11",
    "url": "https://dev.to/dasmat13/i-built-gitworld-engine-a-github-action-that-turns-your-contributions-into-an-animated-city-302",
    "topic": "Github / Opensource",
    "readingTime": 2,
    "reactions": 1
  }
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Lovely Professional University, Punjab',
  period: '2022 – 2026'
};

export const ALL_PULL_REQUESTS: PullRequest[] = [
  {
    "number": 6109,
    "repo": "llm-d/llm-d-router",
    "title": "fix(epp): reject unsupported file-discovery flags in --validate-config",
    "url": "https://github.com/llm-d/llm-d-router/pull/6109",
    "state": "open",
    "created_at": "2026-12-25",
    "updated_at": "2026-12-25",
    "sig": "Ecosystem & Web",
    "tech": "Go",
    "labels": [
      "size/M",
      "area/epp"
    ],
    "additions": 49,
    "deletions": 18,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "**What type of PR is this?** /kind bug **What this PR does / why we need it**: Move the `--enable-scheduling-capture` and `--scheduling-decisions-history` refusals for file-discovery mode into a shared `validateFileDiscoveryFlags` helper called by both `validateConfig` (when `...",
    "linkedIssues": [
      {
        "number": 5966,
        "repo": "llm-d/llm-d-router",
        "url": "https://github.com/llm-d/llm-d-router/issues/5966",
        "title": "--validate-config accepts flags that file-discovery mode refuses at startup"
      }
    ]
  },
  {
    "number": 13143,
    "repo": "backstage/community-plugins",
    "title": "chore(gitops-profiles): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/13143",
    "state": "merged",
    "created_at": "2026-12-24",
    "updated_at": "2026-12-28",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/gitops-profiles"
    ],
    "additions": 2283,
    "deletions": 59,
    "changedFiles": 2,
    "commits": 2,
    "mergedAt": "2026-12-28",
    "bodyExcerpt": "Migrated `workspaces/gitops-profiles` to Jest 30 for #7868. Added `jest@^30`, `@types/jest@^30`, `@jest/environment-jsdom-abstract@^30`, `jsdom@^27`, and `@types/jsdom@^27` to the workspace root devDependencies. No plugin code changed so no changeset needed. - `backstage-cli r..."
  },
  {
    "number": 13142,
    "repo": "backstage/community-plugins",
    "title": "chore(nomad): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/13142",
    "state": "open",
    "created_at": "2026-12-24",
    "updated_at": "2026-12-24",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/nomad"
    ],
    "additions": 2277,
    "deletions": 67,
    "changedFiles": 2,
    "commits": 2,
    "bodyExcerpt": "Migrated `workspaces/nomad` to Jest 30 for #7868. Added `jest@^30`, `@types/jest@^30`, `@jest/environment-jsdom-abstract@^30`, `jsdom@^27`, and `@types/jsdom@^27` to the workspace root devDependencies. No plugin code changed so no changeset needed. - `backstage-cli repo test -..."
  },
  {
    "number": 7719,
    "repo": "mindersec/minder",
    "title": "Retry GitHub hooks and check runs after rate-limit reset",
    "url": "https://github.com/mindersec/minder/pull/7719",
    "state": "merged",
    "created_at": "2026-12-24",
    "updated_at": "2026-12-24",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "additions": 518,
    "deletions": 49,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-24",
    "bodyExcerpt": "In `internal/providers/github/common.go`, five GitHub API mutating methods waited on `waitForRateLimitReset` without retrying via `performWithRetry`: - `DeleteHook` returned `c.waitForRateLimitReset(ctx, err)` directly, reporting `nil` after waiting without deleting the webhoo..."
  },
  {
    "number": 145983,
    "repo": "ClickHouse/ClickHouse",
    "title": "Stop replaying stale client settings after SET profile",
    "url": "https://github.com/ClickHouse/ClickHouse/pull/145983",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-24",
    "sig": "Observability & Data",
    "tech": "C++",
    "labels": [
      "comp-cli",
      "external"
    ],
    "additions": 84,
    "deletions": 1,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "Fixes https://github.com/ClickHouse/ClickHouse/issues/140026 - Bug Fix (user-visible misbehavior in an official stable release) Clear previously changed client settings when `SET profile` succeeds in `clickhouse-client` so subsequent queries do not override writable profiles o...",
    "linkedIssues": [
      {
        "number": 140026,
        "repo": "ClickHouse/ClickHouse",
        "url": "https://github.com/ClickHouse/ClickHouse/issues/140026",
        "title": "`clickhouse-client` replays stale settings after `SET profile`"
      }
    ]
  },
  {
    "number": 145981,
    "repo": "ClickHouse/ClickHouse",
    "title": "Use view storage StorageID (with UUID) for materialized view insert deduplication",
    "url": "https://github.com/ClickHouse/ClickHouse/pull/145981",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-24",
    "sig": "Observability & Data",
    "tech": "C++",
    "labels": [
      "comp-materialized-view",
      "external"
    ],
    "additions": 61,
    "deletions": 6,
    "changedFiles": 4,
    "commits": 1,
    "bodyExcerpt": "Fixes https://github.com/ClickHouse/ClickHouse/issues/145155 Fixes https://github.com/ClickHouse/ClickHouse/issues/139458 - Bug Fix (user-visible misbehavior in an official stable release) Use the materialized view storage's own `StorageID` (including its UUID in `Atomic` data...",
    "linkedIssues": [
      {
        "number": 139458,
        "repo": "ClickHouse/ClickHouse",
        "url": "https://github.com/ClickHouse/ClickHouse/issues/139458",
        "title": "Materialized views with ambiguous qualified names silently lose rows to deduplication"
      },
      {
        "number": 145155,
        "repo": "ClickHouse/ClickHouse",
        "url": "https://github.com/ClickHouse/ClickHouse/issues/145155",
        "title": "Materialized view re-created under the same name silently loses rows to deduplication"
      }
    ]
  },
  {
    "number": 21600,
    "repo": "kubernetes-sigs/kueue",
    "title": "MultiKueue: check owner UID before ResetLocalStatus",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21600",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-27",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/XXL",
      "do-not-merge/hold"
    ],
    "additions": 1506,
    "deletions": 13,
    "changedFiles": 26,
    "commits": 6,
    "bodyExcerpt": "/kind bug Follow-up to #20953 review feedback. Adds `expectedUID types.UID` to `jobframework.MultiKueueLocalStatusResetter.ResetLocalStatus`, stores `owner.UID` as `controllerUID` on `wlGroup`, and skips the reset when `expectedUID` is non-empty and does not match the local ob..."
  },
  {
    "number": 1494,
    "repo": "kubernetes-sigs/lws",
    "title": "KEP-1493: add spec.suspend for LeaderWorkerSet and DisaggregatedSet",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1494",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/feature",
      "release-note-none",
      "size/L",
      "kind/documentation"
    ],
    "additions": 432,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "/kind feature /kind documentation Adds KEP-1493 (`keps/1493-suspend/`) proposing `spec.suspend` (`*bool`) and `Suspended` status conditions on `LeaderWorkerSet` and `DisaggregatedSet`. Setting `suspend: true` scales running replica groups down to zero cleanly without overwriti..."
  },
  {
    "number": 1492,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: guard nil SubGroupPolicy.SubGroupSize in controllers",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1492",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-25",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note-none",
      "size/M"
    ],
    "additions": 67,
    "deletions": 6,
    "changedFiles": 4,
    "commits": 2,
    "bodyExcerpt": "/kind bug Guards `SubGroupPolicy.SubGroupSize != nil` before dereferencing `*...SubGroupPolicy.SubGroupSize` in `buildLeaderPodTemplateApplyConfiguration` (`pkg/controllers/leaderworkerset_controller.go`) and `constructWorkerStatefulSetApplyConfiguration` (`pkg/controllers/pod...",
    "linkedIssues": [
      {
        "number": 1491,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1491",
        "title": "\ud83d\udc1b Nil pointer panics when subGroupPolicy.subGroupSize is nil in controllers"
      }
    ]
  },
  {
    "number": 1490,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: use full field path and string value in schedulerProvider validation",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1490",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note-none",
      "lgtm",
      "size/S"
    ],
    "additions": 21,
    "deletions": 4,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "/kind bug Updates `schedulerProviderPath` in `pkg/config/validation.go` from `schedulerProvider` to `gangSchedulingManagement.schedulerProvider` to match `Configuration.GangSchedulingManagement`, and passes `*c.GangSchedulingManagement.SchedulerProvider` instead of the `*strin...",
    "linkedIssues": [
      {
        "number": 1489,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1489",
        "title": "\ud83d\udc1b Config validation reports wrong field path and pointer address for schedulerProvider"
      }
    ]
  },
  {
    "number": 1487,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: set LeaderWorkerSet Kind in NewRevision OwnerReference",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1487",
    "state": "merged",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note-none",
      "lgtm",
      "size/S"
    ],
    "additions": 27,
    "deletions": 1,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-23",
    "bodyExcerpt": "/kind bug `NewRevision` in `pkg/utils/revision/revision_utils.go` used `leaderworkerset.GroupVersion.WithKind(lws.Kind)` when building the `ControllerRevision` `OwnerReference`, leaving `OwnerReference.Kind` empty when `lws.Kind` is unset (such as on typed client reads or `App...",
    "linkedIssues": [
      {
        "number": 1486,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1486",
        "title": "\ud83d\udc1b NewRevision sets empty OwnerReference.Kind when lws.Kind is unset"
      }
    ]
  },
  {
    "number": 1485,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: guard nil Spec.Replicas in StatefulsetReady",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1485",
    "state": "merged",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note-none",
      "lgtm",
      "size/S"
    ],
    "additions": 13,
    "deletions": 1,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-23",
    "bodyExcerpt": "/kind bug `StatefulsetReady` in `pkg/utils/statefulset/statefulset_utils.go` previously dereferenced `*sts.Spec.Replicas` directly, panicking if `Spec.Replicas` was nil. This adds a `sts.Spec.Replicas != nil` guard and a unit test covering nil `Spec.Replicas`.",
    "linkedIssues": [
      {
        "number": 1484,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1484",
        "title": "\ud83d\udc1b Nil pointer panic in StatefulsetReady when Spec.Replicas is nil"
      }
    ]
  },
  {
    "number": 1483,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: refresh LeaderWorkerSet after pruning restart count annotations",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1483",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note-none",
      "size/L"
    ],
    "additions": 261,
    "deletions": 9,
    "changedFiles": 5,
    "commits": 3,
    "bodyExcerpt": "/kind bug `mutateGroupRestartCountsWithReader` now returns the updated `LeaderWorkerSet` after `Update` succeeds, and `pruneScaledDownGroupRestartCounts` / `pruneHashGroupRestartCounts` (plus `cleanupObsoleteGroupRestartCounts`) refresh the caller's `lws` in place when `UID` a...",
    "linkedIssues": [
      {
        "number": 1482,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1482",
        "title": "\ud83d\udc1b Reconcile uses stale LeaderWorkerSet after pruning group restart counts"
      }
    ]
  },
  {
    "number": 13904,
    "repo": "kubernetes-sigs/kubespray",
    "title": "docs: remove obsolete sponsor, OpenStack clouds, and GlusterFS section",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13904",
    "state": "merged",
    "created_at": "2026-12-22",
    "updated_at": "2026-12-23",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "labels": [
      "size/S",
      "lgtm",
      "ok-to-test",
      "approved"
    ],
    "additions": 1,
    "deletions": 17,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-12-23",
    "bodyExcerpt": "/kind documentation /kind cleanup Split out from #13868 so the link checker PR doesn't remove doc content: - Remove Equinix Metal from the CI sponsor list in `README.md` (shut down June 30, 2026) - Remove dead OpenStack public cloud entries (`Auro`, `EnterCloudSuite`) from `co..."
  },
  {
    "number": 7669,
    "repo": "mindersec/minder",
    "title": "Return close error for mindev test junit file",
    "url": "https://github.com/mindersec/minder/pull/7669",
    "state": "merged",
    "created_at": "2026-12-22",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "additions": 100,
    "deletions": 7,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-23",
    "bodyExcerpt": "`cmd/dev/app/test/test.go` used `defer f.Close()` when writing `--junit-file`, dropping any error returned when closing the JUnit XML report. This extracts `writeJUnitFile` and `writeAndCloseJUnit(dst io.WriteCloser, results []ruletest.TestRun)` so the file is closed explicitl..."
  },
  {
    "number": 7668,
    "repo": "mindersec/minder",
    "title": "Match rule and test extensions case-insensitively",
    "url": "https://github.com/mindersec/minder/pull/7668",
    "state": "merged",
    "created_at": "2026-12-22",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "additions": 83,
    "deletions": 13,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-23",
    "bodyExcerpt": "`loadRulesFromDir` and `RunPaths` in `pkg/ruletest/runner.go` matched `.yaml`, `.yml`, `.rego`, and `.star` extensions case-sensitively, while `fileconvert.DecoderForFile` and `mindev ruletype lint` (#7652) accept mixed-case and uppercase extensions. On case-sensitive filesyst..."
  },
  {
    "number": 7665,
    "repo": "mindersec/minder",
    "title": "Close opened file in structured datasource",
    "url": "https://github.com/mindersec/minder/pull/7665",
    "state": "merged",
    "created_at": "2026-12-22",
    "updated_at": "2026-12-22",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "additions": 74,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-22",
    "bodyExcerpt": "`parseFileAlternatives` in `internal/datasources/structured/handler.go` opens a `billy.File` via `openFirstAlternative` and passes it to `parseFile` without closing it. On OS-backed filesystems (such as `osfs` in TestKit), each evaluation leaks an open file descriptor. This cl..."
  },
  {
    "number": 7664,
    "repo": "mindersec/minder",
    "title": "Return close error in profile export",
    "url": "https://github.com/mindersec/minder/pull/7664",
    "state": "merged",
    "created_at": "2026-12-22",
    "updated_at": "2026-12-22",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "additions": 91,
    "deletions": 2,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-22",
    "bodyExcerpt": "Follow-up to #7632. `writeExportFile` in `cmd/cli/app/profile/export.go` used `defer file.Close()`, which dropped any error returned by `Close()` after `io.Copy` succeeded. This extracts `writeAndCloseExport(dst io.WriteCloser, contents io.Reader)` so `writeExportFile`: - clos..."
  },
  {
    "number": 26112,
    "repo": "meshery/meshery",
    "title": "fix(server): emit design download event after response write",
    "url": "https://github.com/meshery/meshery/pull/26112",
    "state": "open",
    "created_at": "2026-12-19",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "React / TypeScript",
    "labels": [
      "component/server"
    ],
    "additions": 401,
    "deletions": 70,
    "changedFiles": 2,
    "commits": 8,
    "bodyExcerpt": "Emit DesignDownloadEvent only after response writes succeed on all four download paths, attach design identity and structured error metadata on export failures, and cover all paths in unit tests. - Deferred `events.DesignDownloadEvent` emission in `DownloadMesheryPatternHandle...",
    "linkedIssues": [
      {
        "number": 26068,
        "repo": "meshery/meshery",
        "url": "https://github.com/meshery/meshery/issues/26068",
        "title": "[Server] A failed design download records a \u201cDownloaded\u201d event even when the response is HTTP 500"
      }
    ]
  },
  {
    "number": 7625,
    "repo": "mindersec/minder",
    "title": "Return DB errors in getProviderCredentials",
    "url": "https://github.com/mindersec/minder/pull/7625",
    "state": "merged",
    "created_at": "2026-12-19",
    "updated_at": "2026-12-22",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "additions": 96,
    "deletions": 8,
    "changedFiles": 6,
    "commits": 1,
    "mergedAt": "2026-12-22",
    "bodyExcerpt": "`getProviderCredentials` in the DockerHub, Quay, and GitLab provider managers checked `if errors.Is(err, sql.ErrNoRows)` instead of `if err != nil` after calling `GetAccessTokenByProjectID`. On any other DB or context error, `err` was ignored, `encToken` stayed zero-valued, an..."
  },
  {
    "number": 7623,
    "repo": "mindersec/minder",
    "title": "Return publish errors from handleProfileInitEvent",
    "url": "https://github.com/mindersec/minder/pull/7623",
    "state": "merged",
    "created_at": "2026-12-19",
    "updated_at": "2026-12-22",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "additions": 3,
    "deletions": 7,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-22",
    "bodyExcerpt": "`handleProfileInitEvent` returned `nil` when `publishProfileInitEvents` failed, with a comment saying Watermill would retry the message. Watermill only retries on a non-nil error, so any transient error from `GetEntitiesByProjectHierarchy` or `Publish` silently dropped evaluat..."
  },
  {
    "number": 25640,
    "repo": "meshery/meshery",
    "title": "fix(server): enforce per-selector-set deny rules and registrant matching",
    "url": "https://github.com/meshery/meshery/pull/25640",
    "state": "merged",
    "created_at": "2026-12-14",
    "updated_at": "2026-12-19",
    "sig": "CNCF & OpenSSF",
    "tech": "React / TypeScript",
    "labels": [
      "component/server"
    ],
    "additions": 636,
    "deletions": 24,
    "changedFiles": 4,
    "commits": 4,
    "mergedAt": "2026-12-19",
    "bodyExcerpt": "Rebase fix/policy-deny-selectors onto master (resolving the eval_rules.go conflict with origin/master commit e9075f0e5de which already added deny parameter to matchComponentPairs, while keeping policy_hierarchical.go, feasibility.go, engine.go, and eval_rules_test.go fixes for...",
    "linkedIssues": [
      {
        "number": 24950,
        "repo": "meshery/meshery",
        "url": "https://github.com/meshery/meshery/issues/24950",
        "title": "[Server] Go policy engine: deny selectors ignored in EdgeNonBinding/Wallet and over-scoped in Hierarchical"
      }
    ]
  },
  {
    "number": 21098,
    "repo": "kubernetes-sigs/kueue",
    "title": "dra: reject MultiKueue workloads using counter or capacity quota",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21098",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-22",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "impact": "Skips local ResourceSlice checks when validating MultiKueue counters and capacity.",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "size/XL"
    ],
    "additions": 529,
    "deletions": 6,
    "changedFiles": 7,
    "commits": 3,
    "bodyExcerpt": "/kind bug /area multikueue /area dra Treats DRA counter-based (`KueueDRAIntegrationPartitionableDevices`) and capacity-based (`KueueDRAIntegrationConsumableCapacity`) quota as unsupported with MultiKueue, because the manager cluster does not sync `ResourceSlice` objects from w...",
    "linkedIssues": [
      {
        "number": 21091,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/21091",
        "title": "\ud83d\udc1b \ud83d\udc1b MultiKueue: ResourceSlice checks fail for DRA partitionable counters and consumable capacity on manager cluster"
      }
    ]
  },
  {
    "number": 21097,
    "repo": "kubernetes-sigs/kueue",
    "title": "ray: inject and validate ElasticJobSchedulingGate in RayJob and RayService webhooks",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21097",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-22",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Injects and validates ElasticJobSchedulingGate inside RayJob and RayService admission webhooks.",
    "labels": [
      "kind/bug",
      "release-note",
      "size/XXL",
      "area/integrations"
    ],
    "additions": 1294,
    "deletions": 108,
    "changedFiles": 15,
    "commits": 6,
    "bodyExcerpt": "/kind bug /area integrations Brings `RayJobWebhook` and `RayServiceWebhook` in line with `RayClusterWebhook` when `ElasticJobsViaWorkloadSlices` is enabled on workload-sliced Ray jobs, and stops gating/validating unmanaged elastic jobs: - Extracts shared helpers `IsAnElasticJo...",
    "linkedIssues": [
      {
        "number": 21092,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/21092",
        "title": "\ud83d\udc1b Ray elastic scheduling gate (fix/ray-elastic-scheduling-gate)"
      }
    ]
  },
  {
    "number": 21096,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueueviz: add Topology, AdmissionCheck, and scheduling details views",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21096",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2027-01-01",
    "sig": "SIG Scheduling",
    "tech": "Go / React",
    "impact": "Adds Topology, AdmissionCheck, and scheduling detail views to the kueueviz dashboard.",
    "labels": [
      "kind/feature",
      "release-note",
      "size/XXL",
      "area/dashboard"
    ],
    "additions": 2908,
    "deletions": 26,
    "changedFiles": 46,
    "commits": 9,
    "bodyExcerpt": "/kind feature /area dashboard Adds `Topology` and `AdmissionCheck` views and surfaces additional scheduling/status metadata across KueueViz: - **RBAC**: Grants `get`, `list`, and `watch` on `topologies` and `admissionchecks` in `charts/kueue/templates/kueueviz/clusterrole.yaml...",
    "linkedIssues": [
      {
        "number": 21093,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/21093",
        "title": "\u2728 kueueviz: add Topology and AdmissionCheck views and expose scheduling details"
      }
    ]
  },
  {
    "number": 21095,
    "repo": "kubernetes-sigs/kueue",
    "title": "cleanup: remove deprecated visibility emptyDir volume and LWS QueueLabel backfill",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21095",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note",
      "size/L",
      "needs-rebase",
      "kind/cleanup"
    ],
    "additions": 26,
    "deletions": 122,
    "changedFiles": 7,
    "commits": 1,
    "bodyExcerpt": "/kind cleanup /area integrations Now that `main` is on the 0.22 cycle, this removes two compatibility shims marked for removal: 1. Removes the deprecated unused `visibility` `emptyDir` volume and `/visibility` mount when cert-manager is disabled (`Remove in 0.22`) from `charts...",
    "linkedIssues": [
      {
        "number": 21094,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/21094",
        "title": "\ud83e\uddf9 cleanup: remove deprecated visibility emptyDir volume and LWS QueueLabel backfill"
      }
    ]
  },
  {
    "number": 7479,
    "repo": "mindersec/minder",
    "title": "fix(ingester): fix hunk header and no-newline tracking in full diff",
    "url": "https://github.com/mindersec/minder/pull/7479",
    "state": "merged",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-16",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "impact": "Fixes hunk header parsing and no-newline tracking in Minder full diff ingestion.",
    "additions": 204,
    "deletions": 9,
    "changedFiles": 2,
    "commits": 2,
    "mergedAt": "2026-12-16",
    "bodyExcerpt": "Fixes three line-number tracking bugs in `ingestFileForFullDiff` (`DiffTypeFull`) in `internal/engine/ingester/diff/diff.go`: - Match unified diff hunk headers where single-line counts are omitted (such as `@@ -0,0 +1 @@`, `@@ -1 +1 @@`, and `@@ -1,3 +1 @@`). Previously these..."
  },
  {
    "number": 13868,
    "repo": "kubernetes-sigs/kubespray",
    "title": "Ci/link checker",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13868",
    "state": "open",
    "created_at": "2026-12-12",
    "updated_at": "2026-12-23",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "CI / Docs",
    "labels": [
      "size/L",
      "kind/feature",
      "kind/documentation",
      "release-note-none"
    ],
    "additions": 161,
    "deletions": 23,
    "changedFiles": 18,
    "commits": 5,
    "bodyExcerpt": "/kind documentation /kind feature Adds a GitHub Actions workflow using hash-pinned `lycheeverse/lychee-action` (v2.9.0 / `lychee` 0.24.2) and `lychee.toml` to catch broken internal and external links in Markdown and HTML files, and fixes the existing broken links across the re...",
    "linkedIssues": [
      {
        "number": 12104,
        "repo": "kubernetes-sigs/kubespray",
        "url": "https://github.com/kubernetes-sigs/kubespray/issues/12104",
        "title": "CI check for broken Link"
      }
    ]
  },
  {
    "number": 7465,
    "repo": "mindersec/minder",
    "title": "fix(eval): normalize nested numbers in JQ evaluator",
    "url": "https://github.com/mindersec/minder/pull/7465",
    "state": "merged",
    "created_at": "2026-12-12",
    "updated_at": "2026-12-13",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "impact": "Normalizes nested numeric types inside the OpenSSF Minder JQ rule evaluator.",
    "additions": 183,
    "deletions": 9,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-12",
    "bodyExcerpt": "`standardizeNumbers` in `internal/engine/eval/jq/jq.go` only converted top-level scalar numeric values to `float64`. When comparing nested maps or slices against `constant` or `profile` values from `structpb` (which stores numbers as `float64`), `int`, `int64`, and `json.Numbe...",
    "linkedIssues": [
      {
        "number": 7464,
        "repo": "mindersec/minder",
        "url": "https://github.com/mindersec/minder/issues/7464",
        "title": "jq evaluator fails on nested numbers in maps and slices"
      }
    ]
  },
  {
    "number": 7456,
    "repo": "mindersec/minder",
    "title": "Fix structured file extension matching and order",
    "url": "https://github.com/mindersec/minder/pull/7456",
    "state": "closed",
    "created_at": "2026-12-12",
    "updated_at": "2026-12-12",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "additions": 165,
    "deletions": 22,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "`filepath.Ext` includes a leading dot (e.g. `.toml`), while the decoders in `internal/datasources/structured/decoders.go` report extensions without one (`toml`, `json`, `yaml`, `yml`). Because of that, `parseFile` never matched any extension and fell back to iterating the `dec...",
    "linkedIssues": [
      {
        "number": 7340,
        "repo": "mindersec/minder",
        "url": "https://github.com/mindersec/minder/issues/7340",
        "title": "structured datasource: parseFile never matches file extensions, causing TOML files to randomly decode as YAML strings"
      }
    ]
  },
  {
    "number": 25491,
    "repo": "meshery/meshery",
    "title": "fix(ui): resolve connection chip icons from connection definitions",
    "url": "https://github.com/meshery/meshery/pull/25491",
    "state": "merged",
    "created_at": "2026-12-11",
    "updated_at": "2026-12-13",
    "sig": "CNCF & OpenSSF",
    "tech": "React / TypeScript",
    "impact": "Resolves connection chip icons directly from Meshery connection definitions.",
    "additions": 766,
    "deletions": 33,
    "changedFiles": 17,
    "commits": 5,
    "mergedAt": "2026-12-12",
    "bodyExcerpt": "Resolve issue #15707 (\"all connection-chips should use img source from their connection definitions\") in Meshery UI, including preserving per-connection kindLogo in connectionsToK8sContexts and DeployConfirmationModal, keeping all commits signed off for DCO, and pushing an att...",
    "linkedIssues": [
      {
        "number": 15707,
        "repo": "meshery/meshery",
        "url": "https://github.com/meshery/meshery/issues/15707",
        "title": "fix: all connection-chips should use img source from their connection definitions."
      }
    ]
  },
  {
    "number": 20953,
    "repo": "kubernetes-sigs/kueue",
    "title": "MultiKueue: implement ResetLocalStatus for remaining batch/ML adapters",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20953",
    "state": "open",
    "created_at": "2026-12-10",
    "updated_at": "2026-12-27",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/XXL"
    ],
    "additions": 1274,
    "deletions": 0,
    "changedFiles": 18,
    "commits": 3,
    "bodyExcerpt": "/kind bug Follows up on #20298 to implement `jobframework.MultiKueueLocalStatusResetter` (`ResetLocalStatus`) across the remaining non-elastic MultiKueue job integrations: - **JobSet**: resets `Status.ReplicatedJobsStatus[i].Active = 0`. - **TrainJob**: resets `Status.JobsStat...",
    "linkedIssues": [
      {
        "number": 20952,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/20952",
        "title": "\ud83d\udc1b  MultiKueue: implement ResetLocalStatus for remaining job adapters"
      }
    ]
  },
  {
    "number": 20864,
    "repo": "kubernetes-sigs/kueue",
    "title": "site: fix broken relative docs links and .md URL suffixes",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20864",
    "state": "closed",
    "created_at": "2026-12-09",
    "updated_at": "2026-12-10",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "release-note-none",
      "size/M",
      "do-not-merge/hold",
      "kind/documentation"
    ],
    "additions": 20,
    "deletions": 20,
    "changedFiles": 8,
    "commits": 1,
    "bodyExcerpt": "/kind documentation Adds the missing leading `/` to 19 internal `(docs/...)` links across `site/content/en/docs/` so Hugo resolves them from the site root instead of relative to the current page, and removes literal `.md` suffixes from `external-frameworks.md` and `setup_wait_..."
  },
  {
    "number": 20753,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add shell completion for --output flag",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20753",
    "state": "merged",
    "created_at": "2026-12-08",
    "updated_at": "2026-12-10",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Adds shell completion support for the --output flag in kueuectl.",
    "labels": [
      "kind/feature",
      "release-note",
      "lgtm",
      "approved"
    ],
    "additions": 79,
    "deletions": 15,
    "changedFiles": 17,
    "commits": 2,
    "mergedAt": "2026-12-10",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind feature Adds `flags.AddPrintFlags` in `cmd/kueuectl/app/flags/flags.go` to wire `genericclioptions.PrintFlags` and register shell completion for `--output` (`-o`) using `printFlags.AllowedFormats()` (plus `\"wide\"` on `kueuectl list pods`) across all 14 `create`, `list`,...",
    "linkedIssues": [
      {
        "number": 20750,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/20750",
        "title": "\u2728 kueuectl: add shell completion for --output flag"
      }
    ]
  },
  {
    "number": 20752,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: remove redundant SetFeatureGateDuringTest calls for default-true gates",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20752",
    "state": "merged",
    "created_at": "2026-12-08",
    "updated_at": "2026-12-10",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 0,
    "deletions": 45,
    "changedFiles": 20,
    "commits": 1,
    "mergedAt": "2026-12-10",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind cleanup Removes redundant `features.SetFeatureGateDuringTest(..., true)` calls across unit and integration tests for Beta feature gates that already default to `true`, keeping calls that restore a gate after disabling it in the same test. Follow-up to #20606. This change...",
    "linkedIssues": [
      {
        "number": 20751,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/20751",
        "title": "\ud83e\uddf9 test: remove remaining redundant SetFeatureGateDuringTest(..., true) calls for default-enabled gates"
      }
    ]
  },
  {
    "number": 1437,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: guard nil LeaderWorkerTemplate.Size dereferences in controllers",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1437",
    "state": "merged",
    "created_at": "2026-12-08",
    "updated_at": "2026-12-22",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "impact": "Guards against nil LeaderWorkerTemplate.Size dereferences across LWS controllers.",
    "labels": [
      "kind/bug",
      "release-note-none",
      "size/L",
      "lgtm"
    ],
    "additions": 128,
    "deletions": 10,
    "changedFiles": 6,
    "commits": 1,
    "mergedAt": "2026-12-22",
    "bodyExcerpt": "/kind bug Replaces the remaining direct `*LeaderWorkerTemplate.Size` dereferences in `pkg/controllers` with `ptr.Deref(..., 1)`, matching the rest of `pkg/controllers`, `pkg/schedulerprovider`, and `pkg/utils`: - `pkg/controllers/leaderworkerset_controller.go` - `pkg/controlle...",
    "linkedIssues": [
      {
        "number": 1436,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1436",
        "title": "\ud83d\udc1b Nil pointer panics when leaderWorkerTemplate.size is nil in controllers"
      }
    ]
  },
  {
    "number": 1435,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: guard nil rollingUpdateConfiguration and partition in controllers and webhook",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1435",
    "state": "merged",
    "created_at": "2026-12-08",
    "updated_at": "2026-12-22",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note-none",
      "size/L",
      "lgtm"
    ],
    "additions": 218,
    "deletions": 17,
    "changedFiles": 6,
    "commits": 3,
    "mergedAt": "2026-12-22",
    "bodyExcerpt": "/kind bug Guards nil `RollingUpdateConfiguration` and `Partition` dereferences in the LeaderWorkerSet controllers and defaults `Partition` when `RollingUpdateConfiguration` is non-nil in the mutating webhook: - `LeaderWorkerSetWebhook.Default`: sets `Partition` to `0` when `Ro...",
    "linkedIssues": [
      {
        "number": 1434,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1434",
        "title": "\ud83d\udc1b Nil pointer panics when rollingUpdateConfiguration or partition is omitted"
      }
    ]
  },
  {
    "number": 20629,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: reject empty-key tolerations with '=' or missing effect",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20629",
    "state": "merged",
    "created_at": "2026-12-07",
    "updated_at": "2026-12-08",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Rejects empty-key tolerations with '=' or missing effect in kueuectl CLI validation.",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved"
    ],
    "additions": 15,
    "deletions": 2,
    "changedFiles": 2,
    "commits": 2,
    "mergedAt": "2026-12-08",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind bug Updates `parseToleration` in `cmd/kueuectl/app/create/create_resourceflavor.go` to reject toleration specs where `len(key) == 0` and either `len(effect) == 0` or `=` is present (such as `\"=\"`, `\"=:NoSchedule\"`, and `\":\"`). Adds unit test cases in `cmd/kueuectl/app/cr...",
    "linkedIssues": [
      {
        "number": 20625,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/20625",
        "title": "\ud83d\udc1b  kueuectl create resourceflavor: parseToleration accepts \"=\" and \":\" specs with empty key"
      }
    ]
  },
  {
    "number": 20624,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: fix filterList capacity and --for type error handling in list workload",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20624",
    "state": "merged",
    "created_at": "2026-12-07",
    "updated_at": "2026-12-08",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "impact": "Fixes filterList slice capacity and --for type error handling in kueuectl list workload.",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 23,
    "deletions": 5,
    "changedFiles": 2,
    "commits": 4,
    "mergedAt": "2026-12-08",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind bug Fixes `WorkloadOptions.filterList` in `cmd/kueuectl/app/list/list_workload.go` to preallocate `filteredItems` with `len(list.Items)` instead of `len(o.LocalQueueFilter)`. Updates `WorkloadOptions.Complete` to return `fmt.Errorf(\"unexpected type %T\", infos[0].Object)`...",
    "linkedIssues": [
      {
        "number": 20623,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/20623",
        "title": "\ud83d\udc1b kueuectl list workload: wrong slice capacity in filterList and broken --for unexpected type handling"
      }
    ]
  },
  {
    "number": 20618,
    "repo": "kubernetes-sigs/kueue",
    "title": "[website] docs: bump genref and regenerate API reference field names",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20618",
    "state": "merged",
    "created_at": "2026-12-07",
    "updated_at": "2026-12-07",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "kind/bug",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 39,
    "deletions": 36,
    "changedFiles": 4,
    "commits": 1,
    "mergedAt": "2026-12-07",
    "bodyExcerpt": "/kind bug /kind documentation /area website Manual cherry-pick of #20549 onto `website` (the automated cherry-pick conflicted in `hack/tools/go.mod` and `hack/tools/go.sum` because `website` is on slightly older tool dependencies). Resolved by running `go get github.com/kubern..."
  },
  {
    "number": 20549,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: bump genref and regenerate API reference field names",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20549",
    "state": "merged",
    "created_at": "2026-12-07",
    "updated_at": "2026-12-07",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "kind/bug",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 39,
    "deletions": 36,
    "changedFiles": 4,
    "commits": 1,
    "mergedAt": "2026-12-07",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind bug /kind documentation /area website Bumps `github.com/kubernetes-sigs/reference-docs/genref` in `hack/tools/go.mod` to pick up kubernetes-sigs/reference-docs#478 (`748c74eb7b8f`), and regenerates `site/content/en/docs/reference/` via `make generate-apiref`. This strips...",
    "linkedIssues": [
      {
        "number": 19368,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19368",
        "title": "\ud83d\udc1b API reference field names include JSON tag options"
      }
    ]
  },
  {
    "number": 20048,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add --cohort filter flag for list clusterqueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20048",
    "state": "merged",
    "created_at": "2026-11-30",
    "updated_at": "2026-12-02",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Adds --cohort filter flag to kueuectl list clusterqueue.",
    "labels": [
      "kind/feature",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 141,
    "deletions": 10,
    "changedFiles": 4,
    "commits": 3,
    "mergedAt": "2026-12-02",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind feature Adds the `--cohort` filter flag to `kueuectl list clusterqueue` (`kueuectl list cq`) to allow filtering cluster queues by cohort name. Also registers shell auto-completion using `completion.CohortNameFunc` and adds test coverage. - Follows existing helper pattern...",
    "linkedIssues": [
      {
        "number": 20049,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/20049",
        "title": "\u2728 kueuectl: add --cohort filter flag for list clusterqueue"
      }
    ]
  },
  {
    "number": 20047,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl, pkg/workload: clean up completion loop variables and truncated comment",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20047",
    "state": "merged",
    "created_at": "2026-11-30",
    "updated_at": "2026-12-02",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 6,
    "deletions": 7,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-11-30",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind cleanup - Aligns loop variable names in `cmd/kueuectl/app/completion/completion.go`: - `NamespaceNameFunc`: `wl` -> `ns` - `ClusterQueueNameFunc`: `wl` -> `cq` - `LocalQueueNameFunc`: `wl` -> `lq` - Removes the dangling truncated comment sentence above `EquivalenceHash`...",
    "linkedIssues": [
      {
        "number": 20046,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/20046",
        "title": "\ud83e\uddf9 kueuectl, pkg/workload: clean up completion loop variable names and truncated comment"
      }
    ]
  },
  {
    "number": 20043,
    "repo": "kubernetes-sigs/kueue",
    "title": "site: add missing partial-preemption and scheduling-assignment-planner annotations",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20043",
    "state": "merged",
    "created_at": "2026-11-30",
    "updated_at": "2026-12-02",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 52,
    "deletions": 7,
    "changedFiles": 1,
    "commits": 2,
    "mergedAt": "2026-12-02",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind documentation Adds missing entries for `kueue.x-k8s.io/partial-preemption` and `kueue.x-k8s.io/scheduling-assignment-planner` in `site/data/labels_and_annotations.yaml`. - `kueue.x-k8s.io/partial-preemption` is used on Kueue-managed elastic jobs to opt into partial preem...",
    "linkedIssues": [
      {
        "number": 20042,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/20042",
        "title": "\ud83d\udcd6 site: add missing partial-preemption and scheduling-assignment-planner annotations to reference table"
      }
    ]
  },
  {
    "number": 19943,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: validate resource/name format in decodeResourceTypeName and align --for error message",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19943",
    "state": "merged",
    "created_at": "2026-11-28",
    "updated_at": "2026-11-30",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 165,
    "deletions": 10,
    "changedFiles": 5,
    "commits": 2,
    "mergedAt": "2026-11-30",
    "milestone": "v0.21",
    "release": "v0.21.0",
    "bodyExcerpt": "/kind bug - Updates `decodeResourceTypeName` in `cmd/kueuectl/app/list/helpers.go` to ensure both resource type and name parts are non-empty before attempting lookup and returning `found = true`. - Prevents `--for job/` or `--for /name` from issuing queries with `metadata.name...",
    "linkedIssues": [
      {
        "number": 19942,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19942",
        "title": "\ud83d\udc1b kueuectl: validate resource/name format in decodeResourceTypeName and align --for error message"
      }
    ]
  },
  {
    "number": 19930,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: validate enum flags when creating ClusterQueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19930",
    "state": "closed",
    "created_at": "2026-11-28",
    "updated_at": "2026-12-29",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "do-not-merge/hold"
    ],
    "additions": 204,
    "deletions": 1,
    "changedFiles": 2,
    "commits": 2,
    "bodyExcerpt": "/kind bug Validate `--queuing-strategy`, `--reclaim-within-cohort`, and `--preemption-within-cluster-queue` client-side in `kueuectl create clusterqueue` before making an API call or printing `--dry-run=client` output. kueuectl: validate `--queuing-strategy`, `--reclaim-within...",
    "linkedIssues": [
      {
        "number": 19636,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19636",
        "title": "\ud83d\udc1b kueuectl create clusterqueue accepts invalid enum flag values"
      }
    ]
  },
  {
    "number": 13802,
    "repo": "kubernetes-sigs/kubespray",
    "title": "Add Dasmat13 as reviewer for Cilium network plugin",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13802",
    "state": "merged",
    "created_at": "2026-11-28",
    "updated_at": "2026-11-30",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "impact": "Added to Kubespray OWNERS as a reviewer for the Cilium network plugin.",
    "labels": [
      "size/XS",
      "lgtm",
      "approved",
      "kind/cleanup"
    ],
    "additions": 4,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-11-30",
    "bodyExcerpt": "/kind cleanup Add `dasmat13` to `reviewers` in `roles/network_plugin/cilium/OWNERS` so Prow can route Cilium network plugin PR reviews accordingly, following up on @VannTen's suggestion in #13366. Related to #13366 /cc @VannTen @mzaian NO"
  },
  {
    "number": 19906,
    "repo": "kubernetes-sigs/kueue",
    "title": "Self-nominate Dasmat13 as kueuectl reviewer",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19906",
    "state": "open",
    "created_at": "2026-11-27",
    "updated_at": "2026-12-20",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note-none",
      "size/XS",
      "kind/documentation"
    ],
    "additions": 1,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "/kind documentation Self-nominate `@Dasmat13` as a reviewer in `kueuectl-reviewers`, which covers `cmd/kueuectl/`, `cmd/kueuectl-docs/`, `test/integration/singlecluster/kueuectl/`, and `site/content/en/**/docs/reference/kubectl-kueue/`. `henry3260` is currently the only review...",
    "linkedIssues": [
      {
        "number": 19905,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19905",
        "title": "\ud83d\udcd6 Self-nominate Dasmat13 as kueuectl reviewer"
      }
    ]
  },
  {
    "number": 19903,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: align resume and stop output for LocalQueue and ClusterQueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19903",
    "state": "merged",
    "created_at": "2026-11-27",
    "updated_at": "2026-12-07",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note",
      "lgtm",
      "size/XXL",
      "approved"
    ],
    "additions": 1007,
    "deletions": 12,
    "changedFiles": 14,
    "commits": 2,
    "mergedAt": "2026-12-07",
    "milestone": "v0.22",
    "release": "v0.22",
    "bodyExcerpt": "/kind cleanup - Sets operation name (`\"resumed\"` and `\"stopped\"`) in `PrintFlags` for `resume` and `stop` LocalQueue and ClusterQueue commands so output matches `kueuectl resume/stop workload` (e.g. `localqueue.kueue.x-k8s.io/lq1 resumed` and `clusterqueue.kueue.x-k8s.io/cq1 s..."
  },
  {
    "number": 19885,
    "repo": "kubernetes-sigs/kueue",
    "title": "kubeflowjob: guard against nil JobStatus in IsActive and PodsReady",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19885",
    "state": "closed",
    "created_at": "2026-11-27",
    "updated_at": "2026-12-09",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "size/L",
      "release-note-none"
    ],
    "additions": 298,
    "deletions": 2,
    "changedFiles": 4,
    "commits": 2,
    "bodyExcerpt": "/kind bug `Finished(ctx)` in `KubeflowJob` already guards against a nil `JobStatus()`, but `IsActive()` and `PodsReady()` directly dereferenced `JobStatus()`. When evaluated on a job with an unpopulated status (e.g. initial reconcile states or mock/adapter implementations), th...",
    "linkedIssues": [
      {
        "number": 19884,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19884",
        "title": "\ud83d\udc1b kubeflowjob: guard against nil JobStatus in IsActive and PodsReady"
      }
    ]
  },
  {
    "number": 19882,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: correct pass-through error grammar",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19882",
    "state": "merged",
    "created_at": "2026-11-27",
    "updated_at": "2026-11-27",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 1,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-11-27",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup Fixes a minor grammar issue in `cmd/kueuectl/app/passthrough/passthrough.go` where the error message when `kubectl` is not found said \"pass-through command are not available\" instead of \"pass-through commands are not available\". Split out from #19276 so it can be...",
    "linkedIssues": [
      {
        "number": 19832,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19832",
        "title": "\ud83e\uddf9 Correct kueuectl pass-through error grammar"
      }
    ]
  },
  {
    "number": 19848,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: keep input order in delete workload confirmation and remove extra blank lines",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19848",
    "state": "merged",
    "created_at": "2026-11-27",
    "updated_at": "2026-11-28",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved"
    ],
    "additions": 65,
    "deletions": 25,
    "changedFiles": 2,
    "commits": 2,
    "mergedAt": "2026-11-28",
    "milestone": "v0.21",
    "release": "v0.21.0",
    "bodyExcerpt": "/kind bug When deleting multiple workloads with associated jobs via `kueuectl delete workload`, the confirmation prompt: 1. Listed workloads in arbitrary map iteration order. 2. Inserted empty blank lines between entries due to a trailing `\\n` combined with `strings.Join(...,...",
    "linkedIssues": [
      {
        "number": 19847,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19847",
        "title": "\ud83d\udc1b kueuectl: sort delete confirmation output and eliminate extra newlines"
      }
    ]
  },
  {
    "number": 478,
    "repo": "kubernetes-sigs/reference-docs",
    "title": "genref: strip all JSON tag options from field names",
    "url": "https://github.com/kubernetes-sigs/reference-docs/pull/478",
    "state": "merged",
    "created_at": "2026-11-23",
    "updated_at": "2026-12-06",
    "sig": "API Machinery",
    "tech": "Go",
    "impact": "Strips all JSON tag options from struct field names during genref docs generation.",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 159,
    "deletions": 28,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-12-06",
    "bodyExcerpt": "/kind bug In `genref`, `FieldName()` only trimmed trailing `,omitempty` and `,inline`. When Go struct fields include multiple tag options (such as `json:\"lastUpdateTime,omitempty,omitzero\"`), the options were retained as part of the field name in generated API reference tables..."
  },
  {
    "number": 19304,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add flag completion for dry-run, list filters and create clusterqueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19304",
    "state": "merged",
    "created_at": "2026-11-22",
    "updated_at": "2026-11-27",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/feature",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 230,
    "deletions": 0,
    "changedFiles": 9,
    "commits": 1,
    "mergedAt": "2026-11-27",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind feature Expands shell autocompletion in `kueuectl`: - Adds `CohortNameFunc` and `ResourceFlavorNameFunc` in `cmd/kueuectl/app/completion/completion.go`. - Fixes loop variable naming in `completion.go` (`wl` -> `ns`, `cq`, `lq`). - Registers completion choices for `--dry-...",
    "linkedIssues": [
      {
        "number": 19303,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19303",
        "title": "\u2728 kueuectl: add shell completion for enum flags and cohort/flavor resources"
      }
    ]
  },
  {
    "number": 19278,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: document missing annotations in labels_and_annotations.yaml reference",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19278",
    "state": "merged",
    "created_at": "2026-11-21",
    "updated_at": "2026-11-23",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 99,
    "deletions": 27,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-11-23",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind documentation Adds documentation for several annotations in `site/data/labels_and_annotations.yaml`: - `kueue.x-k8s.io/podset-partial-preemption-min-retained-count` (Job & SparkApplication partial preemption) - `kueue.x-k8s.io/raycluster-generation` & `kueue.x-k8s.io/ray...",
    "linkedIssues": [
      {
        "number": 19277,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19277",
        "title": "\ud83d\udcd6 docs: document missing annotations in labels_and_annotations.yaml reference"
      }
    ]
  },
  {
    "number": 19276,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add remaining core Kueue CRDs to pass-through commands",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19276",
    "state": "merged",
    "created_at": "2026-11-21",
    "updated_at": "2026-11-27",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/feature",
      "release-note",
      "lgtm",
      "size/XXL"
    ],
    "additions": 6154,
    "deletions": 0,
    "changedFiles": 32,
    "commits": 1,
    "mergedAt": "2026-11-27",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind feature Adds the remaining core Kueue CRDs to `passThroughTypes` in `cmd/kueuectl/app/passthrough/passthrough.go`: - `admissioncheck` (`ac`) - `workloadpriorityclass` (`wpc`) - `multikueuecluster` (`mkc`) - `multikueueconfig` (`mkconf`) - `provisioningrequestconfig` (`pr...",
    "linkedIssues": [
      {
        "number": 19274,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/19274",
        "title": "\u2728 kueuectl: add remaining core Kueue CRDs to pass-through commands"
      }
    ]
  },
  {
    "number": 36822,
    "repo": "backstage/backstage",
    "title": "docs(gitlab): move gitlab events module documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36822",
    "state": "merged",
    "created_at": "2026-11-13",
    "updated_at": "2026-12-31",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:microsite",
      "area:events",
      "size:medium"
    ],
    "additions": 103,
    "deletions": 139,
    "changedFiles": 6,
    "commits": 2,
    "mergedAt": "2026-12-31",
    "bodyExcerpt": "Moved documentation for `@backstage/plugin-events-backend-module-gitlab` to `docs/integrations/gitlab/events.md` as a part of #36703 also added it to the sidebar under GitLab. Also updated references across GitLab discovery and org docs, and trimmed the package README."
  },
  {
    "number": 36821,
    "repo": "backstage/backstage",
    "title": "docs(azure): move azure events module documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36821",
    "state": "merged",
    "created_at": "2026-11-13",
    "updated_at": "2026-12-31",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:microsite",
      "area:events",
      "size:medium"
    ],
    "additions": 107,
    "deletions": 63,
    "changedFiles": 4,
    "commits": 2,
    "mergedAt": "2026-12-31",
    "bodyExcerpt": "Moved docs and setup guide from `@backstage/plugin-events-backend-module-azure` README to `docs/integrations/azure/events.md` as a part of #36703 also added it to the sidebar under Azure DevOps. Trimmed the package README down to a brief overview and link."
  },
  {
    "number": 36804,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move catalog graph documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36804",
    "state": "open",
    "created_at": "2026-11-12",
    "updated_at": "2027-01-01",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:catalog",
      "area:microsite",
      "size:medium"
    ],
    "additions": 200,
    "deletions": 498,
    "changedFiles": 11,
    "commits": 2,
    "bodyExcerpt": "Moves documentation for `@backstage/plugin-catalog-graph` into `/docs/features/software-catalog/catalog-graph.md` as part of #36703. Also trimmed down the package README to basic overview/install steps and linked to the new docs page."
  },
  {
    "number": 36803,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move org plugin documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36803",
    "state": "merged",
    "created_at": "2026-11-12",
    "updated_at": "2026-12-31",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:microsite",
      "size:medium",
      "waiting-for:merge"
    ],
    "additions": 119,
    "deletions": 458,
    "changedFiles": 11,
    "commits": 2,
    "mergedAt": "2026-12-31",
    "bodyExcerpt": "Moves documentation for `@backstage/plugin-org` into `/docs/features/software-catalog/org.md` as part of #36703. Also moved screenshots to `/docs/assets/software-catalog/` and trimmed down the package README."
  },
  {
    "number": 36801,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move catalog import documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36801",
    "state": "open",
    "created_at": "2026-11-12",
    "updated_at": "2027-01-01",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:catalog",
      "area:microsite",
      "size:medium"
    ],
    "additions": 113,
    "deletions": 110,
    "changedFiles": 5,
    "commits": 1,
    "bodyExcerpt": "Moves documentation for `@backstage/plugin-catalog-import` into `/docs/features/software-catalog/catalog-import.md` as part of #36703. Also trimmed down the package README and moved the screenshot into `/docs/assets/software-catalog/`."
  },
  {
    "number": 36800,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move unprocessed entities documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36800",
    "state": "merged",
    "created_at": "2026-11-12",
    "updated_at": "2026-11-20",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:catalog",
      "area:microsite",
      "size:medium"
    ],
    "additions": 120,
    "deletions": 99,
    "changedFiles": 9,
    "commits": 1,
    "mergedAt": "2026-11-20",
    "bodyExcerpt": "Moves setup and usage docs for `@backstage/plugin-catalog-unprocessed-entities` into `/docs/features/software-catalog/unprocessed-entities.md` as tracked in #36703. Also trimmed down the package READMEs to basic overview/install steps and linked to the new docs page."
  },
  {
    "number": 18703,
    "repo": "kubernetes-sigs/kueue",
    "title": "CodeRabbit: do not assign anyone to newly opened issues unless requested",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18703",
    "state": "merged",
    "created_at": "2026-11-12",
    "updated_at": "2026-11-15",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 1,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 2,
    "mergedAt": "2026-11-15",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup Currently, CodeRabbit assigns the requester by default whenever asked to open a new issue. This updates: 1. `.coderabbit.yaml`: instructs CodeRabbit under `tone_instructions` not to assign anyone to newly opened issues unless requested. 2. `cmd/experimental/skill...",
    "linkedIssues": [
      {
        "number": 18687,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/18687",
        "title": "\ud83e\uddf9 Instruct CodeRabbit to do not assign anyone to newly opened issues, unless requested"
      }
    ]
  },
  {
    "number": 18589,
    "repo": "kubernetes-sigs/kueue",
    "title": "Check template label commands before opening an issue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18589",
    "state": "merged",
    "created_at": "2026-11-10",
    "updated_at": "2026-11-12",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 3,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-11-12",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup Add a GitHub Actions workflow that fires on `issues.opened` and `issues.edited`, reads the leading emoji from the issue title, and applies the matching template labels if they are missing. The Actions token has triage permission, so labels are applied reliably re...",
    "linkedIssues": [
      {
        "number": 17983,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17983",
        "title": "\ud83e\uddf9 Make CodeRabbit apply template labels to the issues it opens"
      },
      {
        "number": 123,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/123",
        "title": "Issue #123"
      }
    ]
  },
  {
    "number": 1318,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: prevent nil pointer and nil map panics across controllers and providers",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1318",
    "state": "closed",
    "created_at": "2026-11-07",
    "updated_at": "2026-11-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/cleanup",
      "size/L",
      "release-note"
    ],
    "additions": 96,
    "deletions": 24,
    "changedFiles": 8,
    "commits": 1,
    "bodyExcerpt": "/kind bug Fixes several potential nil pointer and nil map panics across controllers, scheduler providers, and webhooks: - In `pkg/schedulerprovider/volcano_provider.go`: initialize `pod.Annotations` if nil in `InjectPodGroupMetadata`, and use `ptr.Deref(..., 1)` for `MinMember...",
    "linkedIssues": [
      {
        "number": 1317,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1317",
        "title": "\ud83d\udc1b  Potential nil pointer and nil map panics across controllers and scheduler providers"
      }
    ]
  },
  {
    "number": 18458,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(workload): propagate effective resource resolution errors to admissibility",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18458",
    "state": "closed",
    "created_at": "2026-11-06",
    "updated_at": "2026-11-28",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "needs-rebase"
    ],
    "additions": 394,
    "deletions": 36,
    "changedFiles": 24,
    "commits": 1,
    "bodyExcerpt": "What type of PR is this? /kind bug What this PR does / why we need it: Fixes error silencing when resolving effective resources for workloads (#9030), scoped down to an MVP follow-up to closed #15828. Instead of swallowing lookup errors: - Record `AdjustmentErr` in `workload.I...",
    "linkedIssues": [
      {
        "number": 9030,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/9030",
        "title": "Error silencing in AdjustResources (pkg/workload/resources.go)"
      },
      {
        "number": 15828,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/15828",
        "title": "Issue #15828"
      }
    ]
  },
  {
    "number": 18457,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(dra): fail closed when source-backed device classes lack ResourceSlice API",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18457",
    "state": "closed",
    "created_at": "2026-11-06",
    "updated_at": "2026-11-08",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "size/L",
      "release-note-none",
      "do-not-merge/hold"
    ],
    "additions": 390,
    "deletions": 9,
    "changedFiles": 9,
    "commits": 1,
    "bodyExcerpt": "/kind bug When `KueueDRAIntegrationPartitionableDevices` or `KueueDRAIntegrationConsumableCapacity` is enabled and a `DeviceClass` defines counter or capacity sources, `GetResourceRequestsForResourceClaimTemplates` skips direct count accumulation. If the `ResourceSlice` API (`...",
    "linkedIssues": [
      {
        "number": 14249,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/14249",
        "title": "A source-backed device class is charged nothing when the ResourceSlice API is absent"
      }
    ]
  },
  {
    "number": 18386,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: move user specified resources regex to package level",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18386",
    "state": "merged",
    "created_at": "2026-11-05",
    "updated_at": "2026-11-05",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 6,
    "deletions": 3,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-11-05",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup Moves the user-specified resource quota validation regex in `cmd/kueuectl/app/create/create_clusterqueue.go` to a package-level variable instead of compiling it inside `parseUserSpecifiedResourceQuotas` on each call. Moved the resource-specification regex to pack...",
    "linkedIssues": [
      {
        "number": 18385,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/18385",
        "title": "\ud83e\uddf9 kueuectl: move user-specified resources regex to package level"
      }
    ]
  },
  {
    "number": 18345,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test: add GinkgoHelper to SparkApplication and Kubeflow test helpers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18345",
    "state": "merged",
    "created_at": "2026-11-05",
    "updated_at": "2026-11-05",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 28,
    "deletions": 21,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-11-05",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "This is a manual cherry-pick of #18318 onto `release-0.19`. Resolved conflicts in `kubeflowjob.go` and `sparkapplication_test_util.go` caused by feature gate propagation differences present only on main/0.20. /assign tenzen-y"
  },
  {
    "number": 1303,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: prevent nil pointer panic when subGroupPolicyType is omitted",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1303",
    "state": "merged",
    "created_at": "2026-11-05",
    "updated_at": "2026-11-09",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "impact": "Prevents nil pointer panic when subGroupPolicyType is omitted.",
    "labels": [
      "size/XS",
      "kind/cleanup",
      "lgtm",
      "release-note"
    ],
    "additions": 2,
    "deletions": 4,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-11-09",
    "release": "v1.1.0",
    "bodyExcerpt": "/kind cleanup Fixes a nil pointer panic in `LeaderWorkerSetReconciler` when `subGroupPolicy` is specified without an explicit `subGroupPolicyType`. - In `pkg/webhooks/leaderworkerset_webhook.go`: added defaulting for `SubGroupPolicy.Type` to `SubGroupPolicyTypeLeaderWorker` wh...",
    "linkedIssues": [
      {
        "number": 1302,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1302",
        "title": "\ud83d\udc1b Panic in LeaderWorkerSet reconciler when subGroupPolicyType is omitted"
      }
    ]
  },
  {
    "number": 18318,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: add GinkgoHelper to SparkApplication and Kubeflow test helpers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18318",
    "state": "merged",
    "created_at": "2026-11-04",
    "updated_at": "2026-11-04",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 28,
    "deletions": 21,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-11-04",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup Adds `ginkgo.GinkgoHelper()` to integration test assertion helpers for SparkApplication and Kubeflow jobs: - `test/integration/singlecluster/controller/jobs/sparkapplication/sparkapplication_test_util.go` - `test/integration/singlecluster/controller/jobs/kubeflow...",
    "linkedIssues": [
      {
        "number": 18317,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/18317",
        "title": "\ud83e\uddf9 Add GinkgoHelper to SparkApplication and Kubeflow test helpers"
      }
    ]
  },
  {
    "number": 18313,
    "repo": "kubernetes-sigs/kueue",
    "title": "doc: add missing annotations and labels to reference table",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18313",
    "state": "merged",
    "created_at": "2026-11-04",
    "updated_at": "2026-11-07",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 34,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 3,
    "mergedAt": "2026-11-07",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind documentation /area website Adds missing entries to `site/data/labels_and_annotations.yaml`: - `kueue.x-k8s.io/concurrent-admission-parent` - `kueue.x-k8s.io/elastic-job-scale-up-strategy` - `kueue.x-k8s.io/multikueue-worker-workload-pod` All three keys are implemented i...",
    "linkedIssues": [
      {
        "number": 18312,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/18312",
        "title": "\ud83d\udcd6 Missing annotations and labels in labels_and_annotations reference table Template: DOCUMENTATION.md"
      }
    ]
  },
  {
    "number": 1298,
    "repo": "kubernetes-sigs/lws",
    "title": "fix(disaggregatedset): requeue when replica groups are pending during updateStatus",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1298",
    "state": "merged",
    "created_at": "2026-11-04",
    "updated_at": "2026-11-05",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "impact": "Requeues DisaggregatedSet reconciliation when replica groups remain pending during updateStatus.",
    "labels": [
      "kind/bug",
      "release-note-none",
      "lgtm",
      "size/M"
    ],
    "additions": 76,
    "deletions": 1,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-11-05",
    "bodyExcerpt": "**What type of PR is this?** /kind bug **What this PR does / why we need it:** During `Reconcile`, `updateStatus` calls `collectRoleStatuses`, which inspects child LWS replica groups via `replicagroups.Observe`. When an LWS or its replica groups are still pending observation,...",
    "linkedIssues": [
      {
        "number": 1297,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1297",
        "title": "\ud83d\udc1b DisaggregatedSet: errReplicaGroupsPending during updateStatus causes error backoff instead of 1s requeue"
      }
    ]
  },
  {
    "number": 18285,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.20] cleanup: use workload.Reference in WAS preemption and pod tracking",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18285",
    "state": "merged",
    "created_at": "2026-11-03",
    "updated_at": "2026-11-03",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 75,
    "deletions": 60,
    "changedFiles": 14,
    "commits": 1,
    "mergedAt": "2026-11-03",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "What type of PR is this? /kind cleanup /area was What this PR does / why we need it? Manual cherry pick of #18080 onto release-0.20. Refactors workload identifiers from client.ObjectKey to workload.Reference across WAS preemption and pod tracking.",
    "linkedIssues": [
      {
        "number": 17996,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17996",
        "title": "Issue #17996"
      }
    ]
  },
  {
    "number": 13717,
    "repo": "kubernetes-sigs/kubespray",
    "title": "refactor(node): standardize on nginx-proxy for node-local loadbalancer",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13717",
    "state": "open",
    "created_at": "2026-11-03",
    "updated_at": "2026-11-22",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "labels": [
      "size/L",
      "release-note",
      "kind/cleanup",
      "do-not-merge/hold"
    ],
    "additions": 20,
    "deletions": 155,
    "changedFiles": 16,
    "commits": 1,
    "bodyExcerpt": "**What type of PR is this?** /kind cleanup **What this PR does / why we need it:** Standardizes Kubespray on `nginx-proxy` as the single node-local loadbalancer proxy implementation, removing `haproxy` support as discussed in #12631 and #12633. Static pods are retained since k...",
    "linkedIssues": [
      {
        "number": 12631,
        "repo": "kubernetes-sigs/kubespray",
        "url": "https://github.com/kubernetes-sigs/kubespray/issues/12631",
        "title": "Refactor node-local control plane loadbalancer"
      }
    ]
  },
  {
    "number": 13716,
    "repo": "kubernetes-sigs/kubespray",
    "title": "Do not regenerate existing etcd certificates when force_etcd_cert_refresh is false",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13716",
    "state": "merged",
    "created_at": "2026-11-03",
    "updated_at": "2026-11-04",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "impact": "Avoids regenerating existing etcd TLS certificates when force_etcd_cert_refresh is false.",
    "labels": [
      "kind/bug",
      "size/M",
      "lgtm",
      "ok-to-test"
    ],
    "additions": 7,
    "deletions": 29,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-11-04",
    "bodyExcerpt": "/kind bug Under ansible-core 2.19+, `roles/etcd/tasks/check_certs.yml` marked certificates as missing on every run even with `force_etcd_cert_refresh: false`: 1. `expected_files` defined as folded yaml string `>- [...]` was not evaluated as a list, causing `with_items` to iter...",
    "linkedIssues": [
      {
        "number": 13710,
        "repo": "kubernetes-sigs/kubespray",
        "url": "https://github.com/kubernetes-sigs/kubespray/issues/13710",
        "title": "etcd: check_certs.yml regenerates every etcd/node certificate on every run under ansible-core 2.19+"
      }
    ]
  },
  {
    "number": 18130,
    "repo": "kubernetes-sigs/kueue",
    "title": "Instruct issue workflow skill to add template label commands to issue body",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18130",
    "state": "merged",
    "created_at": "2026-10-31",
    "updated_at": "2026-11-05",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 5,
    "deletions": 3,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-11-05",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "What type of PR is this? /kind cleanup What this PR does / why we need it? GitHub silently drops labels when an issue is created by an author or bot without triage permissions (such as CodeRabbit). This PR updates `kueue-pr-issue-workflow/SKILL.md` to instruct callers to pass...",
    "linkedIssues": [
      {
        "number": 17983,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17983",
        "title": "\ud83e\uddf9 Make CodeRabbit apply template labels to the issues it opens"
      }
    ]
  },
  {
    "number": 1271,
    "repo": "kubernetes-sigs/lws",
    "title": "chore: add emojis to issue templates",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1271",
    "state": "merged",
    "created_at": "2026-10-31",
    "updated_at": "2026-11-01",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/cleanup",
      "release-note-none",
      "lgtm",
      "size/S"
    ],
    "additions": 10,
    "deletions": 10,
    "changedFiles": 5,
    "commits": 1,
    "mergedAt": "2026-11-01",
    "bodyExcerpt": "/kind cleanup Aligns LWS issue templates with Kueue by adding matching emojis to issue template names and titles.",
    "linkedIssues": [
      {
        "number": 1270,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1270",
        "title": "\ud83e\uddf9 Add emojis to GitHub issue templates"
      }
    ]
  },
  {
    "number": 1269,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: skip reconciling deleting DisaggregatedSets and terminating child resources",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1269",
    "state": "merged",
    "created_at": "2026-10-31",
    "updated_at": "2026-11-03",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go / CI",
    "impact": "Skips reconciling deleting DisaggregatedSets and terminating child resources.",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "release-note"
    ],
    "additions": 331,
    "deletions": 24,
    "changedFiles": 6,
    "commits": 1,
    "mergedAt": "2026-11-03",
    "milestone": "1.1.0",
    "release": "v1.1.0",
    "bodyExcerpt": "/kind bug When a `DisaggregatedSet` is marked for deletion (`deletionTimestamp != nil`), `DisaggregatedSetReconciler` currently keeps running its normal reconcile loop. This can race with garbage collection, attempt to create/scale child `LeaderWorkerSet` and scaler objects, a...",
    "linkedIssues": [
      {
        "number": 1268,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1268",
        "title": "DisaggregatedSet controller reconciles deleting sets and spams events on terminating child resources"
      }
    ]
  },
  {
    "number": 36533,
    "repo": "backstage/backstage",
    "title": "fix(devtools): preserve backend error and show progress in ScheduledTasksContent",
    "url": "https://github.com/backstage/backstage/pull/36533",
    "state": "merged",
    "created_at": "2026-10-30",
    "updated_at": "2026-11-10",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "impact": "Preserves backend error details and displays progress state in ScheduledTasksContent.",
    "labels": [
      "size:medium",
      "waiting-for:merge"
    ],
    "additions": 286,
    "deletions": 26,
    "changedFiles": 6,
    "commits": 1,
    "mergedAt": "2026-11-10",
    "bodyExcerpt": "This fixes two issues in the DevTools `ScheduledTasksContent` component: 1. **Preserve actual backend errors**: Previously, whenever `error` was returned from `useScheduledTasks`, the component discarded the error message and replaced it with a hardcoded `new Error('No schedul...",
    "linkedIssues": [
      {
        "number": 36530,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/36530",
        "title": "DevTools: ScheduledTasksContent masks actual backend errors and fails to show loading indicator on plugin change"
      }
    ]
  },
  {
    "number": 18103,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test: cover edit and describe pass-through commands (#17930)",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18103",
    "state": "merged",
    "created_at": "2026-10-30",
    "updated_at": "2026-10-31",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 25,
    "deletions": 6,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-31",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "This is an automated/manual cherry-pick of #17930 Dropped Cohort and Topology tests since those pass-through resources were not backported to release-0.19."
  },
  {
    "number": 18100,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.20] test: cover edit and describe pass-through commands (#17930)",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18100",
    "state": "merged",
    "created_at": "2026-10-30",
    "updated_at": "2026-10-30",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 25,
    "deletions": 6,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-30",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "This is an automated/manual cherry-pick of #17930 Dropped Cohort and Topology tests since those pass-through resources were not backported to release-0.20."
  },
  {
    "number": 18080,
    "repo": "kubernetes-sigs/kueue",
    "title": "cleanup: use workload.Reference in WAS preemption and pod tracking",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18080",
    "state": "merged",
    "created_at": "2026-10-30",
    "updated_at": "2026-11-04",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 230,
    "deletions": 209,
    "changedFiles": 20,
    "commits": 1,
    "mergedAt": "2026-11-03",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup /area was Refactors workload identifiers from `client.ObjectKey` (`types.NamespacedName`) to `workload.Reference` across the WAS preemption path, scheduling simulator, and pod tracker. - `PreemptWorkload` across `Simulator` and `Checker` implementations now takes...",
    "linkedIssues": [
      {
        "number": 17996,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17996",
        "title": "\ud83e\uddf9 Use workload.Reference in WAS preemption and pod tracking"
      }
    ]
  },
  {
    "number": 18024,
    "repo": "kubernetes-sigs/kueue",
    "title": "metrics: expose cluster_queue_dra_devices_reserved and pending metrics",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18024",
    "state": "closed",
    "created_at": "2026-10-30",
    "updated_at": "2026-11-28",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/feature",
      "release-note",
      "size/XXL"
    ],
    "additions": 1067,
    "deletions": 35,
    "changedFiles": 23,
    "commits": 1,
    "bodyExcerpt": "/kind feature When running workloads with Dynamic Resource Allocation (DRA), ClusterQueues currently only export metrics for standard compute resources (CPU, memory, extended resources). There is no direct visibility into how many DRA devices are actually held by admitted work...",
    "linkedIssues": [
      {
        "number": 16861,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/16861",
        "title": "\u2728 Observability: Add metrics for DRA device reservations and pending requests per queue"
      }
    ]
  },
  {
    "number": 36527,
    "repo": "backstage/backstage",
    "title": "fix(catalog-backend): return 400 response on invalid entity validation",
    "url": "https://github.com/backstage/backstage/pull/36527",
    "state": "merged",
    "created_at": "2026-10-29",
    "updated_at": "2026-10-30",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "impact": "Returns HTTP 400 instead of 500 on invalid entity schema validation in catalog-backend.",
    "labels": [
      "area:catalog",
      "size:small",
      "waiting-for:merge"
    ],
    "additions": 6,
    "deletions": 1,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-10-30",
    "bodyExcerpt": "In `/validate-entity`, when entity validation fails (`!processingResult.ok`), the route handler sent `res.status(400).json(...)` but lacked a `return` statement. Execution proceeded down to `await auditorEvent?.success()` and `return res.status(200).end()`, resulting in: - Con...",
    "linkedIssues": [
      {
        "number": 36526,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/36526",
        "title": "catalog-backend: Missing return after 400 response in /validate-entity causes ERR_HTTP_HEADERS_SENT"
      }
    ]
  },
  {
    "number": 17992,
    "repo": "kubernetes-sigs/kueue",
    "title": "Instruct CodeRabbit to apply template labels to opened issues",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17992",
    "state": "merged",
    "created_at": "2026-10-29",
    "updated_at": "2026-10-29",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 8,
    "deletions": 2,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-29",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup GitHub only applies labels from `.github/ISSUE_TEMPLATE/` automatically when issues are created through the web UI. Because CodeRabbit creates issues via `gh issue create`, template labels (such as `kind/*`) are not added unless passed explicitly. This PR: 1. Upd...",
    "linkedIssues": [
      {
        "number": 17983,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17983",
        "title": "\ud83e\uddf9 Make CodeRabbit apply template labels to the issues it opens"
      }
    ]
  },
  {
    "number": 17937,
    "repo": "kubernetes-sigs/kueue",
    "title": "feat(job/statefulset): introduce DisableStatefulSetWorkloadNameFallback feature gate",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17937",
    "state": "merged",
    "created_at": "2026-10-28",
    "updated_at": "2026-11-04",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Introduces the DisableStatefulSetWorkloadNameFallback feature gate.",
    "labels": [
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 180,
    "deletions": 18,
    "changedFiles": 7,
    "commits": 1,
    "mergedAt": "2026-11-04",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "What type of PR is this? /kind feature What this PR does / why we need it: Introduces the `DisableStatefulSetWorkloadNameFallback` feature gate as Beta (enabled by default) targeting GA in v0.22. When enabled, `findWorkload()` skips the fallback search for legacy workload name..."
  },
  {
    "number": 17932,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.20] test: replace kueuectl pass-through test table with independent scenarios (#17788)",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17932",
    "state": "merged",
    "created_at": "2026-10-28",
    "updated_at": "2026-10-28",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 72,
    "deletions": 84,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-28",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "Cherry-pick of #17788 on `release-0.20`. Resolved conflict by omitting Cohort and Topology pass-through tests since support for those was added in v0.21."
  },
  {
    "number": 17931,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test: replace kueuectl pass-through test table with independent scenarios (#17788)",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17931",
    "state": "merged",
    "created_at": "2026-10-28",
    "updated_at": "2026-10-28",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 72,
    "deletions": 84,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-28",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "Cherry-pick of #17788 on `release-0.19`. Resolved conflict by omitting Cohort and Topology pass-through tests since support for those was added in v0.21."
  },
  {
    "number": 17930,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: cover edit and describe pass-through commands",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17930",
    "state": "merged",
    "created_at": "2026-10-28",
    "updated_at": "2026-10-30",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 33,
    "deletions": 8,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-30",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup Adds integration test coverage for the `describe` and `edit` pass-through commands in `test/integration/singlecluster/kueuectl/passthrough_test.go`. - `describe`: verifies resource description output on a ClusterQueue. - `edit`: executes `edit` with a non-interac...",
    "linkedIssues": [
      {
        "number": 17898,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17898",
        "title": "\ud83e\uddf9 Cover edit and describe pass-through commands"
      }
    ]
  },
  {
    "number": 17893,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test(e2e): remove SetLocalQueueStopPolicyWithTimeout and wait for webhooks explicitly",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17893",
    "state": "merged",
    "created_at": "2026-10-28",
    "updated_at": "2026-10-28",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 19,
    "deletions": 15,
    "changedFiles": 4,
    "commits": 1,
    "mergedAt": "2026-10-28",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "/kind cleanup Manual cherry-pick of #17847 to `release-0.19`. Also drops unused `time` import in `test/util/behavioral/queues.go`. /assign mbobrovskyi"
  },
  {
    "number": 17847,
    "repo": "kubernetes-sigs/kueue",
    "title": "test(e2e): remove SetLocalQueueStopPolicyWithTimeout and wait for webhooks explicitly",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17847",
    "state": "merged",
    "created_at": "2026-10-27",
    "updated_at": "2026-10-28",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 19,
    "deletions": 14,
    "changedFiles": 4,
    "commits": 1,
    "mergedAt": "2026-10-28",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup Removes `behavioral.SetLocalQueueStopPolicyWithTimeout`. In sequential baseline tests, the long timeout was used to wait for the apiserver to accept webhook requests with the restored `caBundle` rather than testing the queue stop policy. - Exports `e2e.WaitForWeb...",
    "linkedIssues": [
      {
        "number": 17819,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17819",
        "title": "\ud83e\uddf9 Remove SetLocalQueueStopPolicyWithTimeout and wait for webhooks explicitly in E2E baseline tests"
      }
    ]
  },
  {
    "number": 17842,
    "repo": "kubernetes-sigs/kueue",
    "title": "build: link release-branch README to version-specific documentation",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17842",
    "state": "merged",
    "created_at": "2026-10-27",
    "updated_at": "2026-10-27",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 4,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-27",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup /area release When preparing a release branch, update Kueue documentation links in `README.md` to point to the versioned path (e.g. `https://kueue.sigs.k8s.io/v0.20/docs/...`) instead of the development docs on `main`. On `main`, the links remain untouched (`/doc...",
    "linkedIssues": [
      {
        "number": 17813,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17813",
        "title": "\ud83d\udcd6 Link release-branch README to version-specific documentation"
      }
    ]
  },
  {
    "number": 17818,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: ensure failure-safe cleanup in kueuectl pass-through tests",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17818",
    "state": "merged",
    "created_at": "2026-10-27",
    "updated_at": "2026-10-27",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 6,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-27",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup In `test/integration/singlecluster/kueuectl/passthrough_test.go`, cluster-scoped objects (`ClusterQueue`, `ResourceFlavor`, `Cohort`, and `Topology`) share fixed names across test runs and aliases. Previously, cleanup only happened via the CLI delete command at t...",
    "linkedIssues": [
      {
        "number": 17763,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17763",
        "title": "\ud83e\uddf9 Ensure failure-safe cleanup in kueuectl pass-through tests"
      }
    ]
  },
  {
    "number": 17788,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: replace kueuectl pass-through test table with independent scenarios",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17788",
    "state": "merged",
    "created_at": "2026-10-27",
    "updated_at": "2026-10-28",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Adds standalone unit test coverage for kueuectl commands.",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 109,
    "deletions": 111,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-28",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind cleanup Replaces the `ginkgo.DescribeTable` in `test/integration/singlecluster/kueuectl/passthrough_test.go` with 6 independent `ginkgo.It` scenarios (one per resource type: Workload, LocalQueue, ClusterQueue, ResourceFlavor, Cohort, and Topology). In each scenario, `get...",
    "linkedIssues": [
      {
        "number": 17762,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17762",
        "title": "\ud83e\uddf9 Replace the kueuectl pass-through test table with independent scenarios"
      }
    ]
  },
  {
    "number": 36462,
    "repo": "backstage/backstage",
    "title": "Fix(scaffolder): allow clearing selection in RepoOwnerPicker and RepoBranchPicker",
    "url": "https://github.com/backstage/backstage/pull/36462",
    "state": "closed",
    "created_at": "2026-10-25",
    "updated_at": "2026-11-05",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "area:scaffolder",
      "size:large",
      "waiting-for:review"
    ],
    "additions": 527,
    "deletions": 2,
    "changedFiles": 9,
    "commits": 1,
    "bodyExcerpt": "Under the BUI theme, `onSelectionChange` ignored null keys in `GitHubRepoOwnerPicker`, `GitLabRepoOwnerPicker`, `GitHubRepoBranchPicker`, and `BitbucketRepoBranchPicker`. When a user cleared their selection in the autocomplete dropdown, `null` was ignored and `onChange` was ne...",
    "linkedIssues": [
      {
        "number": 36460,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/36460",
        "title": "Scaffolder: Deselection/clearing is ignored in RepoOwnerPicker and RepoBranchPicker"
      }
    ]
  },
  {
    "number": 17715,
    "repo": "kubernetes-sigs/kueue",
    "title": "test, docs: add test and docs for shared license quotas across flavors",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17715",
    "state": "open",
    "created_at": "2026-10-25",
    "updated_at": "2026-12-29",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "release-note",
      "lifecycle/stale",
      "size/L",
      "do-not-merge/hold"
    ],
    "additions": 276,
    "deletions": 0,
    "changedFiles": 3,
    "commits": 4,
    "bodyExcerpt": "/kind documentation /kind test Expands docs and adds an integration test demonstrating how to configure shared license quotas across multiple compute flavors using dedicated ResourceGroups in a ClusterQueue. This covers: - An integration test showing a ClusterQueue with two Re...",
    "linkedIssues": [
      {
        "number": 17684,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17684",
        "title": "\ud83d\udcd6 Clarify how to enforce shared license quotas without Pod-level resource requirements"
      }
    ]
  },
  {
    "number": 17708,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add cohort and topology to pass-through commands",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17708",
    "state": "merged",
    "created_at": "2026-10-24",
    "updated_at": "2026-10-27",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Extends kueuectl with cohort and topology pass-through flags.",
    "labels": [
      "kind/feature",
      "release-note",
      "lgtm",
      "size/XXL"
    ],
    "additions": 2452,
    "deletions": 1,
    "changedFiles": 17,
    "commits": 1,
    "mergedAt": "2026-10-27",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind feature Adds `cohort` (alias: `co`) and `topology` (alias: `topo`) to `kueuectl`'s pass-through commands (`get`, `describe`, `edit`, `patch`, `delete`). Both `Cohort` and `Topology` are core CRDs under the `kueue.x-k8s.io` group, but running `kueuectl get cohort` or `kue...",
    "linkedIssues": [
      {
        "number": 17707,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17707",
        "title": "\u2728 kueuectl: add cohort and topology to pass-through commands (get, describe, edit, patch, delete)"
      }
    ]
  },
  {
    "number": 11701,
    "repo": "backstage/community-plugins",
    "title": "feat(adr): support document categories and grouped filtering",
    "url": "https://github.com/backstage/community-plugins/pull/11701",
    "state": "open",
    "created_at": "2026-10-24",
    "updated_at": "2026-12-28",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "stale",
      "workspace/adr"
    ],
    "additions": 292,
    "deletions": 32,
    "changedFiles": 13,
    "commits": 1,
    "bodyExcerpt": "Resolves #11638 Adds document categorization support to `@backstage-community/plugin-adr` so entities can organize different record types (such as ADRs, Legal assessments, Finance reviews, RFCs) under categorized tabs. - **`adr-common`**: Added `category?: string` to `ParsedMa...",
    "linkedIssues": [
      {
        "number": 11638,
        "repo": "backstage/community-plugins",
        "url": "https://github.com/backstage/community-plugins/issues/11638",
        "title": "\ud83d\ude80 adr: Generalize into an Assessment & Governance plugin supporting grouped document types (Legal, Finance, ADRs, Compliance)"
      }
    ]
  },
  {
    "number": 36423,
    "repo": "backstage/backstage",
    "title": "fix(scaffolder): address accessibility gaps in BUI form templates",
    "url": "https://github.com/backstage/backstage/pull/36423",
    "state": "merged",
    "created_at": "2026-10-22",
    "updated_at": "2026-11-08",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "impact": "Resolves keyboard and ARIA accessibility gaps in Backstage UI scaffolder forms.",
    "labels": [
      "area:scaffolder",
      "size:medium",
      "waiting-for:merge"
    ],
    "additions": 85,
    "deletions": 13,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-11-08",
    "bodyExcerpt": "Add role=\"alert\" and aria-live=\"polite\" to FieldErrorTemplate so screen readers immediately announce inline validation errors. Add item title context to ArrayFieldItemTemplate action button aria-labels and expand/collapse trigger to prevent ambiguous and repetitive announcemen...",
    "linkedIssues": [
      {
        "number": 36422,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/36422",
        "title": "Scaffolder BUI form templates have accessibility gaps for screen readers"
      }
    ]
  },
  {
    "number": 36331,
    "repo": "backstage/backstage",
    "title": "fix(scaffolder): support multi-select schemas in BUI SelectWidget",
    "url": "https://github.com/backstage/backstage/pull/36331",
    "state": "merged",
    "created_at": "2026-10-22",
    "updated_at": "2026-11-10",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "impact": "Adds multi-select schema support to the Backstage UI SelectWidget.",
    "labels": [
      "area:scaffolder",
      "size:medium",
      "waiting-for:merge"
    ],
    "additions": 314,
    "deletions": 30,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-11-10",
    "bodyExcerpt": "The BUI theme `SelectWidget` destructured the `multiple` prop but never used it \u2014 always rendering single-select. This adds proper multi-select support using `selectionMode=\"multiple\"` on the `@backstage/ui` Select component when the schema requires it. Also fixes `handleBlur`...",
    "linkedIssues": [
      {
        "number": 36328,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/36328",
        "title": "Scaffolder BUI SelectWidget silently ignores multi-select schemas"
      }
    ]
  },
  {
    "number": 36329,
    "repo": "backstage/backstage",
    "title": "fix(scaffolder): support multi-select schemas in BUI SelectWidget",
    "url": "https://github.com/backstage/backstage/pull/36329",
    "state": "closed",
    "created_at": "2026-10-22",
    "updated_at": "2026-10-22",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "area:scaffolder",
      "size:medium",
      "waiting-for:review"
    ],
    "additions": 62,
    "deletions": 7,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "The BUI theme `SelectWidget` (`plugins/scaffolder-react/src/next/components/Form/BuiTheme/widgets/SelectWidget.tsx`) destructured the `multiple` prop but never actually used it to enable multi-select behavior \u2014 it always rendered a single-select dropdown regardless of the sche..."
  },
  {
    "number": 17611,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test: Deflake provisioning integration test by polling admission check state instead of sleeping",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17611",
    "state": "merged",
    "created_at": "2026-10-22",
    "updated_at": "2026-10-22",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 49,
    "deletions": 41,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-10-22",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "Cherry pick of #17062 on release-0.19. For details on the cherry pick process, see the [cherry pick requests](https://git.k8s.io/community/contributors/devel/sig-release/cherry-picks.md) page."
  },
  {
    "number": 17575,
    "repo": "kubernetes-sigs/kueue",
    "title": "deployment: allow mutating queue-name on active Deployments",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17575",
    "state": "merged",
    "created_at": "2026-10-21",
    "updated_at": "2026-11-12",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/feature",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 173,
    "deletions": 15,
    "changedFiles": 5,
    "commits": 1,
    "mergedAt": "2026-11-12",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind feature /area integrations Currently, Kueue's deployment webhook prevents updating `kueue.x-k8s.io/queue-name` if `ReadyReplicas > 0`. Because Deployments are handled through the plain Pod integration where each replica pod gets its own workload, changing the deployment...",
    "linkedIssues": [
      {
        "number": 17521,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17521",
        "title": "Allow mutating queue-name on active Deployments for zero-downtime rolling updates"
      }
    ]
  },
  {
    "number": 1244,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: validate DisaggregatedSet placementPolicy topology key format",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1244",
    "state": "merged",
    "created_at": "2026-10-21",
    "updated_at": "2026-10-26",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "impact": "Validates DisaggregatedSet placementPolicy topology key format in admission webhooks.",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "release-note"
    ],
    "additions": 108,
    "deletions": 3,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-10-26",
    "release": "v1.1.0",
    "bodyExcerpt": "/kind bug In `pkg/webhooks/disaggregatedset/disaggregatedset_webhook.go`, `validatePlacement` only checked if `policy.Topology == \"\"`. It did not validate whether the topology string was a valid Kubernetes label key. Because this value is injected directly as `topologyKey` in...",
    "linkedIssues": [
      {
        "number": 1243,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1243",
        "title": "DisaggregatedSet: validating webhook accepts invalid placementPolicy.topology key"
      }
    ]
  },
  {
    "number": 126999,
    "repo": "ClickHouse/ClickHouse",
    "title": "Fix missing rows in text index with case-insensitive regex alternations",
    "url": "https://github.com/ClickHouse/ClickHouse/pull/126999",
    "state": "merged",
    "created_at": "2026-10-20",
    "updated_at": "2026-12-22",
    "sig": "Observability & Data",
    "tech": "C++",
    "impact": "Fixes missing rows in ClickHouse text index for case-insensitive regex alternations.",
    "labels": [
      "pr-bugfix",
      "can be tested",
      "pr-synced-to-cloud",
      "comp-text-index"
    ],
    "additions": 86,
    "deletions": 19,
    "changedFiles": 4,
    "commits": 3,
    "mergedAt": "2026-12-22",
    "bodyExcerpt": "Closes: https://github.com/ClickHouse/ClickHouse/issues/124866 - Bug Fix (user-visible misbehavior in an official stable release) Fix incorrect granule pruning when evaluating `match()` queries with case-insensitive alternations (such as `(?i)(a|b)`) against a text skip index....",
    "linkedIssues": [
      {
        "number": 124866,
        "repo": "ClickHouse/ClickHouse",
        "url": "https://github.com/ClickHouse/ClickHouse/issues/124866",
        "title": "text index with ngrams tokenizer ignores (?i) in match(s, '(?i)(a|b)') and misses rows"
      }
    ]
  },
  {
    "number": 126664,
    "repo": "ClickHouse/ClickHouse",
    "title": "Fix JSON array subscript optimization to subcolumn when table has index",
    "url": "https://github.com/ClickHouse/ClickHouse/pull/126664",
    "state": "merged",
    "created_at": "2026-10-19",
    "updated_at": "2026-12-20",
    "sig": "Observability & Data",
    "tech": "C++",
    "impact": "Fixes JSON array subscript subcolumn optimization when tables carry indexes.",
    "labels": [
      "comp-query-analyzer",
      "can be tested",
      "pr-synced-to-cloud",
      "external"
    ],
    "additions": 202,
    "deletions": 1,
    "changedFiles": 3,
    "commits": 3,
    "mergedAt": "2026-12-20",
    "bodyExcerpt": "Closes: https://github.com/ClickHouse/ClickHouse/issues/126640 - Performance Improvement Optimize JSON array subscript expressions (`j['k']`) to subcolumn reads (`j.@k`) when the JSON column is used in secondary indices or table keys. In `FunctionToSubcolumnsPass`, all columns...",
    "linkedIssues": [
      {
        "number": 126640,
        "repo": "ClickHouse/ClickHouse",
        "url": "https://github.com/ClickHouse/ClickHouse/issues/126640",
        "title": "Json array subscript index not working"
      }
    ]
  },
  {
    "number": 17399,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] doc: add missing annotations to labels_and_annotations reference",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17399",
    "state": "merged",
    "created_at": "2026-10-19",
    "updated_at": "2026-10-19",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/documentation"
    ],
    "additions": 11,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-19",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "/kind documentation /area website Cherry-pick of #17121 to `release-0.19`. Adds `kueue.x-k8s.io/workload-allowed-resource-flavors` to `site/data/labels_and_annotations.yaml`. `kueue.x-k8s.io/podset-topology-spreading` was omitted as it is not supported in `release-0.19`. Manua..."
  },
  {
    "number": 17387,
    "repo": "kubernetes-sigs/kueue",
    "title": "kep(17297): plain pod fail-fast policy",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17387",
    "state": "closed",
    "created_at": "2026-10-18",
    "updated_at": "2026-11-28",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "size/L",
      "release-note-none",
      "area/multikueue",
      "kind/kep"
    ],
    "additions": 310,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 3,
    "bodyExcerpt": "/kind kep /area integrations /area multikueue Proposes KEP-17297 for an opt-in fail-fast policy for standalone plain Pods with unrecoverable container failures. Under `restartPolicy: Never`, if a regular container terminates with a non-zero exit code while another container re..."
  },
  {
    "number": 6108,
    "repo": "kubernetes-sigs/kubebuilder",
    "title": "\ud83c\udf31 test: add integration spec covering webhook update path under envtest",
    "url": "https://github.com/kubernetes-sigs/kubebuilder/pull/6108",
    "state": "merged",
    "created_at": "2026-10-16",
    "updated_at": "2026-12-29",
    "sig": "API Machinery",
    "tech": "Go",
    "labels": [
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 119,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-12-29",
    "bodyExcerpt": "Adds an integration spec in `pkg/plugins/golang/v4/scaffolds/webhook_test.go` to test that webhooks extended via `create webhook` build cleanly, keep user code, and serve both handlers under envtest. Existing incremental specs only check generated strings with `--make=false`....",
    "linkedIssues": [
      {
        "number": 6085,
        "repo": "kubernetes-sigs/kubebuilder",
        "url": "https://github.com/kubernetes-sigs/kubebuilder/issues/6085",
        "title": "Integration test: a webhook extended with `create webhook` must still build, keep the user's code, and be served under envtest"
      }
    ]
  },
  {
    "number": 49368,
    "repo": "cilium/cilium",
    "title": "loadbalancer/maps: report pressure metrics for LRU hash maps",
    "url": "https://github.com/cilium/cilium/pull/49368",
    "state": "open",
    "created_at": "2026-10-14",
    "updated_at": "2027-01-02",
    "sig": "Networking & CNI",
    "tech": "Go / eBPF",
    "impact": "Reports pressure metrics for Cilium loadbalancer LRU hash maps.",
    "labels": [
      "release-note/minor",
      "stale",
      "kind/community-contribution",
      "ail:3"
    ],
    "additions": 82,
    "deletions": 1,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "Please ensure your pull request adheres to the following guidelines: description and a `Fixes: #XXX` line if the commit addresses a particular GitHub issue. please add the commit author[s] as reviewer[s] to this issue. [kind], if applicable. in accordance with the [Cilium AI P...",
    "linkedIssues": [
      {
        "number": 49364,
        "repo": "cilium/cilium",
        "url": "https://github.com/cilium/cilium/issues/49364",
        "title": "socketlb: no map pressure metric for cilium_lb{4,6}_reverse_sk (LRU), so socket-termination misses are invisible"
      }
    ]
  },
  {
    "number": 17121,
    "repo": "kubernetes-sigs/kueue",
    "title": "doc: add missing annotations to labels_and_annotations reference",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17121",
    "state": "merged",
    "created_at": "2026-10-13",
    "updated_at": "2026-10-20",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ],
    "additions": 30,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-15",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind documentation /area website Adds missing entries to `site/data/labels_and_annotations.yaml`: - `kueue.x-k8s.io/podset-topology-spreading` - `kueue.x-k8s.io/workload-allowed-resource-flavors` Both annotations are already in tree and documented under concept guides, but we...",
    "linkedIssues": [
      {
        "number": 17120,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17120",
        "title": "\ud83d\udcd6 Missing annotations in labels_and_annotations reference table"
      }
    ]
  },
  {
    "number": 17067,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: Add GinkgoHelper to queue assertion helpers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17067",
    "state": "closed",
    "created_at": "2026-10-12",
    "updated_at": "2026-10-13",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note-none",
      "kind/cleanup",
      "size/XS",
      "area/testing"
    ],
    "additions": 4,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "/kind cleanup /area testing In `test/util/behavioral/queues.go`, several assertion helpers (`UnholdClusterQueue`, `UnholdLocalQueue`, `ExpectClusterQueuesToBeActive`, `ExpectLocalQueuesToBeActive`) were missing `ginkgo.GinkgoHelper()`. When an assertion fails inside these func...",
    "linkedIssues": [
      {
        "number": 17066,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17066",
        "title": "\ud83e\uddf9 Test helpers in test/util/behavioral/queues.go missing ginkgo.GinkgoHelper()"
      }
    ]
  },
  {
    "number": 17062,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: Deflake provisioning integration test by polling admission check state instead of sleeping",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17062",
    "state": "merged",
    "created_at": "2026-10-11",
    "updated_at": "2026-10-22",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "kind/flake",
      "release-note-none",
      "approved"
    ],
    "additions": 49,
    "deletions": 41,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-10-22",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind flake /area testing In `test/integration/singlecluster/controller/admissionchecks/provisioning/provisioning_test.go`, the test `\"Should ignore the change if Workload is Admitted and the ProvisioningRequest's condition is set to BookingExpired\"` used a hardcoded `time.Sle...",
    "linkedIssues": [
      {
        "number": 17061,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17061",
        "title": "\ud83c\udfb2 Hardcoded sleep race condition in provisioning integration test"
      }
    ]
  },
  {
    "number": 17055,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: Skip remote ClusterQueue check on create localqueue client \u2026",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17055",
    "state": "merged",
    "created_at": "2026-10-10",
    "updated_at": "2026-10-15",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Fixes dry-run and client check handling in kueuectl.",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 146,
    "deletions": 1,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-10-13",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind bug /area kueuectl When creating a LocalQueue using `kueuectl create localqueue` with `--dry-run=client`, `Validate(ctx)` attempts to retrieve the specified ClusterQueue from the live cluster: if !o.IgnoreUnknownCq { _, err := o.Client.ClusterQueues().Get(ctx, o.UserSpec...",
    "linkedIssues": [
      {
        "number": 17054,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17054",
        "title": "\ud83d\udc1b kueuectl create localqueue calls live API during --dry-run=client"
      }
    ]
  },
  {
    "number": 36096,
    "repo": "backstage/backstage",
    "title": "feat(scaffolder): add viewer-aware template filtering",
    "url": "https://github.com/backstage/backstage/pull/36096",
    "state": "merged",
    "created_at": "2026-10-09",
    "updated_at": "2026-10-27",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "impact": "Adds viewer-aware template filtering in the Backstage scaffolder.",
    "labels": [
      "area:documentation",
      "area:scaffolder",
      "size:medium",
      "waiting-for:merge"
    ],
    "additions": 317,
    "deletions": 3,
    "changedFiles": 10,
    "commits": 1,
    "mergedAt": "2026-10-27",
    "bodyExcerpt": "Adds a `ScaffolderTemplateFilterBlueprint` that lets apps filter the new frontend system's template list using viewer-specific identity, catalog, or other frontend state. The viewer-aware filter is combined with the existing configured `templateFilter`. This is presentation-on...",
    "linkedIssues": [
      {
        "number": 36088,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/36088",
        "title": "Scaffolder (new frontend system): filter the template list by the signed-in user"
      }
    ]
  },
  {
    "number": 17012,
    "repo": "kubernetes-sigs/kueue",
    "title": "Default ConcurrentAdmissionPolicy migration mode to TryPreferredFlavors",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17012",
    "state": "merged",
    "created_at": "2026-10-09",
    "updated_at": "2026-11-06",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "release-note-action-required"
    ],
    "additions": 335,
    "deletions": 19,
    "changedFiles": 13,
    "commits": 1,
    "mergedAt": "2026-11-06",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind bug In `apis/kueue/v1beta2/clusterqueue_types.go`, `ConcurrentAdmissionPolicy.Migration.Mode` is documented as defaulting to `TryPreferredFlavors`: // - `TryPreferredFlavors` (default): a Workload will try to migrate to the preferred flavor after it's admitted and runnin...",
    "linkedIssues": [
      {
        "number": 17011,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/17011",
        "title": "\ud83d\udc1b ConcurrentAdmissionPolicy migration mode is required in CRD despite documented default"
      }
    ]
  },
  {
    "number": 36080,
    "repo": "backstage/backstage",
    "title": "chore(deps): update webpack-dev-middleware to 7.4.6",
    "url": "https://github.com/backstage/backstage/pull/36080",
    "state": "merged",
    "created_at": "2026-10-08",
    "updated_at": "2026-10-08",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "size:small",
      "waiting-for:merge"
    ],
    "additions": 7,
    "deletions": 7,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-10-08",
    "bodyExcerpt": "Updates `webpack-dev-middleware` from 7.4.2 to 7.4.6 to address the directory traversal vulnerability reported in #35580.",
    "linkedIssues": [
      {
        "number": 35580,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/35580",
        "title": "Snyk vulnerability [SNYK-JS-WEBPACKDEVMIDDLEWARE-19643962]"
      }
    ]
  },
  {
    "number": 36078,
    "repo": "backstage/backstage",
    "title": "chore(deps): bump handlebars to 4.7.10",
    "url": "https://github.com/backstage/backstage/pull/36078",
    "state": "closed",
    "created_at": "2026-10-08",
    "updated_at": "2026-10-09",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "size:small",
      "waiting-for:author"
    ],
    "additions": 17,
    "deletions": 11,
    "changedFiles": 5,
    "commits": 1,
    "bodyExcerpt": "Updated Handlebars to 4.7.10 to address the reported security vulnerabilities.",
    "linkedIssues": [
      {
        "number": 36065,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/36065",
        "title": "Snyk vulnerability [SNYK-JS-HANDLEBARS-20562144]"
      },
      {
        "number": 36066,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/36066",
        "title": "Snyk vulnerability [SNYK-JS-HANDLEBARS-20557395]"
      }
    ]
  },
  {
    "number": 16981,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: Accept hyphenated resource names in create clusterqueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16981",
    "state": "merged",
    "created_at": "2026-10-08",
    "updated_at": "2026-10-08",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Supports hyphenated resource names in kueuectl commands.",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved"
    ],
    "additions": 15,
    "deletions": 1,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-10-08",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind bug /area kueuectl Fixes # When creating a ClusterQueue using `kueuectl create clusterqueue`, resource names containing hyphens in the name part (e.g. `example.com/v100-gpu`, `intel.com/sriov-net`, `habana.ai/gaudi-2`) failed validation with: error: invalid resources spe..."
  },
  {
    "number": 1141,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: configure Helm webhook port consistently",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1141",
    "state": "merged",
    "created_at": "2026-10-08",
    "updated_at": "2026-10-09",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go / Helm",
    "labels": [
      "kind/bug",
      "lgtm",
      "size/S"
    ],
    "additions": 8,
    "deletions": 3,
    "changedFiles": 4,
    "commits": 1,
    "mergedAt": "2026-10-09",
    "release": "v1.0.0",
    "bodyExcerpt": "/kind bug The Helm chart exposed `service.port`, but only applied it to the Deployment's declared `containerPort`. The controller configuration and webhook Service continued using port `9443`. This change: - Sets `webhook.port` in the controller configuration. - Uses `service....",
    "linkedIssues": [
      {
        "number": 1140,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1140",
        "title": "Helm service.port value does not configure the webhook server port"
      }
    ]
  },
  {
    "number": 1139,
    "repo": "kubernetes-sigs/lws",
    "title": "Use group revision for restart policy",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1139",
    "state": "merged",
    "created_at": "2026-10-08",
    "updated_at": "2026-10-08",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 130,
    "deletions": 14,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-10-08",
    "milestone": "1.0.0",
    "release": "v1.0.0",
    "bodyExcerpt": "/kind bug Resolves a Pod's `ControllerRevision` before restart-policy handling so groups running an old revision retain their original restart behavior until their rolling-update turn. Routine worker updates that do not require restart handling still return without performing...",
    "linkedIssues": [
      {
        "number": 1138,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1138",
        "title": "[BUG]: Old-revision groups use the live restartPolicy during rolling updates"
      }
    ]
  },
  {
    "number": 16868,
    "repo": "kubernetes-sigs/kueue",
    "title": "metrics: expose cluster_queue_dra_devices_reserved and pending metrics",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16868",
    "state": "closed",
    "created_at": "2026-10-07",
    "updated_at": "2026-10-30",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/feature",
      "release-note",
      "size/XL"
    ],
    "additions": 752,
    "deletions": 28,
    "changedFiles": 17,
    "commits": 1,
    "bodyExcerpt": "/kind feature When running workloads with Dynamic Resource Allocation (DRA), ClusterQueues currently only export metrics for standard compute resources (CPU, memory, extended resources). There is no direct visibility into how many DRA devices are actually held by admitted work...",
    "linkedIssues": [
      {
        "number": 16861,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/16861",
        "title": "\u2728 Observability: Add metrics for DRA device reservations and pending requests per queue"
      }
    ]
  },
  {
    "number": 16857,
    "repo": "kubernetes-sigs/kueue",
    "title": "Emit warning event for inadmissible DRA workloads",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16857",
    "state": "merged",
    "created_at": "2026-10-07",
    "updated_at": "2026-10-21",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/feature",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 185,
    "deletions": 7,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-10-21",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind bug /area dra When a workload encounters an error during DRA preprocessing (e.g. referencing an unmapped DeviceClass in a ResourceClaimTemplate), `markDRAInadmissible` did not emit a Warning event. Consequently, users running `kubectl describe workload` saw no event expl...",
    "linkedIssues": [
      {
        "number": 16855,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/16855",
        "title": "\ud83d\udc1b Workload with unmapped DRA DeviceClass stays pending indefinitely with no status condition or event"
      }
    ]
  },
  {
    "number": 16637,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] verify: validate generated RBAC subject and roleRef relationships in CI",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16637",
    "state": "merged",
    "created_at": "2026-10-03",
    "updated_at": "2026-10-04",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "labels": [
      "kind/feature",
      "lgtm",
      "release-note-none",
      "size/XL"
    ],
    "additions": 499,
    "deletions": 1,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-10-04",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "Cherry pick of #16251 on release-0.19. For details on the cherry pick process, see the [cherry pick requests](https://git.k8s.io/community/contributors/devel/sig-release/cherry-picks.md) page. /kind feature"
  },
  {
    "number": 16636,
    "repo": "kubernetes-sigs/kueue",
    "title": "test(dra): verify node-allocatable devices are charged by mapping only",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16636",
    "state": "open",
    "created_at": "2026-10-03",
    "updated_at": "2026-12-24",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note-none",
      "size/M",
      "needs-rebase",
      "do-not-merge/hold"
    ],
    "additions": 96,
    "deletions": 0,
    "changedFiles": 4,
    "commits": 1,
    "bodyExcerpt": "What type of PR is this? /kind test /area dra What this PR does / why we need it? Adds unit tests verifying that when DRA devices define node-allocatable resources (KEP-5517), Kueue charges strictly against the configured `deviceClassMappings` logical resource and does not alt..."
  },
  {
    "number": 16631,
    "repo": "kubernetes-sigs/kueue",
    "title": "kep(2941): define node-allocatable resource quota accounting",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16631",
    "state": "open",
    "created_at": "2026-10-03",
    "updated_at": "2026-12-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note-none",
      "size/M",
      "kind/kep",
      "area/dra"
    ],
    "additions": 66,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "What type of PR is this? /kind kep /area dra What this PR does / why we need it? Updates KEP-2941 to define how Kueue accounts for DRA devices that supply native node-allocatable resources through Kubernetes KEP-5517 (DRANodeAllocatableResources). Workloads continue to be char..."
  },
  {
    "number": 13603,
    "repo": "kubernetes-sigs/kubespray",
    "title": "refactor: extract DNS configuration from kubernetes/preinstall into dns_config role",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13603",
    "state": "merged",
    "created_at": "2026-10-02",
    "updated_at": "2026-10-30",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "impact": "Extracts DNS configuration from kubernetes/preinstall into a dedicated dns_config role.",
    "labels": [
      "size/XL",
      "lgtm",
      "ok-to-test",
      "approved"
    ],
    "additions": 374,
    "deletions": 354,
    "changedFiles": 26,
    "commits": 1,
    "mergedAt": "2026-10-30",
    "bodyExcerpt": "**What type of PR is this?** /kind cleanup **What this PR does / why we need it**: Extracts the host DNS management tasks from `roles/kubernetes/preinstall` into a dedicated `roles/kubernetes/dns_config` role. Previously, `kubernetes/preinstall` was reused at the end of cluste...",
    "linkedIssues": [
      {
        "number": 13585,
        "repo": "kubernetes-sigs/kubespray",
        "url": "https://github.com/kubernetes-sigs/kubespray/issues/13585",
        "title": "Extract DNS configuration from pre-install from role kubernetes/preinstall"
      }
    ]
  },
  {
    "number": 16441,
    "repo": "kubernetes-sigs/kueue",
    "title": "dra: support node-allocatable resource quota accounting",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16441",
    "state": "closed",
    "created_at": "2026-09-30",
    "updated_at": "2026-12-07",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/feature",
      "release-note",
      "lifecycle/stale",
      "size/L"
    ],
    "additions": 107,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "What type of PR is this? /kind feature /area dra What this PR does / why we need it? Documents the ClusterQueue accounting policy for DRA devices that supply node-allocatable resources through Kubernetes KEP-5517. Kueue continues charging the existing DRA logical resource thro..."
  },
  {
    "number": 16394,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueueviz: add missing Alert import in Workloads page",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16394",
    "state": "merged",
    "created_at": "2026-09-30",
    "updated_at": "2026-09-30",
    "sig": "SIG Scheduling",
    "tech": "Go / React",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved"
    ],
    "additions": 1,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-09-30",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "/kind bug /area dashboard `Workloads.jsx` uses `<Alert severity=\"info\">` for the empty-state message when no workloads exist, but `Alert` is not in the MUI import. This causes a runtime crash instead of showing the friendly \"No workloads found\" message. The sibling `LocalQueue...",
    "linkedIssues": [
      {
        "number": 16393,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/16393",
        "title": "\ud83d\udc1b KueueViz: Workloads page crashes when no workloads exist due to missing Alert import"
      }
    ]
  },
  {
    "number": 16392,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueueviz: fix missing Status cell and nil-slice response on LocalQueue detail",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16392",
    "state": "merged",
    "created_at": "2026-09-30",
    "updated_at": "2026-10-05",
    "sig": "SIG Scheduling",
    "tech": "Go / React",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved"
    ],
    "additions": 2,
    "deletions": 1,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-10-05",
    "milestone": "v0.21",
    "release": "v0.21.0-rc.3",
    "bodyExcerpt": "/kind bug /area dashboard Fixes two bugs on the KueueViz LocalQueue detail page: 1. **Missing Status cell** \u2014 The \"Admitted Workloads\" table header defines `Name` and `Status` columns, but each row only renders the `Name` cell. This leaves the Status column empty and the table...",
    "linkedIssues": [
      {
        "number": 16391,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/16391",
        "title": "\ud83d\udc1b KueueViz: LocalQueue detail page workloads table is missing Status cell and returns null for empty lists"
      }
    ]
  },
  {
    "number": 13597,
    "repo": "kubernetes-sigs/kubespray",
    "title": "ci: add OKE Resource Manager stack for CI migration",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13597",
    "state": "open",
    "created_at": "2026-09-29",
    "updated_at": "2026-11-09",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "labels": [
      "size/L",
      "kind/feature",
      "release-note-none"
    ],
    "additions": 414,
    "deletions": 0,
    "changedFiles": 6,
    "commits": 1,
    "bodyExcerpt": "**What type of PR is this?** /kind feature **What this PR does / why we need it**: Adds a `ci/` Terraform stack for deploying a dual-stack OKE cluster through OCI Resource Manager. It defines one always-on bare metal worker, a second pool configurable from zero to four workers..."
  },
  {
    "number": 1102,
    "repo": "kubernetes-sigs/lws",
    "title": "docs: user documentation for native gang scheduling",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1102",
    "state": "merged",
    "created_at": "2026-09-28",
    "updated_at": "2026-09-30",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "size/L",
      "lgtm",
      "approved",
      "kind/documentation"
    ],
    "additions": 363,
    "deletions": 3,
    "changedFiles": 7,
    "commits": 1,
    "mergedAt": "2026-09-30",
    "bodyExcerpt": "/kind documentation Adds user documentation for native gang scheduling following KEP-666 (#982, #1073): - Installation prerequisites: Kubernetes 1.37+, control plane `GenericWorkload` feature gate, and LWS `WorkloadAwareScheduling` / `kubernetes` scheduler provider settings (H...",
    "linkedIssues": [
      {
        "number": 1073,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1073",
        "title": "[Tracking] User documentation for native gang scheduling"
      }
    ]
  },
  {
    "number": 1101,
    "repo": "kubernetes-sigs/lws",
    "title": "docs: update configuration API references to v1",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1101",
    "state": "merged",
    "created_at": "2026-09-28",
    "updated_at": "2026-09-28",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "lgtm",
      "size/M",
      "approved",
      "kind/documentation"
    ],
    "additions": 59,
    "deletions": 3,
    "changedFiles": 5,
    "commits": 1,
    "mergedAt": "2026-09-28",
    "release": "v1.0.0",
    "bodyExcerpt": "/kind documentation This is the docs and Helm follow-up requested in #1065 after the configuration API graduation in #1094. - Updates the Kustomize default configuration to config.lws.x-k8s.io/v1. - Updates the Helm chart ConfigMap to render the v1 configuration API. - Updates..."
  },
  {
    "number": 16251,
    "repo": "kubernetes-sigs/kueue",
    "title": "verify: validate generated RBAC subject and roleRef relationships in CI",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16251",
    "state": "merged",
    "created_at": "2026-09-27",
    "updated_at": "2026-10-03",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "labels": [
      "kind/feature",
      "lgtm",
      "release-note-none",
      "size/XL"
    ],
    "additions": 499,
    "deletions": 1,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-10-02",
    "milestone": "v0.21",
    "release": "v0.21",
    "bodyExcerpt": "/kind feature Adds a native regression check in `test/util` and wires `verify-rbac` into `make verify-checks` to validate RBAC manifests under `config/components/rbac/`: 1. Verifies the controller ServiceAccount (`system/controller-manager`) exists. 2. Confirms all 5 RoleBindi...",
    "linkedIssues": [
      {
        "number": 14978,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/14978",
        "title": "Proposal: verify generated RBAC subject and roleRef relationships in CI"
      }
    ]
  },
  {
    "number": 1094,
    "repo": "kubernetes-sigs/lws",
    "title": "feat: graduate LeaderWorkerSet configuration API to v1",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1094",
    "state": "merged",
    "created_at": "2026-09-24",
    "updated_at": "2026-10-15",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "impact": "Graduates the LeaderWorkerSet configuration API to v1.",
    "labels": [
      "kind/feature",
      "lgtm",
      "size/XXL",
      "approved"
    ],
    "additions": 1647,
    "deletions": 24,
    "changedFiles": 20,
    "commits": 2,
    "mergedAt": "2026-09-26",
    "release": "v1.0.0",
    "bodyExcerpt": "/kind feature Graduates the LeaderWorkerSet component configuration API from `config.lws.x-k8s.io/v1alpha1` to `config.lws.x-k8s.io/v1`, while maintaining backward compatibility for existing deployments using `v1alpha1`. - Adds `api/config/v1` package with canonical types, def...",
    "linkedIssues": [
      {
        "number": 1065,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1065",
        "title": "Graduate LeaderWorkerSet Configuration API to v1 with v1alpha1 backward compatibility"
      }
    ]
  },
  {
    "number": 16051,
    "repo": "kubernetes-sigs/kueue",
    "title": "Cherry pick 16047 to release 0.18",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16051",
    "state": "merged",
    "created_at": "2026-09-23",
    "updated_at": "2026-09-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 174,
    "deletions": 5,
    "changedFiles": 5,
    "commits": 1,
    "mergedAt": "2026-09-23",
    "milestone": "v0.18",
    "release": "v0.18",
    "bodyExcerpt": "Cherry-pick of #16047 on release-0.18 Workloads: Fixed a bug where a Workload with pod-level requests smaller than its aggregate container requests could reserve too little quota. Kueue now accounts for at least the aggregate container requests and adds Pod overhead."
  },
  {
    "number": 16050,
    "repo": "kubernetes-sigs/kueue",
    "title": "Cherry pick 16047 to release 0.19",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16050",
    "state": "merged",
    "created_at": "2026-09-23",
    "updated_at": "2026-09-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 174,
    "deletions": 5,
    "changedFiles": 5,
    "commits": 1,
    "mergedAt": "2026-09-23",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "Cherry-pick of #16047 on release-0.19 Workloads: Fixed a bug where a Workload with pod-level requests smaller than its aggregate container requests could reserve too little quota. Kueue now accounts for at least the aggregate container requests and adds Pod overhead."
  },
  {
    "number": 16047,
    "repo": "kubernetes-sigs/kueue",
    "title": "Prevent pod-level requests from undercounting containers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16047",
    "state": "merged",
    "created_at": "2026-09-23",
    "updated_at": "2026-09-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 174,
    "deletions": 5,
    "changedFiles": 5,
    "commits": 1,
    "mergedAt": "2026-09-23",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "/kind bug Kueue calculates Workload resource usage with `resourcehelpers.PodRequests`. For malformed Pod specs, an explicit pod-level request smaller than the aggregate container request replaces the container value. A directly created Workload can therefore reserve less quota...",
    "linkedIssues": [
      {
        "number": 14255,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/14255",
        "title": "A Workload's pod-level request is not checked against the containers it covers, so quota can be under-reserved"
      }
    ]
  },
  {
    "number": 16046,
    "repo": "kubernetes-sigs/kueue",
    "title": "Prevent pod-level requests from undercounting containers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16046",
    "state": "closed",
    "created_at": "2026-09-23",
    "updated_at": "2026-09-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "draft": true,
    "labels": [
      "kind/bug",
      "size/L",
      "do-not-merge/work-in-progress",
      "do-not-merge/release-note-label-needed"
    ],
    "additions": 163,
    "deletions": 5,
    "changedFiles": 5,
    "commits": 1
  },
  {
    "number": 1086,
    "repo": "kubernetes-sigs/lws",
    "title": "test: add a Helm upgrade e2e for the v0.7.0 CRD migration path",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1086",
    "state": "merged",
    "created_at": "2026-09-23",
    "updated_at": "2026-09-26",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go / Helm",
    "labels": [
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 150,
    "deletions": 42,
    "changedFiles": 4,
    "commits": 3,
    "mergedAt": "2026-09-26",
    "bodyExcerpt": "/kind test Adds a Helm upgrade e2e test for migrating across the v0.7.0 -> v0.8.0+ CRD boundary where the LeaderWorkerSet CRD was moved from `templates/crds/` to `crds/`. This verifies: 1. Pre-upgrade: `v0.7.0` chart installs and runs the LeaderWorkerSet workload. 2. Upgrade p...",
    "linkedIssues": [
      {
        "number": 1049,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1049",
        "title": "Add a Helm upgrade e2e for the v0.7.0 \u2192 v0.8.0+ CRD migration path"
      }
    ]
  },
  {
    "number": 1060,
    "repo": "kubernetes-sigs/lws",
    "title": "docs: document supported Kubernetes versions and TestGrid links",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1060",
    "state": "merged",
    "created_at": "2026-09-19",
    "updated_at": "2026-09-22",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "lgtm",
      "size/S",
      "approved",
      "kind/documentation"
    ],
    "additions": 18,
    "deletions": 3,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-09-22",
    "release": "v0.11.0",
    "bodyExcerpt": "/kind documentation Documents the supported Kubernetes version policy (1.34 through 1.37) in `README.md` and the installation documentation, matching the rolling 4-version matrix tested in presubmit E2E CI. Also adds TestGrid links for unit, integration, and per-version E2E su...",
    "linkedIssues": [
      {
        "number": 1024,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/1024",
        "title": "Document Kubernetes .33-1.36 (or 1.34-1.37) support policy"
      }
    ]
  },
  {
    "number": 15828,
    "repo": "kubernetes-sigs/kueue",
    "title": "Propagate errors when resolving effective resources in workload Info",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/15828",
    "state": "closed",
    "created_at": "2026-09-18",
    "updated_at": "2026-11-06",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "size/XXL"
    ],
    "additions": 1351,
    "deletions": 110,
    "changedFiles": 30,
    "commits": 3,
    "bodyExcerpt": "/kind bug Fixes error silencing when resolving workload effective resources (originally discussed in #9030 and on top of merged #15284). - Captures and records `AdjustmentErr` in `workload.Info`. - Returns errors from `ResolveAdjustmentInputs`, `NewInfoFromClient`, and `Update...",
    "linkedIssues": [
      {
        "number": 9030,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/9030",
        "title": "Error silencing in AdjustResources (pkg/workload/resources.go)"
      }
    ]
  },
  {
    "number": 10968,
    "repo": "backstage/community-plugins",
    "title": "chore(puppetdb): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/10968",
    "state": "merged",
    "created_at": "2026-09-14",
    "updated_at": "2026-12-24",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/puppetdb"
    ],
    "additions": 2280,
    "deletions": 85,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-24",
    "bodyExcerpt": "Migrates the `puppetdb` workspace to Jest 30 as part of #7868."
  },
  {
    "number": 10967,
    "repo": "backstage/community-plugins",
    "title": "chore(ilert): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/10967",
    "state": "merged",
    "created_at": "2026-09-14",
    "updated_at": "2026-12-24",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/ilert"
    ],
    "additions": 2280,
    "deletions": 85,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-24",
    "bodyExcerpt": "Migrates the `ilert` workspace to Jest 30 as part of #7868."
  },
  {
    "number": 10966,
    "repo": "backstage/community-plugins",
    "title": "chore(graphiql): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/10966",
    "state": "merged",
    "created_at": "2026-09-14",
    "updated_at": "2026-12-24",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/graphiql"
    ],
    "additions": 2280,
    "deletions": 85,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-12-24",
    "bodyExcerpt": "Migrates the `graphiql` workspace to Jest 30 as part of #7868."
  },
  {
    "number": 10965,
    "repo": "backstage/community-plugins",
    "title": "chore(shortcuts): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/10965",
    "state": "merged",
    "created_at": "2026-09-14",
    "updated_at": "2026-09-17",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "workspace/shortcuts",
      "owner/area-maintainers"
    ],
    "additions": 2628,
    "deletions": 227,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-09-17",
    "bodyExcerpt": "Migrates the `shortcuts` workspace to Jest 30 as part of #7868. The `DefaultShortcutsApi.test.ts` file required fixes due to a Jest 30 breaking change: `expect.objectContaining()` no longer accepts arrays, so those assertions were updated to use `expect.arrayContaining()`."
  },
  {
    "number": 991,
    "repo": "kubernetes-sigs/lws",
    "title": "Fix DisaggregatedSet StatefulSet name validation budget (#972)",
    "url": "https://github.com/kubernetes-sigs/lws/pull/991",
    "state": "merged",
    "created_at": "2026-08-20",
    "updated_at": "2026-08-24",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "lgtm",
      "size/M",
      "approved"
    ],
    "additions": 38,
    "deletions": 21,
    "changedFiles": 2,
    "commits": 2,
    "mergedAt": "2026-08-24",
    "release": "v0.11.0",
    "bodyExcerpt": "/kind bug This updates `validateGeneratedNames` in the DisaggregatedSet webhook to enforce a tighter downstream name budget. Previously, it only accounted for the `-prv` Service suffix. However, it needs to account for the StatefulSet controller revision hash labels, specifica...",
    "linkedIssues": [
      {
        "number": 972,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/972",
        "title": "DisaggregatedSet validation misses the StatefulSet name budget"
      }
    ]
  },
  {
    "number": 14559,
    "repo": "kubernetes-sigs/kueue",
    "title": "Cherry pick 14020 to release 0.18",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14559",
    "state": "merged",
    "created_at": "2026-08-17",
    "updated_at": "2026-08-17",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 134,
    "deletions": 12,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-08-17",
    "milestone": "v0.18",
    "release": "v0.18",
    "bodyExcerpt": "Cherry pick of #14020 on release-0.18 MultiKueue: Fixed a bug that caused the establishWatch timeout handler to block synchronously until the watch operation finished."
  },
  {
    "number": 14020,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(multikueue): prevent establishWatch from blocking on timeout",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14020",
    "state": "merged",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-17",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 134,
    "deletions": 12,
    "changedFiles": 2,
    "commits": 5,
    "mergedAt": "2026-08-17",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "What type of PR is this? /kind bug What this PR does / why we need it: In `pkg/controller/admissionchecks/multikueue/multikueuecluster.go`, `establishWatch` handles watch timeout via `case <-time.After(timeout):`. Previously, on timeout it synchronously blocked on `if r := <-r..."
  },
  {
    "number": 14019,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(kueuectl): fix grammar and formatting in list pods help text",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14019",
    "state": "merged",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-08",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 3,
    "deletions": 3,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-08-08",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "What type of PR is this? /kind cleanup What this PR does / why we need it: In `cmd/kueuectl/app/list/list_pods.go`, fixes the verb conjugation (`\"matches\"` -> `\"match\"`) and removes a stray closing parenthesis in the `podLong` description. Which issue(s) this PR fixes: Special..."
  },
  {
    "number": 14018,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(webhook): correct typos and grammar in webhook error messages",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14018",
    "state": "merged",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-08",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 3,
    "deletions": 3,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-08-08",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "What type of PR is this? /kind cleanup What this PR does / why we need it: This PR fixes minor grammatical errors and typos in webhook validation messages: - In `pkg/webhooks/workload_webhook.go`, fixes `\"cannot be less then %d\"` -> `\"cannot be less than %d\"`. - In `pkg/contro..."
  },
  {
    "number": 14011,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(debugger): prevent signal handler leak on context cancellation",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14011",
    "state": "merged",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-08",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ],
    "additions": 1,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-08-08",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "/kind bug In `pkg/debugger/debugger.go`, `ListenForSignal` registers for `syscall.SIGUSR2` via `signal.Notify(signalCh, syscall.SIGUSR2)`. When `ctx.Done()` is received and the goroutine exits, `signal.Stop(signalCh)` was never called, leaving the signal registered in the runt..."
  },
  {
    "number": 13984,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(kueueviz): safely render error details and handle circular error \u2026",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13984",
    "state": "merged",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-12",
    "sig": "SIG Scheduling",
    "tech": "Go / React",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved"
    ],
    "additions": 12,
    "deletions": 7,
    "changedFiles": 1,
    "commits": 3,
    "mergedAt": "2026-08-09",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "/kind bug /area dashboard 1. Replaces `dangerouslySetInnerHTML` in `ErrorMessage.jsx` with plain text using `sx={{ whiteSpace: 'pre-wrap' }}` to prevent potential HTML injection. 2. Wraps `JSON.stringify(error)` in a `try/catch` block inside `errorToString` so circular or non-..."
  },
  {
    "number": 13983,
    "repo": "kubernetes-sigs/kueue",
    "title": "cleanup(kueueviz): remove noisy console.log and error output from fro\u2026",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13983",
    "state": "merged",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-12",
    "sig": "SIG Scheduling",
    "tech": "Go / React",
    "labels": [
      "release-note",
      "lgtm",
      "approved",
      "kind/cleanup"
    ],
    "additions": 0,
    "deletions": 5,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-08-11",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "/kind cleanup /area dashboard Removes leftover debug `console.log` and `console.error` calls from `ResourceFlavorDetail.jsx` and `useWebSocket.js` to avoid exposing internal state and polluting the browser console in production. KueueViz: Removed debug console.log and console...."
  },
  {
    "number": 13981,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: fix issue number for tainted-node eviction in README roadmap",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13981",
    "state": "merged",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-08",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "ok-to-test"
    ],
    "additions": 1,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-08-08",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "/kind documentation Fixes the displayed issue number in `README.md` for the tainted-node eviction roadmap item so the visible text `#8828` matches the link target (`https://github.com/kubernetes-sigs/kueue/issues/8828`). * **Documentation** * Corrected the roadmap issue refere..."
  },
  {
    "number": 13980,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: fix ProvisioningClassDetails typo in ProvisioningRequest doc",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13980",
    "state": "merged",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-08",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "release-note",
      "lgtm",
      "approved",
      "ok-to-test"
    ],
    "additions": 1,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-08-08",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "/kind documentation Fixes a small typo in the ProvisioningRequest concept documentation (`ProvisiongClassDetails` -> `ProvisioningClassDetails`). * **Documentation** * Corrected the external `ProvisioningClassDetails` link in the PodSet updates documentation."
  },
  {
    "number": 970,
    "repo": "kubernetes-sigs/lws",
    "title": "fix(controller): propagate SubGroupPolicyTypeAnnotationKey to worker pod templates",
    "url": "https://github.com/kubernetes-sigs/lws/pull/970",
    "state": "closed",
    "created_at": "2026-08-08",
    "updated_at": "2026-08-18",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "size/M",
      "ok-to-test"
    ],
    "additions": 21,
    "deletions": 9,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "Propagates SubGroupPolicyTypeAnnotationKey to worker pods."
  },
  {
    "number": 13912,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(workload): cache RuntimeClasses in queue manager for workload resource adjustments",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13912",
    "state": "closed",
    "created_at": "2026-08-06",
    "updated_at": "2026-09-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note",
      "size/M",
      "kind/cleanup",
      "ok-to-test"
    ],
    "additions": 81,
    "deletions": 10,
    "changedFiles": 4,
    "commits": 4,
    "bodyExcerpt": "Follow-up to #13681. This PR caches `RuntimeClass` objects in the queue manager using event-driven handlers and passes the cached data to `workload.AdjustResources`, avoiding `client.Get` API calls when resolving pod overhead. - Added a thread-safe `RuntimeClasses` cache store...",
    "linkedIssues": [
      {
        "number": 13911,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/13911",
        "title": "Cache RuntimeClasses in queue manager for workload resource adjustments"
      }
    ]
  },
  {
    "number": 966,
    "repo": "kubernetes-sigs/lws",
    "title": "Validate generated LWS/Service name lengths at DisaggregatedSet admission",
    "url": "https://github.com/kubernetes-sigs/lws/pull/966",
    "state": "merged",
    "created_at": "2026-08-06",
    "updated_at": "2026-08-18",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 153,
    "deletions": 12,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-08-18",
    "release": "v0.11.0",
    "bodyExcerpt": "**What type of PR is this?** /kind bug **What this PR does / why we need it:** The DisaggregatedSet validating webhook now rejects objects whose generated LWS name or derived Service name (`<lws>-prv`) would exceed the DNS-1035 63-character limit. Previously, admission accepte...",
    "linkedIssues": [
      {
        "number": 959,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/959",
        "title": "DisaggregatedSet admission accepts names that generate invalid LWS and Service names"
      }
    ]
  },
  {
    "number": 364,
    "repo": "kubernetes-sigs/node-readiness-controller",
    "title": "docs: add Cilium CNI integration example and documentation (#121)",
    "url": "https://github.com/kubernetes-sigs/node-readiness-controller/pull/364",
    "state": "closed",
    "created_at": "2026-08-06",
    "updated_at": "2026-11-07",
    "sig": "SIG Node & DRA",
    "tech": "Docs",
    "labels": [
      "lifecycle/stale",
      "needs-rebase",
      "needs-ok-to-test",
      "size/M"
    ],
    "additions": 54,
    "deletions": 1,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "Adds documentation and an example manifest for integrating **Cilium CNI** with the Node Readiness Controller. - **Taint Key Alignment:** Details configuring Cilium's `--agent-not-ready-taint-key` to match `readiness.k8s.io/network-not-ready`. - **NodeReadinessRule:** Demonstra...",
    "linkedIssues": [
      {
        "number": 121,
        "repo": "kubernetes-sigs/node-readiness-controller",
        "url": "https://github.com/kubernetes-sigs/node-readiness-controller/issues/121",
        "title": "Interaction between Cilium bootstrap taint and Node Readiness Controller"
      }
    ]
  },
  {
    "number": 284,
    "repo": "kubernetes-sigs/dra-driver-cpu",
    "title": "cleanup: simplify CPUInfoProvider interface by removing GetCPUInfos",
    "url": "https://github.com/kubernetes-sigs/dra-driver-cpu/pull/284",
    "state": "closed",
    "created_at": "2026-08-06",
    "updated_at": "2026-08-06",
    "sig": "SIG Node & DRA",
    "tech": "Go",
    "labels": [
      "needs-ok-to-test",
      "size/XS"
    ],
    "additions": 0,
    "deletions": 2,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "Simplifies the `CPUInfoProvider` interface in `pkg/driver/driver.go` by removing the redundant `GetCPUInfos()` method signature as suggested in the TODO comment. - Removed `GetCPUInfos(logger logr.Logger) ([]cpuinfo.CPUInfo, error)` from `CPUInfoProvider` interface in `pkg/dri..."
  },
  {
    "number": 13777,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.18] fix(webhook): validate labels and annotations in Workload PodSets template metadata",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13777",
    "state": "merged",
    "created_at": "2026-08-03",
    "updated_at": "2026-08-06",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 146,
    "deletions": 0,
    "changedFiles": 5,
    "commits": 1,
    "mergedAt": "2026-08-04",
    "milestone": "v0.18",
    "release": "v0.18",
    "bodyExcerpt": "Cherry-pick of #13679 on release-0.18 Workload: Fixed a bug where Workloads with invalid labels or annotations in PodSet template metadata could be admitted and fail later when creating Pods. Kueue now rejects them during admission, controlled by the WorkloadValidationForPodSe..."
  },
  {
    "number": 13776,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] fix(webhook): validate labels and annotations in Workload PodSets template metadata",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13776",
    "state": "merged",
    "created_at": "2026-08-03",
    "updated_at": "2026-08-06",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ],
    "additions": 146,
    "deletions": 0,
    "changedFiles": 5,
    "commits": 1,
    "mergedAt": "2026-08-04",
    "milestone": "v0.19",
    "release": "v0.19",
    "bodyExcerpt": "Cherry-pick of #13679 on release-0.19 Workload: Fixed a bug where Workloads with invalid labels or annotations in PodSet template metadata could be admitted and fail later when creating Pods. Kueue now rejects them during admission, controlled by the WorkloadValidationForPodSe..."
  },
  {
    "number": 13774,
    "repo": "kubernetes-sigs/kueue",
    "title": "Deactive ClusterQueue when there is a cycle in the hierarchy",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13774",
    "state": "merged",
    "created_at": "2026-08-03",
    "updated_at": "2026-09-15",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 292,
    "deletions": 57,
    "changedFiles": 11,
    "commits": 1,
    "mergedAt": "2026-09-14",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "**What type of PR is this?** `/kind bug` **What this PR does / why we need it:** Marks affected ClusterQueues as inactive (`Active: False, Reason: CohortCycleDetected`) when a cycle is detected in the Cohort hierarchy. Workload admission is suspended until the cycle is resolve...",
    "linkedIssues": [
      {
        "number": 12529,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/12529",
        "title": "Controller Denial of Service via Infinite Loop from Unreverted Cohort Hierarchy Cycle in pkg/cache/scheduler/clusterqueue.go"
      }
    ]
  },
  {
    "number": 56764,
    "repo": "kubernetes/website",
    "title": "Add Kubernetes metrics monitoring tutorial",
    "url": "https://github.com/kubernetes/website/pull/56764",
    "state": "closed",
    "created_at": "2026-08-02",
    "updated_at": "2026-11-23",
    "sig": "SIG Docs",
    "tech": "Docs",
    "labels": [
      "size/L",
      "sig/instrumentation",
      "lifecycle/stale",
      "language/en"
    ],
    "additions": 201,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "- add a cluster-management tutorial for selecting and validating a baseline set of Kubernetes monitoring signals - explain actionable dashboard and alert design, recording-rule use, and metric lifecycle review - show how to use the versioned Kubernetes mixin as a customizable...",
    "linkedIssues": [
      {
        "number": 53168,
        "repo": "kubernetes/website",
        "url": "https://github.com/kubernetes/website/issues/53168",
        "title": "Provide best practices documentation for Kubernetes instrumentation for end users"
      }
    ]
  },
  {
    "number": 56763,
    "repo": "kubernetes/website",
    "title": "Replace stale images in Services tutorial",
    "url": "https://github.com/kubernetes/website/pull/56763",
    "state": "closed",
    "created_at": "2026-08-02",
    "updated_at": "2026-11-23",
    "sig": "SIG Docs",
    "tech": "Docs",
    "labels": [
      "size/S",
      "needs-rebase",
      "sig/network",
      "lifecycle/stale"
    ],
    "additions": 7,
    "deletions": 11,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "- replace the stale third-party images in the Services tutorial with maintained BusyBox, curl, and NGINX images - use BusyBox exclusively for the DNS lookup step and update the command prompt accordingly - pin the BusyBox and curl images; use the official NGINX major-version t...",
    "linkedIssues": [
      {
        "number": 47372,
        "repo": "kubernetes/website",
        "url": "https://github.com/kubernetes/website/issues/47372",
        "title": "Container images in \"Connecting Applications with Services\" tutorial use stale format"
      }
    ]
  },
  {
    "number": 56762,
    "repo": "kubernetes/website",
    "title": "Document PodResources API reporting semantics",
    "url": "https://github.com/kubernetes/website/pull/56762",
    "state": "closed",
    "created_at": "2026-08-02",
    "updated_at": "2026-11-23",
    "sig": "SIG Docs",
    "tech": "Docs",
    "labels": [
      "size/M",
      "sig/node",
      "lifecycle/stale",
      "language/en"
    ],
    "additions": 32,
    "deletions": 7,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "- document the PodResources API's node-local consistency model and reporting scope - clarify active-Pod listing, container filtering, allocation-only fields, and the force-deletion caveat - clarify that `Get` reports allocations known to the kubelet rather than only running Po...",
    "linkedIssues": [
      {
        "number": 55833,
        "repo": "kubernetes/website",
        "url": "https://github.com/kubernetes/website/issues/55833",
        "title": "add more details about the podresources API guarantees"
      }
    ]
  },
  {
    "number": 56761,
    "repo": "kubernetes/website",
    "title": "Document DRA and Topology Manager NUMA alignment limitations",
    "url": "https://github.com/kubernetes/website/pull/56761",
    "state": "open",
    "created_at": "2026-08-02",
    "updated_at": "2026-12-22",
    "sig": "SIG Docs",
    "tech": "Docs",
    "labels": [
      "size/M",
      "language/en",
      "wg/device-management"
    ],
    "additions": 33,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "- document that DRA resources do not participate in kubelet Topology Manager decisions - clarify that Topology Manager policies, including `single-numa-node`, do not guarantee NUMA alignment between DRA devices and CPU or memory allocated by kubelet-local managers - direct DRA...",
    "linkedIssues": [
      {
        "number": 56232,
        "repo": "kubernetes/website",
        "url": "https://github.com/kubernetes/website/issues/56232",
        "title": "Document DRA and TopologyManager NUMA alignment limitations"
      }
    ]
  },
  {
    "number": 56758,
    "repo": "kubernetes/website",
    "title": "Document status subresource exceptions",
    "url": "https://github.com/kubernetes/website/pull/56758",
    "state": "closed",
    "created_at": "2026-08-02",
    "updated_at": "2026-08-30",
    "sig": "SIG Docs",
    "tech": "Docs",
    "labels": [
      "size/M",
      "sig/api-machinery",
      "language/en"
    ],
    "additions": 41,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "Documents the legacy core v1 resources whose `/status` subresource writes can also persist metadata changes. Authorization and admission policies that grant `update` or `patch` on these status subresources must account for the historical metadata behavior. API consumers can id..."
  },
  {
    "number": 47683,
    "repo": "cilium/cilium",
    "title": "ipcache/fake: use netip.Addr for node events",
    "url": "https://github.com/cilium/cilium/pull/47683",
    "state": "merged",
    "created_at": "2026-08-02",
    "updated_at": "2026-09-18",
    "sig": "Networking & CNI",
    "tech": "Go / eBPF",
    "impact": "Migrates fake ipcache node event tracking to zero-allocation netip.Addr.",
    "labels": [
      "release-note/misc",
      "kind/community-contribution"
    ],
    "additions": 9,
    "deletions": 5,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-09-18",
    "bodyExcerpt": "- Store fake IPCache node event addresses as `netip.Addr`. - Parse the event address with `netip.ParseAddr` while retaining the existing `net.IP` IPCache interface boundary. This is a small, non-overlapping migration slice for the ongoing `net.IP` to `netip.Addr` conversion. R..."
  },
  {
    "number": 3201,
    "repo": "kubernetes-sigs/karpenter",
    "title": "feat: support LeastAllocated placement strategy for scheduling simulation",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/3201",
    "state": "open",
    "created_at": "2026-08-02",
    "updated_at": "2027-01-01",
    "sig": "SIG Autoscaling",
    "tech": "Go",
    "labels": [
      "lifecycle/rotten",
      "size/L",
      "needs-rebase"
    ],
    "additions": 234,
    "deletions": 8,
    "changedFiles": 9,
    "commits": 7,
    "bodyExcerpt": "Adds a configurable `PlacementStrategy` (`MostAllocated` / `LeastAllocated`) to Karpenter's scheduler so that CapacityBuffer virtual pods are placed using the same strategy as the real kube-scheduler. When clusters use `LeastAllocated` kube-scheduler scoring, Karpenter's sched...",
    "linkedIssues": [
      {
        "number": 3196,
        "repo": "kubernetes-sigs/karpenter",
        "url": "https://github.com/kubernetes-sigs/karpenter/issues/3196",
        "title": "CapacityBuffers on LeastAllocated leads to unexpected churn"
      }
    ]
  },
  {
    "number": 3200,
    "repo": "kubernetes-sigs/karpenter",
    "title": "fix: resolve DRA ResourceClaimTemplates for CapacityBuffer virtual pods",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/3200",
    "state": "open",
    "created_at": "2026-08-01",
    "updated_at": "2026-12-05",
    "sig": "SIG Autoscaling",
    "tech": "Go / CI",
    "labels": [
      "size/L"
    ],
    "additions": 102,
    "deletions": 21,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "Part of #3189. CapacityBuffer pods exist only in memory, so kube-controller-manager never creates their backing `ResourceClaim` or writes `status.resourceClaimStatuses`. Resolve `ResourceClaimTemplate` references directly for virtual pods and pass the synthesized claim into th..."
  },
  {
    "number": 957,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: ignore unrelated StatefulSets in LeaderWorkerSet watch mapper",
    "url": "https://github.com/kubernetes-sigs/lws/pull/957",
    "state": "merged",
    "created_at": "2026-07-31",
    "updated_at": "2026-08-03",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "lgtm",
      "size/M",
      "approved",
      "ok-to-test"
    ],
    "additions": 77,
    "deletions": 8,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-08-03",
    "release": "v0.10.0",
    "bodyExcerpt": "What happened: LeaderWorkerSetReconciler setup mapped all StatefulSets unconditionally to a reconcile request, returning a request with Name: \"\" when the leaderworkerset.sigs.k8s.io/name label was absent. Fix: Restored missing label check in a named mapper function enqueueLWSR...",
    "linkedIssues": [
      {
        "number": 955,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/955",
        "title": "LeaderWorkerSet controller enqueues reconciles for unrelated StatefulSets"
      }
    ]
  },
  {
    "number": 13681,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(workload): return error from AdjustResources to prevent error silencing",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13681",
    "state": "closed",
    "created_at": "2026-07-30",
    "updated_at": "2026-09-18",
    "sig": "SIG Scheduling",
    "tech": "Go / CI",
    "impact": "Propagates errors from AdjustResources instead of silently dropping quota calculation failures.",
    "labels": [
      "release-note",
      "size/XL",
      "ok-to-test"
    ],
    "additions": 444,
    "deletions": 220,
    "changedFiles": 12,
    "commits": 1,
    "bodyExcerpt": "Update `AdjustResources` in `pkg/workload/resources.go` to return an `error` joining all errors encountered when handling Pod overhead and LimitRanges (`errors.Join(errs...)`), preventing errors from being silently ignored. - **`pkg/workload/resources.go`**: Updated `AdjustRes...",
    "linkedIssues": [
      {
        "number": 9030,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/9030",
        "title": "Error silencing in AdjustResources (pkg/workload/resources.go)"
      }
    ]
  },
  {
    "number": 13679,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(webhook): validate labels and annotations in Workload PodSets template metadata",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13679",
    "state": "merged",
    "created_at": "2026-07-30",
    "updated_at": "2026-08-06",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Validates RFC 1123 labels and annotations on Workload PodSets template metadata in webhooks.",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm"
    ],
    "additions": 146,
    "deletions": 0,
    "changedFiles": 5,
    "commits": 3,
    "mergedAt": "2026-08-03",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "Add admission validation for `labels` and `annotations` of `PodSet.Template.ObjectMeta` during `Workload` creation and update. - **`pkg/webhooks/workload_webhook.go`**: Added `metav1validation.ValidateLabels` and `apivalidation.ValidateAnnotations` to `validatePodSet()` to rej...",
    "linkedIssues": [
      {
        "number": 12775,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/12775",
        "title": "We have noticed instances of Incorrect Admission Validator in your repository."
      }
    ]
  },
  {
    "number": 13661,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.18] fix(jobframework): fallback to annotation for prebuilt workload names exceeding 63 chars",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13661",
    "state": "merged",
    "created_at": "2026-07-30",
    "updated_at": "2026-08-12",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Backports annotation fallback for prebuilt workload names exceeding the 63-character label limit.",
    "labels": [
      "release-note",
      "lgtm",
      "approved",
      "ok-to-test"
    ],
    "additions": 17,
    "deletions": 4,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-07-30",
    "milestone": "v0.18",
    "release": "v0.18",
    "bodyExcerpt": "Cherry pick of #13636 on release-0.18 MultiKueue & LeaderWorkerSet: Fixed a bug that prevented workloads from using PrebuiltWorkloads whose names exceeded the 63-character label limit when \"WorkloadIdentifierAnnotations\" was disabled. Kueue falls back to annotations for these..."
  },
  {
    "number": 953,
    "repo": "kubernetes-sigs/lws",
    "title": "Extend Helm manifest synchronization beyond CRDs",
    "url": "https://github.com/kubernetes-sigs/lws/pull/953",
    "state": "merged",
    "created_at": "2026-07-30",
    "updated_at": "2026-09-02",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go / Helm",
    "labels": [
      "size/XL",
      "lgtm",
      "approved",
      "ok-to-test"
    ],
    "additions": 616,
    "deletions": 237,
    "changedFiles": 14,
    "commits": 4,
    "mergedAt": "2026-09-02",
    "release": "v0.11.0",
    "bodyExcerpt": "Closes #952 - Adds an `update-helm` Makefile target using a declarative `hack/processing-plan.yaml`. - Pins and reuses Kueue\u2019s `yaml-processor`. - Synchronizes generated manager and leader-election RBAC directly from `config/rbac/` into `charts/lws/templates/rbac/`. - Keeps no...",
    "linkedIssues": [
      {
        "number": 952,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/952",
        "title": "Extend Helm manifest synchronization beyond CRDs"
      }
    ]
  },
  {
    "number": 28965,
    "repo": "argoproj/argo-cd",
    "title": "fix(controller): update ReconciledAt timestamp on all status reconciliations (#28934)",
    "url": "https://github.com/argoproj/argo-cd/pull/28965",
    "state": "closed",
    "created_at": "2026-07-29",
    "updated_at": "2026-08-28",
    "sig": "CNCF & OpenSSF",
    "tech": "Go / CI",
    "additions": 9,
    "deletions": 2,
    "changedFiles": 2,
    "commits": 2,
    "bodyExcerpt": "Previously, `app.Status.ReconciledAt` was only updated when `comparisonLevel >= CompareWithLatest` or when `ReconciledAt == nil`. For reconciliations with lower comparison levels (such as `CompareWithCurrent`), `ReconciledAt` was left with its old, stale timestamp. As a result...",
    "linkedIssues": [
      {
        "number": 28934,
        "repo": "argoproj/argo-cd",
        "url": "https://github.com/argoproj/argo-cd/issues/28934",
        "title": "Application controller: comparison-expiry refresh fires at ~2-3% of timeout.reconciliation, leaving apps with no watch events permanently unreconciled (v3.1.14)"
      }
    ]
  },
  {
    "number": 28964,
    "repo": "argoproj/argo-cd",
    "title": "fix(cache): prevent deadlock in EnsureSynced during watch retries (#28928)",
    "url": "https://github.com/argoproj/argo-cd/pull/28964",
    "state": "open",
    "created_at": "2026-07-29",
    "updated_at": "2026-10-06",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "impact": "Prevents a deadlock in EnsureSynced during cluster cache watch retries.",
    "additions": 143,
    "deletions": 40,
    "changedFiles": 2,
    "commits": 3,
    "bodyExcerpt": "Prevents a circular deadlock in `gitops-engine/pkg/cache/cluster.go` where `EnsureSynced()` held `c.lock.Lock()` across long network discovery/listing operations in `c.sync()`, causing background `watchEvents` retries calling `loadInitialState` to block indefinitely on `c.lock...",
    "linkedIssues": [
      {
        "number": 28928,
        "repo": "argoproj/argo-cd",
        "url": "https://github.com/argoproj/argo-cd/issues/28928",
        "title": "bug: Deadlock in cluster cache synchronization (EnsureSynced) under concurrent watch retries "
      }
    ]
  },
  {
    "number": 13637,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(logging): use structured fields for V(3)+ logging and event messages",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13637",
    "state": "merged",
    "created_at": "2026-07-29",
    "updated_at": "2026-08-12",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "release-note",
      "lgtm",
      "approved",
      "kind/cleanup"
    ],
    "additions": 5,
    "deletions": 5,
    "changedFiles": 3,
    "commits": 2,
    "mergedAt": "2026-07-30",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "**Summary** Convert remaining un-structured log statements and event format strings to structured key-value logger fields to ensure JSON-lines compliance up to V(6). **Changes** - `pkg/scheduler/flavorassigner/flavorassigner.go`: Update `log.V(3).Info(*message)` to use constan...",
    "linkedIssues": [
      {
        "number": 8586,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/8586",
        "title": "Logging: some logging does not conform to JSON lines format"
      }
    ]
  },
  {
    "number": 13636,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(jobframework): fallback to annotation for prebuilt workload names exceeding 63 chars",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13636",
    "state": "merged",
    "created_at": "2026-07-29",
    "updated_at": "2026-08-12",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved"
    ],
    "additions": 17,
    "deletions": 4,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-07-30",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "**Summary** Automatically fall back to `PrebuiltWorkloadAnnotation` (`kueue.x-k8s.io/prebuilt-workload-name`) when prebuilt workload names exceed 63 characters (`validation.LabelValueMaxLength`), avoiding Kubernetes label value length validation failures on MultiKueue and LWS...",
    "linkedIssues": [
      {
        "number": 10098,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/10098",
        "title": "Workload name limit does not fit in label value"
      }
    ]
  },
  {
    "number": 947,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: skip creating SubdomainUniquePerReplica headless service for deleting leader pod",
    "url": "https://github.com/kubernetes-sigs/lws/pull/947",
    "state": "merged",
    "created_at": "2026-07-29",
    "updated_at": "2026-08-18",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "lgtm",
      "size/M",
      "approved",
      "ok-to-test"
    ],
    "additions": 70,
    "deletions": 8,
    "changedFiles": 2,
    "commits": 2,
    "mergedAt": "2026-08-18",
    "release": "v0.11.0",
    "bodyExcerpt": "**Summary** Skip headless service creation when the leader pod is being deleted (`DeletionTimestamp != nil`) under `SubdomainUniquePerReplica` network policy. **Root cause** The check for `SubdomainUniquePerReplica` headless service creation ran before checking if `pod.Deletio..."
  },
  {
    "number": 945,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: propagate SubGroupPolicyTypeAnnotationKey to worker pod annotations",
    "url": "https://github.com/kubernetes-sigs/lws/pull/945",
    "state": "merged",
    "created_at": "2026-07-29",
    "updated_at": "2026-08-03",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "size/XS",
      "lgtm",
      "approved"
    ],
    "additions": 5,
    "deletions": 1,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-08-03",
    "release": "v0.10.0",
    "bodyExcerpt": "/kind bug When `subGroupPolicy` is set on a LeaderWorkerSet, `leaderworkerset_controller.go` adds `SubGroupPolicyTypeAnnotationKey` (`leaderworkerset.sigs.k8s.io/subgroup-policy-type`) to the leader pod template annotations. However, `pod_controller.go` omitted `SubGroupPolicy..."
  },
  {
    "number": 319,
    "repo": "kubernetes-sigs/kube-agentic-networking",
    "title": "feat: add Programmed status condition to XAccessPolicy (#314)",
    "url": "https://github.com/kubernetes-sigs/kube-agentic-networking/pull/319",
    "state": "open",
    "created_at": "2026-07-29",
    "updated_at": "2026-10-27",
    "sig": "Networking & CNI",
    "tech": "Go",
    "labels": [
      "ok-to-test",
      "size/XL"
    ],
    "additions": 959,
    "deletions": 16,
    "changedFiles": 16,
    "commits": 7,
    "bodyExcerpt": "This PR implements GEP-713 standard [`Programmed` status condition](https://gateway-api.sigs.k8s.io/geps/gep-713/#status-conditions) support on `XAccessPolicy` resources, following the implementation design proposed by @vibhor-5 in #314. - Adds `PolicyConditionProgrammed` (`Pr...",
    "linkedIssues": [
      {
        "number": 314,
        "repo": "kubernetes-sigs/kube-agentic-networking",
        "url": "https://github.com/kubernetes-sigs/kube-agentic-networking/issues/314",
        "title": "`Programmed` status condition in the XAccessPolicy"
      }
    ]
  },
  {
    "number": 140999,
    "repo": "kubernetes/kubernetes",
    "title": "Make MoreImportantVictim deterministic for equal start times",
    "url": "https://github.com/kubernetes/kubernetes/pull/140999",
    "state": "merged",
    "created_at": "2026-07-28",
    "updated_at": "2026-08-27",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "impact": "Makes scheduler MoreImportantVictim tie-breaking deterministic when pods share equal start times.",
    "labels": [
      "kind/cleanup",
      "sig/scheduling",
      "lgtm",
      "size/L"
    ],
    "additions": 122,
    "deletions": 1,
    "changedFiles": 2,
    "commits": 3,
    "mergedAt": "2026-08-27",
    "milestone": "v1.38",
    "release": "v1.38",
    "bodyExcerpt": "**What type of PR is this?** /kind flake /kind cleanup **What this PR does / why we need it** `MoreImportantVictim` compared victims by `EarliestStartTime` with `Before`, which returns false (treats them as equal) when the start times are equal. For pods without a recorded `St..."
  },
  {
    "number": 13604,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: reorganize community tabs into Join Us and User Showcase",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13604",
    "state": "merged",
    "created_at": "2026-07-28",
    "updated_at": "2026-07-29",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 202,
    "deletions": 114,
    "changedFiles": 4,
    "commits": 3,
    "mergedAt": "2026-07-29",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "**What type of PR is this?** /kind documentation **What this PR does / why we need it** This PR reorganizes the single Community documentation tab into two top-level navbar tabs: 1. **Join Us** (`weight: 30`): Focuses on connecting with the community (Slack, mailing list, comm...",
    "linkedIssues": [
      {
        "number": 13365,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/13365",
        "title": "Kueue docs: reorganize the community docs tabs"
      }
    ]
  },
  {
    "number": 13603,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: standardize and consolidate nodeEventsPredicate tests",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13603",
    "state": "merged",
    "created_at": "2026-07-28",
    "updated_at": "2026-08-09",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved"
    ],
    "additions": 52,
    "deletions": 99,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-07-29",
    "milestone": "v0.20",
    "release": "v0.20",
    "bodyExcerpt": "**What type of PR is this?** /kind cleanup **What this PR does / why we need it** This PR standardizes controller event predicate testing by consolidating the separate `TestNodeEventsPredicateCreate`, `TestNodeEventsPredicateUpdate`, `TestNodeEventsPredicateDelete`, and `TestN...",
    "linkedIssues": [
      {
        "number": 11154,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/issues/11154",
        "title": "Test cleanup: standardize testing of asserts on controller predicates (consolidate tests)"
      }
    ]
  },
  {
    "number": 13392,
    "repo": "kubernetes-sigs/kubespray",
    "title": "refactor: unify inconsistent variables in apiserver endpoint",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13392",
    "state": "merged",
    "created_at": "2026-07-23",
    "updated_at": "2026-10-12",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "labels": [
      "size/L",
      "lgtm",
      "ok-to-test",
      "approved"
    ],
    "additions": 170,
    "deletions": 192,
    "changedFiles": 30,
    "commits": 1,
    "mergedAt": "2026-10-12",
    "bodyExcerpt": "This PR replaces several overlapping and inconsistently named API server load balancer variables with two clear endpoint variables. It resurrects the work from PR #12897 by @kajal-jotwani which was marked as rotten and had merge conflicts. I have rebased the changes onto the l...",
    "linkedIssues": [
      {
        "number": 12883,
        "repo": "kubernetes-sigs/kubespray",
        "url": "https://github.com/kubernetes-sigs/kubespray/issues/12883",
        "title": "Refactor the variables around the apiserver loadbalancer."
      }
    ]
  },
  {
    "number": 4109,
    "repo": "kubernetes-sigs/cluster-api-provider-vsphere",
    "title": "\ud83c\udf31 e2e: stream logs for CPI and CSI to artifacts",
    "url": "https://github.com/kubernetes-sigs/cluster-api-provider-vsphere/pull/4109",
    "state": "merged",
    "created_at": "2026-07-23",
    "updated_at": "2026-10-02",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Go / CI",
    "impact": "Streams CPI and CSI logs to CI artifacts for e2e failure triage.",
    "labels": [
      "size/L",
      "lgtm",
      "approved",
      "tide/merge-method-squash"
    ],
    "additions": 147,
    "deletions": 0,
    "changedFiles": 10,
    "commits": 8,
    "mergedAt": "2026-10-02",
    "milestone": "v1.18",
    "release": "v1.18",
    "bodyExcerpt": "Fixes: #2614",
    "linkedIssues": [
      {
        "number": 2614,
        "repo": "kubernetes-sigs/cluster-api-provider-vsphere",
        "url": "https://github.com/kubernetes-sigs/cluster-api-provider-vsphere/issues/2614",
        "title": "e2e: Store logs of daemonsets during e2e tests"
      }
    ]
  },
  {
    "number": 936,
    "repo": "kubernetes-sigs/lws",
    "title": "feat: implement KEP-715 In-Place Group Restart",
    "url": "https://github.com/kubernetes-sigs/lws/pull/936",
    "state": "closed",
    "created_at": "2026-07-23",
    "updated_at": "2026-08-18",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "size/XXL",
      "ok-to-test"
    ],
    "additions": 4094,
    "deletions": 205,
    "changedFiles": 53,
    "commits": 3,
    "bodyExcerpt": "This PR implements the in-place group restart feature natively in LWS using a durable state machine, robust concurrency controls, and a safe Downward API communication channel. The LWS controller runs externally to the Pods. To safely signal a group restart, it avoids direct f..."
  },
  {
    "number": 935,
    "repo": "kubernetes-sigs/lws",
    "title": "feat: support configuring per-LWS gang scheduling enablement",
    "url": "https://github.com/kubernetes-sigs/lws/pull/935",
    "state": "closed",
    "created_at": "2026-07-23",
    "updated_at": "2026-09-22",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "size/L",
      "ok-to-test"
    ],
    "additions": 299,
    "deletions": 2,
    "changedFiles": 15,
    "commits": 2,
    "bodyExcerpt": "This PR introduces the `leaderworkerset.sigs.k8s.io/enable-gang-scheduling` annotation to allow users to explicitly enable or disable gang scheduling (PodGroup creation and metadata injection) on a per-LeaderWorkerSet basis. - Added `EnableGangSchedulingAnnotationKey` constant...",
    "linkedIssues": [
      {
        "number": 699,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/699",
        "title": "Does it support configuring a non-global gang scheduler?"
      }
    ]
  },
  {
    "number": 345,
    "repo": "kubernetes-sigs/container-object-storage-interface",
    "title": "fix: set correct api-approved annotation for CRDs",
    "url": "https://github.com/kubernetes-sigs/container-object-storage-interface/pull/345",
    "state": "closed",
    "created_at": "2026-07-23",
    "updated_at": "2026-07-30",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Go",
    "labels": [
      "needs-ok-to-test",
      "size/S"
    ],
    "additions": 10,
    "deletions": 10,
    "changedFiles": 10,
    "commits": 1,
    "bodyExcerpt": "This updates the `api-approved.kubernetes.io` annotation value from `unapproved, experimental v1alpha2 changes` to `unapproved, experimental-only` as required by the Kubernetes API server for unapproved APIs.",
    "linkedIssues": [
      {
        "number": 74,
        "repo": "kubernetes-sigs/container-object-storage-interface",
        "url": "https://github.com/kubernetes-sigs/container-object-storage-interface/issues/74",
        "title": "issue when installation of CRDs"
      }
    ]
  },
  {
    "number": 256,
    "repo": "kubernetes-sigs/kube-api-linter",
    "title": "fix: ignore well-known Kubernetes types in zero value validation",
    "url": "https://github.com/kubernetes-sigs/kube-api-linter/pull/256",
    "state": "closed",
    "created_at": "2026-07-23",
    "updated_at": "2026-08-06",
    "sig": "API Machinery",
    "tech": "Go",
    "labels": [
      "size/M"
    ],
    "additions": 94,
    "deletions": 0,
    "changedFiles": 4,
    "commits": 1,
    "bodyExcerpt": "this fixes the false positive where requiredfields and optionalfields analyzers ask for a pointer on well known k8s types like metav1.Time when using omitzero. I just added a quick check to intercept these types in the external struct validation logic so they are ignored. test...",
    "linkedIssues": [
      {
        "number": 249,
        "repo": "kubernetes-sigs/kube-api-linter",
        "url": "https://github.com/kubernetes-sigs/kube-api-linter/issues/249",
        "title": "requiredfields/optionalfields: false positive on metav1.Time and corev1.LocalObjectReference with omitzero"
      }
    ]
  },
  {
    "number": 32453,
    "repo": "helm/helm",
    "title": "test: add missing tests for CacheIndexFile and CacheChartsFile",
    "url": "https://github.com/helm/helm/pull/32453",
    "state": "closed",
    "created_at": "2026-07-22",
    "updated_at": "2026-10-21",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Go",
    "labels": [
      "size/M",
      "v4.x",
      "Stale"
    ],
    "additions": 74,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "The `pkg/helmpath` package contained two untested utility functions: `CacheIndexFile(name string)` and `CacheChartsFile(name string)`. This PR adds an OS-independent table-driven unit test suite for them to ensure correct path construction for repository caching files, raising..."
  },
  {
    "number": 28867,
    "repo": "argoproj/argo-cd",
    "title": "test: add comprehensive unit test for util/hash",
    "url": "https://github.com/argoproj/argo-cd/pull/28867",
    "state": "merged",
    "created_at": "2026-07-22",
    "updated_at": "2026-07-28",
    "sig": "CNCF & OpenSSF",
    "tech": "Go",
    "impact": "Adds unit test coverage for Argo CD util/hash helpers.",
    "additions": 42,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 5,
    "mergedAt": "2026-07-28",
    "bodyExcerpt": "Adds table-driven unit tests for the `util/hash` package's `FNVa` function. The tests verify: * the FNV-1a offset basis for an empty string; * exact hash output for an ASCII string; * case-sensitive input; * Unicode input encoded as UTF-8 bytes. This increases test coverage fo..."
  },
  {
    "number": 6574,
    "repo": "kubernetes-sigs/external-dns",
    "title": "feat: support multiple namespaces and namespace label selector filtering",
    "url": "https://github.com/kubernetes-sigs/external-dns/pull/6574",
    "state": "closed",
    "created_at": "2026-07-22",
    "updated_at": "2026-08-02",
    "sig": "Networking & CNI",
    "tech": "Go",
    "labels": [
      "source",
      "size/L",
      "needs-ok-to-test",
      "apis"
    ],
    "additions": 350,
    "deletions": 5,
    "changedFiles": 6,
    "commits": 1,
    "bodyExcerpt": "Resolves #3565 This PR introduces support for watching multiple namespaces and namespace label filtering for `Service` and `Ingress` sources. * **Multiple Namespaces**: Allows `--namespace` to accept a comma-separated list of namespaces. * **Namespace Label Filter**: Adds a ne...",
    "linkedIssues": [
      {
        "number": 3565,
        "repo": "kubernetes-sigs/external-dns",
        "url": "https://github.com/kubernetes-sigs/external-dns/issues/3565",
        "title": "Support multiple namespaces for Service sources"
      }
    ]
  },
  {
    "number": 6107,
    "repo": "kubernetes-sigs/krew-index",
    "title": "add plugin: tripwire",
    "url": "https://github.com/kubernetes-sigs/krew-index/pull/6107",
    "state": "merged",
    "created_at": "2026-07-21",
    "updated_at": "2026-07-23",
    "sig": "SIG CLI & Tools",
    "tech": "YAML / Go",
    "impact": "Publishes kubectl-tripwire into the official Kubernetes Krew plugin index.",
    "labels": [
      "size/M",
      "lgtm",
      "approved",
      "needs-human-review"
    ],
    "additions": 68,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 2,
    "mergedAt": "2026-07-23",
    "bodyExcerpt": "Adds `tripwire` plugin (v0.1.0) \u2014 Admission webhook failure-chain analyzer for Kubernetes. - **Homepage**: https://github.com/Dasmat13/kubectl-tripwire - **Documentation**: https://github.com/Dasmat13/kubectl-tripwire/blob/main/README.md KubeTripwire maps admission webhook run..."
  },
  {
    "number": 5892,
    "repo": "kubernetes-sigs/kubebuilder",
    "title": "\ud83d\udcd6 docs: add guide for webhook self-signed certs without cert-manager",
    "url": "https://github.com/kubernetes-sigs/kubebuilder/pull/5892",
    "state": "merged",
    "created_at": "2026-07-21",
    "updated_at": "2026-10-14",
    "sig": "API Machinery",
    "tech": "Docs",
    "labels": [
      "size/L",
      "lgtm",
      "needs-ok-to-test",
      "approved"
    ],
    "additions": 252,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 2,
    "mergedAt": "2026-10-14",
    "bodyExcerpt": "Closes https://github.com/kubernetes-sigs/kubebuilder/issues/4292 A new reference page `docs/book/src/reference/webhook-self-signed-cert.md` with a step-by-step guide for using manually generated self-signed certificates in webhooks, without relying on cert-manager. The guide...",
    "linkedIssues": [
      {
        "number": 4292,
        "repo": "kubernetes-sigs/kubebuilder",
        "url": "https://github.com/kubernetes-sigs/kubebuilder/issues/4292",
        "title": "request for guides/examples on using existing self-signed certificates in wehhook instead of relying on cert-manager"
      }
    ]
  },
  {
    "number": 5891,
    "repo": "kubernetes-sigs/kubebuilder",
    "title": "\ud83d\udcd6 docs: add external plugins examples page",
    "url": "https://github.com/kubernetes-sigs/kubebuilder/pull/5891",
    "state": "merged",
    "created_at": "2026-07-21",
    "updated_at": "2026-11-15",
    "sig": "API Machinery",
    "tech": "Docs",
    "labels": [
      "size/M",
      "lgtm",
      "needs-ok-to-test",
      "approved"
    ],
    "additions": 60,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 3,
    "mergedAt": "2026-11-15",
    "bodyExcerpt": "Partially Fixes #4828 Adds a new `examples.md` page under Plugins \u2192 Extending \u2192 External Plugins that: - Clarifies what qualifies as a Kubebuilder plugin vs tools that consume Kubebuilder as a library (e.g. Operator SDK) - Lists community plugins: rust-operator-plugins, kubebu...",
    "linkedIssues": [
      {
        "number": 4828,
        "repo": "kubernetes-sigs/kubebuilder",
        "url": "https://github.com/kubernetes-sigs/kubebuilder/issues/4828",
        "title": "Track and promote external plugins that integrate with Kubebuilder"
      }
    ]
  },
  {
    "number": 3164,
    "repo": "kubernetes-sigs/karpenter",
    "title": "feat: add karpenter_pods_disrupted_total metric when NodeClaims are disrupted",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/3164",
    "state": "open",
    "created_at": "2026-07-21",
    "updated_at": "2026-12-06",
    "sig": "SIG Autoscaling",
    "tech": "Go",
    "labels": [
      "lifecycle/rotten",
      "needs-rebase",
      "size/M"
    ],
    "additions": 26,
    "deletions": 6,
    "changedFiles": 2,
    "commits": 3,
    "bodyExcerpt": "Fixes https://github.com/kubernetes-sigs/karpenter/issues/2020 This PR implements a new Prometheus counter metric `karpenter_pods_disrupted_total` to track the total number of reschedulable pods disrupted by Karpenter. This helps users monitor and visualize the operational imp...",
    "linkedIssues": [
      {
        "number": 2020,
        "repo": "kubernetes-sigs/karpenter",
        "url": "https://github.com/kubernetes-sigs/karpenter/issues/2020",
        "title": "Add `karpenter_pods_disrupted_total` when NodeClaims are disrupted"
      }
    ]
  },
  {
    "number": 318,
    "repo": "kubernetes-sigs/kube-agentic-networking",
    "title": "docs: enhance conformance page with feature details and clearer structure",
    "url": "https://github.com/kubernetes-sigs/kube-agentic-networking/pull/318",
    "state": "merged",
    "created_at": "2026-07-21",
    "updated_at": "2026-07-29",
    "sig": "Networking & CNI",
    "tech": "Docs",
    "labels": [
      "lgtm",
      "size/M",
      "ok-to-test",
      "approved"
    ],
    "additions": 38,
    "deletions": 16,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-07-29",
    "bodyExcerpt": "What this PR does Builds on the conformance overview page added in #316 with the following improvements: - **Conformance profiles & feature classification**: Added structured sections explaining Core vs Extended features, with a table listing the current extended features (`Su...",
    "linkedIssues": [
      {
        "number": 313,
        "repo": "kubernetes-sigs/kube-agentic-networking",
        "url": "https://github.com/kubernetes-sigs/kube-agentic-networking/issues/313",
        "title": "Conformance README"
      }
    ]
  },
  {
    "number": 317,
    "repo": "kubernetes-sigs/node-readiness-controller",
    "title": "docs: add Problem-gate (NPD) example using defaultStatus",
    "url": "https://github.com/kubernetes-sigs/node-readiness-controller/pull/317",
    "state": "merged",
    "created_at": "2026-07-21",
    "updated_at": "2026-08-05",
    "sig": "SIG Node & DRA",
    "tech": "Docs",
    "labels": [
      "approved",
      "lgtm",
      "needs-ok-to-test",
      "size/L"
    ],
    "additions": 128,
    "deletions": 0,
    "changedFiles": 4,
    "commits": 3,
    "mergedAt": "2026-08-05",
    "bodyExcerpt": "This PR adds a new example guide `docs/book/src/examples/problem-gate-npd.md` showing how to use the `defaultStatus` feature to set up a default-allow \"problem-gate\" (useful for integrating with controllers like Node Problem Detector). 1. **The Problem**: Node conditions (e.g....",
    "linkedIssues": [
      {
        "number": 289,
        "repo": "kubernetes-sigs/node-readiness-controller",
        "url": "https://github.com/kubernetes-sigs/node-readiness-controller/issues/289",
        "title": "[Documentation] Add a Problem-gate example using the newly introduced defaultStatus "
      }
    ]
  },
  {
    "number": 100,
    "repo": "Azure/azure-firewall-egress-controller",
    "title": "fix: make firewall policy and ipgroup provisioning state checks safe and avoid tight loops",
    "url": "https://github.com/Azure/azure-firewall-egress-controller/pull/100",
    "state": "open",
    "created_at": "2026-07-21",
    "updated_at": "2026-07-21",
    "sig": "Networking & CNI",
    "tech": "Go",
    "additions": 13,
    "deletions": 4,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "This PR adds safety checks to prevent nil pointer dereferences on Properties and ProvisioningState fields when fetching Firewall Policies and IPGroups. It also adds a time.Sleep delay in the polling loop to prevent hitting API rate limits. Fixes https://github.com/Azure/azure-...",
    "linkedIssues": [
      {
        "number": 28,
        "repo": "Azure/azure-firewall-egress-controller",
        "url": "https://github.com/Azure/azure-firewall-egress-controller/issues/28",
        "title": "Add a check for the provisioning state of Firewall Policy"
      }
    ]
  },
  {
    "number": 87,
    "repo": "Azure/kubectl-aks",
    "title": "feat: add --current-node flag and default subscription support",
    "url": "https://github.com/Azure/kubectl-aks/pull/87",
    "state": "open",
    "created_at": "2026-07-21",
    "updated_at": "2026-07-21",
    "sig": "SIG CLI & Tools",
    "tech": "Go",
    "additions": 131,
    "deletions": 4,
    "changedFiles": 4,
    "commits": 1,
    "bodyExcerpt": "This PR implements two config features: 1. Adds the --current-node flag to the set-node command (#57). 2. Adds default subscription set/unset commands with fallback resolution precedence (#56)."
  },
  {
    "number": 9842,
    "repo": "backstage/community-plugins",
    "title": "chore(airbrake): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/9842",
    "state": "merged",
    "created_at": "2026-07-20",
    "updated_at": "2026-08-24",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/airbrake"
    ],
    "additions": 2527,
    "deletions": 269,
    "changedFiles": 3,
    "commits": 3,
    "mergedAt": "2026-08-24",
    "bodyExcerpt": "Migrates the `airbrake` workspace to Jest 30 as part of the repository-wide migration tracked in issue #7868. - Added `jest@^30` to workspace devDependencies - Added `@types/jest@^30` to workspace devDependencies - Added `@jest/environment-jsdom-abstract@^30` to workspace devD..."
  },
  {
    "number": 4846,
    "repo": "kubernetes-sigs/aws-load-balancer-controller",
    "title": "fix: sanitize wildcard hostnames in certificate resource ID for ACM tags",
    "url": "https://github.com/kubernetes-sigs/aws-load-balancer-controller/pull/4846",
    "state": "closed",
    "created_at": "2026-07-18",
    "updated_at": "2026-07-29",
    "sig": "Networking & CNI",
    "tech": "Go",
    "labels": [
      "needs-ok-to-test",
      "size/S"
    ],
    "additions": 10,
    "deletions": 3,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "This pull request resolves a bug where ACM certificate requests fail for Ingresses with wildcard hostnames due to invalid character restrictions in AWS tag values (#4836). The certificate `resourceID` embeds the `DomainName` and is used as the `ingress.k8s.aws/resource` tracki..."
  },
  {
    "number": 237,
    "repo": "kubernetes-sigs/dra-driver-cpu",
    "title": "driver: propagate context in Start method",
    "url": "https://github.com/kubernetes-sigs/dra-driver-cpu/pull/237",
    "state": "merged",
    "created_at": "2026-07-17",
    "updated_at": "2026-07-17",
    "sig": "SIG Node & DRA",
    "tech": "Go",
    "impact": "Propagates cancellation context through the DRA CPU driver Start method.",
    "labels": [
      "approved",
      "size/XS",
      "lgtm",
      "ok-to-test"
    ],
    "additions": 1,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 1,
    "mergedAt": "2026-07-17",
    "bodyExcerpt": "In the Start method, we discarded the context returned from ctxlog.WithValues(ctx, \"driver\", cp.driverName). This drops the \"driver\" structured log field for downstream callers (such as kubeletplugin.Start, wait.PollUntilContextTimeout, runNRIPluginWithRetry, and PublishResour..."
  },
  {
    "number": 6081,
    "repo": "kubernetes-sigs/krew-index",
    "title": "Update correlate to v0.1.4",
    "url": "https://github.com/kubernetes-sigs/krew-index/pull/6081",
    "state": "closed",
    "created_at": "2026-07-16",
    "updated_at": "2026-07-19",
    "sig": "SIG CLI & Tools",
    "tech": "YAML / Go",
    "labels": [
      "size/S",
      "approved"
    ],
    "additions": 13,
    "deletions": 13,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "Updates correlate plugin to version v0.1.4."
  },
  {
    "number": 4842,
    "repo": "kubernetes-sigs/aws-load-balancer-controller",
    "title": "feat: make leader election lease duration configurable",
    "url": "https://github.com/kubernetes-sigs/aws-load-balancer-controller/pull/4842",
    "state": "open",
    "created_at": "2026-07-16",
    "updated_at": "2026-10-28",
    "sig": "Networking & CNI",
    "tech": "Go",
    "labels": [
      "size/L",
      "ok-to-test"
    ],
    "additions": 95,
    "deletions": 27,
    "changedFiles": 5,
    "commits": 1,
    "milestone": "v3.8.0",
    "bodyExcerpt": "Closes #3823. This PR implements a configurable `leaseDurationSeconds` for the AWS Load Balancer Controller by introducing an opt-in command-line flag (`--leader-election-lease-duration`) and updating the Helm chart values/templates/README. - Added `--leader-election-lease-dur...",
    "linkedIssues": [
      {
        "number": 3823,
        "repo": "kubernetes-sigs/aws-load-balancer-controller",
        "url": "https://github.com/kubernetes-sigs/aws-load-balancer-controller/issues/3823",
        "title": "Make `leaseDurationSeconds` of a lease owned by AWS Load Balancer Controller configurable"
      }
    ]
  },
  {
    "number": 932,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: prevent nil pointer panics in webhook and controller",
    "url": "https://github.com/kubernetes-sigs/lws/pull/932",
    "state": "merged",
    "created_at": "2026-07-16",
    "updated_at": "2026-09-07",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "size/L",
      "lgtm",
      "approved",
      "ok-to-test"
    ],
    "additions": 234,
    "deletions": 44,
    "changedFiles": 2,
    "commits": 5,
    "mergedAt": "2026-09-07",
    "release": "v0.11.0",
    "bodyExcerpt": "Added safety checks for optional spec fields. If replicas or rollingUpdateConfiguration (like maxSurge / maxUnavailable / partition) are nil, they will default safely instead of crashing the control plane.",
    "linkedIssues": [
      {
        "number": 931,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/931",
        "title": "Fix nil-pointer panics in LeaderWorkerSet webhook and controller under nil conditions"
      }
    ]
  },
  {
    "number": 930,
    "repo": "kubernetes-sigs/lws",
    "title": "Fix subgroup indexing and TPU worker ID assignment when SubGroupSize=1",
    "url": "https://github.com/kubernetes-sigs/lws/pull/930",
    "state": "closed",
    "created_at": "2026-07-16",
    "updated_at": "2026-07-16",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "draft": true,
    "labels": [
      "do-not-merge/work-in-progress",
      "size/L",
      "needs-ok-to-test"
    ],
    "additions": 83,
    "deletions": 21,
    "changedFiles": 6,
    "commits": 1,
    "bodyExcerpt": "Fixes #917. Fixes incorrect `SubGroupIndex` and `tpuWorkerId` assignment when `SubGroupSize=1`. 1. **SubGroup Index Precedence Logic:** Corrected `getSubGroupIndex` in `pkg/webhooks/pod_webhook.go` so that divisibility by `subGroupSize` is checked first. This fixes subgroup in...",
    "linkedIssues": [
      {
        "number": 917,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/917",
        "title": "Incorrect `SubGroupIndex` assignment and `TPU_WORKER_HOSTNAMES` injection when `SubGroupSize=1`"
      }
    ]
  },
  {
    "number": 14938,
    "repo": "TheAlgorithms/Python",
    "title": "fix: raise ValueError for zero input in binary_count_trailing_zeros",
    "url": "https://github.com/TheAlgorithms/Python/pull/14938",
    "state": "closed",
    "created_at": "2026-07-15",
    "updated_at": "2026-09-04",
    "sig": "Ecosystem & Web",
    "tech": "Python",
    "labels": [
      "enhancement",
      "awaiting reviews",
      "tests are failing"
    ],
    "additions": 7,
    "deletions": 5,
    "changedFiles": 1,
    "commits": 3,
    "bodyExcerpt": "Fixes #14479. Raises a ValueError for zero inputs since trailing zeros for zero are mathematically undefined. * [ ] Add an algorithm? * [x] Fix a bug or typo in an existing algorithm? * [x] Add or change doctests? -- Note: Please avoid changing both code and tests in a single...",
    "linkedIssues": [
      {
        "number": 14479,
        "repo": "TheAlgorithms/Python",
        "url": "https://github.com/TheAlgorithms/Python/issues/14479",
        "title": "fix: off-by-one error in binary_count_trailing_zeros for zero input"
      }
    ]
  },
  {
    "number": 14937,
    "repo": "TheAlgorithms/Python",
    "title": "fix: raise ValueError for zero input in binary_count_trailing_zeros",
    "url": "https://github.com/TheAlgorithms/Python/pull/14937",
    "state": "closed",
    "created_at": "2026-07-15",
    "updated_at": "2026-07-15",
    "sig": "Ecosystem & Web",
    "tech": "Python",
    "labels": [
      "invalid",
      "awaiting reviews"
    ],
    "additions": 7,
    "deletions": 5,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "Fixes #14479. Raises a ValueError for zero inputs since trailing zeros for zero are mathematically undefined.",
    "linkedIssues": [
      {
        "number": 14479,
        "repo": "TheAlgorithms/Python",
        "url": "https://github.com/TheAlgorithms/Python/issues/14479",
        "title": "fix: off-by-one error in binary_count_trailing_zeros for zero input"
      }
    ]
  },
  {
    "number": 6078,
    "repo": "kubernetes-sigs/krew-index",
    "title": "Add correlate plugin v0.1.2",
    "url": "https://github.com/kubernetes-sigs/krew-index/pull/6078",
    "state": "merged",
    "created_at": "2026-07-15",
    "updated_at": "2026-07-15",
    "sig": "SIG CLI & Tools",
    "tech": "YAML / Go",
    "impact": "Publishes kubecorrelate into the official Kubernetes Krew plugin index.",
    "labels": [
      "size/M",
      "lgtm",
      "approved",
      "needs-human-review"
    ],
    "additions": 88,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 3,
    "mergedAt": "2026-07-15",
    "bodyExcerpt": "Add correlate plugin v0.1.2. KubeCorrelate is a lightweight CLI troubleshooting tool that multiplexes container logs, Kubernetes events, config updates, and node pressure warnings into a single chronological stream."
  },
  {
    "number": 927,
    "repo": "kubernetes-sigs/lws",
    "title": "cleanup: add upgrade E2E test CI",
    "url": "https://github.com/kubernetes-sigs/lws/pull/927",
    "state": "closed",
    "created_at": "2026-07-14",
    "updated_at": "2026-07-21",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go / CI",
    "labels": [
      "size/L",
      "needs-ok-to-test"
    ],
    "additions": 219,
    "deletions": 3,
    "changedFiles": 4,
    "commits": 2,
    "bodyExcerpt": "This PR adds an automated upgrade E2E test for the LWS controller to prevent upgrade regressions. - **E2E Upgrade Test Case**: Implemented under `test/e2e/e2e_upgrade_test.go`. The test deploys a `LeaderWorkerSet` workload using the previous release (defaulting to `v0.8.0`), r...",
    "linkedIssues": [
      {
        "number": 926,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/926",
        "title": "Add upgrade E2E CI"
      }
    ]
  },
  {
    "number": 905,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(unsubscribe): replace in-memory rate limiter with Redis-backed generalLimiter",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/905",
    "state": "merged",
    "created_at": "2026-07-13",
    "updated_at": "2026-07-15",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:exceptional",
      "type:security"
    ],
    "additions": 55,
    "deletions": 58,
    "changedFiles": 6,
    "commits": 3,
    "mergedAt": "2026-07-15",
    "bodyExcerpt": "- Remove per-process Map-based rate limiting in unsubscribe route - Use existing generalLimiter from @/lib/ratelimit for distributed rate limiting - Prevents bypass via multi-instance deployments (Vercel, Docker Swarm, etc.) ___ **Make unsubscribe abuse limits work across all...",
    "linkedIssues": [
      {
        "number": 787,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/787",
        "title": "[Bug]: In-Memory Rate Limiter in Unsubscribe Route Won't Work at Scale"
      }
    ]
  },
  {
    "number": 904,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(api): escape LIKE metacharacters in search queries",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/904",
    "state": "closed",
    "created_at": "2026-07-13",
    "updated_at": "2026-07-15",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "already-implemented"
    ],
    "additions": 10,
    "deletions": 4,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "- Add escapeLike() helper to sanitize user input before ilike patterns - Apply escaping in doubts search (content, subject) and tag search (name) - Prevents ReDoS / unbounded wildcard scans via crafted % _ or \\ inputs ___ **Tighten search, restore, moderation, and profile priv...",
    "linkedIssues": [
      {
        "number": 790,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/790",
        "title": "[Security]: ilike Search Vulnerable to ReDoS / Unbounded Wildcards"
      }
    ]
  },
  {
    "number": 13367,
    "repo": "kubernetes-sigs/kubespray",
    "title": "fix: ensure consistent etcd certificate permissions on first etcd node",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13367",
    "state": "merged",
    "created_at": "2026-07-12",
    "updated_at": "2026-12-17",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "impact": "Enforces 0600 permissions on bootstrap etcd certificates on the first etcd node.",
    "labels": [
      "kind/bug",
      "size/XS",
      "lgtm",
      "ok-to-test"
    ],
    "additions": 1,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 3,
    "mergedAt": "2026-09-28",
    "bodyExcerpt": "The etcd certificate generation script runs on the first etcd node and creates certs with default ownership/permissions (root:root, umask-based), while the subsequent copy task sets explicit ownership/permissions (etcd:root, 0640) on the remaining etcd nodes. This leads to inc...",
    "linkedIssues": [
      {
        "number": 13250,
        "repo": "kubernetes-sigs/kubespray",
        "url": "https://github.com/kubernetes-sigs/kubespray/issues/13250",
        "title": "Inconsistent etcd certificate permissions on first control-plane / etcd node"
      }
    ]
  },
  {
    "number": 13366,
    "repo": "kubernetes-sigs/kubespray",
    "title": "fix: correct CiliumBGPNodeConfigOverride CRD wait condition and deprecate legacy BGP Peering Policy",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13366",
    "state": "merged",
    "created_at": "2026-07-12",
    "updated_at": "2026-12-17",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Ansible / YAML",
    "labels": [
      "kind/bug",
      "size/S",
      "lgtm",
      "ok-to-test"
    ],
    "additions": 10,
    "deletions": 2,
    "changedFiles": 4,
    "commits": 2,
    "mergedAt": "2026-09-26",
    "bodyExcerpt": "- Fix copy-paste bug where \\`cilium_bgp_advertisements\\` was incorrectly used instead of \\`cilium_bgp_node_config_overrides\\` when waiting for the CiliumBGPNodeConfigOverride CRD to be present. This caused the CRD readiness check to be skipped when only \\`cilium_bgp_node_confi...",
    "linkedIssues": [
      {
        "number": 12819,
        "repo": "kubernetes-sigs/kubespray",
        "url": "https://github.com/kubernetes-sigs/kubespray/issues/12819",
        "title": "CiliumBGPClusterConfig update"
      }
    ]
  },
  {
    "number": 140455,
    "repo": "kubernetes/kubernetes",
    "title": "Stop leaked reconciler goroutines in Uncertain reconciler tests",
    "url": "https://github.com/kubernetes/kubernetes/pull/140455",
    "state": "closed",
    "created_at": "2026-07-11",
    "updated_at": "2026-10-08",
    "sig": "SIG Node & DRA",
    "tech": "Go / CI",
    "labels": [
      "area/kubelet",
      "sig/storage",
      "sig/node",
      "needs-rebase"
    ],
    "additions": 18,
    "deletions": 16,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "/kind flake `Test_UncertainDeviceGlobalMounts` and `Test_UncertainVolumeMountState` run their table cases as parallel subtests, each of which starts a reconciler goroutine with a stop channel that was never closed. Every finished subtest therefore leaked a reconciler that kept..."
  },
  {
    "number": 140454,
    "repo": "kubernetes/kubernetes",
    "title": "Make MoreImportantVictim deterministic for equal start times",
    "url": "https://github.com/kubernetes/kubernetes/pull/140454",
    "state": "closed",
    "created_at": "2026-07-11",
    "updated_at": "2026-07-28",
    "sig": "SIG Node & DRA",
    "tech": "Go",
    "labels": [
      "sig/network",
      "area/kubelet",
      "kind/cleanup",
      "sig/scalability"
    ],
    "additions": 7217931,
    "deletions": 0,
    "changedFiles": 31275,
    "commits": 1,
    "bodyExcerpt": "/kind flake /kind cleanup `MoreImportantVictim` compared victims by `EarliestStartTime` with `Before`, which returns `false` (treats them as equal) when the start times are equal. For pods without a recorded `Status.StartTime`, `GetPodStartTime` falls back to `time.Now()`, so..."
  },
  {
    "number": 140452,
    "repo": "kubernetes/kubernetes",
    "title": "Make PodGroupMemberPodsOrderingFunc deterministic to fix Windows flake",
    "url": "https://github.com/kubernetes/kubernetes/pull/140452",
    "state": "closed",
    "created_at": "2026-07-11",
    "updated_at": "2026-07-24",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/cleanup",
      "sig/scheduling",
      "size/S",
      "kind/flake"
    ],
    "additions": 8,
    "deletions": 5,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "/kind flake /kind cleanup `PodGroupMemberPodsOrderingFunc` returned `0` when pods had equal priority, attempts and timestamp. Because a pod group's `QueuedPodInfos` are stored in a map, the iteration order (and therefore the order after a stable sort) varied between platforms,..."
  },
  {
    "number": 140451,
    "repo": "kubernetes/kubernetes",
    "title": "Document that DRA device request Count is unbounded up to MaxInt64",
    "url": "https://github.com/kubernetes/kubernetes/pull/140451",
    "state": "closed",
    "created_at": "2026-07-11",
    "updated_at": "2026-07-14",
    "sig": "SIG Node & DRA",
    "tech": "Go",
    "labels": [
      "kind/documentation",
      "kind/cleanup",
      "sig/node",
      "sig/api-machinery"
    ],
    "additions": 14,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "/kind cleanup /kind documentation `ExactDeviceRequest.Count` and `DeviceSubRequest.Count` are validated only for a lower bound, so the API accepts the entire positive `int64` range, including `math.MaxInt64`. Several independent out-of-tree DRA consumers (scheduler and quota/f..."
  },
  {
    "number": 140450,
    "repo": "kubernetes/kubernetes",
    "title": "DRA: skip counter check for persisted shared allow-multiple devices",
    "url": "https://github.com/kubernetes/kubernetes/pull/140450",
    "state": "closed",
    "created_at": "2026-07-11",
    "updated_at": "2026-07-11",
    "sig": "SIG Node & DRA",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "sig/node",
      "release-note",
      "size/L"
    ],
    "additions": 223,
    "deletions": 10,
    "changedFiles": 5,
    "commits": 2,
    "bodyExcerpt": "/kind bug When a device allows multiple allocations and consumes shared counters, a persisted shared allocation recorded only by share ID (without an `AggregatedCapacity` entry) was not recognized by `deviceCapacityInUse`. As a result the counter availability check still ran a..."
  },
  {
    "number": 140449,
    "repo": "kubernetes/kubernetes",
    "title": "DRA: use saturating arithmetic in roundUpRange to avoid int64 overflow",
    "url": "https://github.com/kubernetes/kubernetes/pull/140449",
    "state": "closed",
    "created_at": "2026-07-11",
    "updated_at": "2026-07-14",
    "sig": "SIG Node & DRA",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "sig/node",
      "release-note",
      "size/L"
    ],
    "additions": 116,
    "deletions": 4,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "/kind bug The structured DRA allocator's `roundUpRange` converted `resource.Quantity` values to `int64` and computed `min + step*n` with plain `int64` arithmetic. For a capacity request near `math.MaxInt64` with a `Step`, this wrapped to a negative value, so a device could be..."
  },
  {
    "number": 140443,
    "repo": "kubernetes/kubernetes",
    "title": "DRA: scope shared-counter caches by PoolID to avoid cross-driver collisions",
    "url": "https://github.com/kubernetes/kubernetes/pull/140443",
    "state": "closed",
    "created_at": "2026-07-11",
    "updated_at": "2026-07-11",
    "sig": "SIG Node & DRA",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "sig/node",
      "release-note",
      "size/L"
    ],
    "additions": 111,
    "deletions": 33,
    "changedFiles": 4,
    "commits": 1,
    "bodyExcerpt": "/kind bug The structured DRA allocator keyed its shared-counter caches (`availableCounters` / `consumedCounters`) by the resource pool **name** only. When two different drivers publish pools that share the same name on the same node (e.g. `driver-a/pool-1` and `driver-b/pool-1...",
    "linkedIssues": [
      {
        "number": 140434,
        "repo": "kubernetes/kubernetes",
        "url": "https://github.com/kubernetes/kubernetes/issues/140434",
        "title": "DRA structured allocator counter caches are keyed by pool name and collide across drivers"
      }
    ]
  },
  {
    "number": 34833,
    "repo": "backstage/backstage",
    "title": "fix(catalog-backend-module-github): log clear warning and abort on missing GitHub App installation",
    "url": "https://github.com/backstage/backstage/pull/34833",
    "state": "merged",
    "created_at": "2026-07-11",
    "updated_at": "2026-08-29",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "impact": "Handles missing GitHub App installations gracefully in catalog-backend-module-github.",
    "labels": [
      "area:documentation",
      "area:catalog",
      "size:medium",
      "waiting-for:merge"
    ],
    "additions": 253,
    "deletions": 5,
    "changedFiles": 4,
    "commits": 7,
    "mergedAt": "2026-08-29",
    "bodyExcerpt": "This resolves #32972. When the GitHub multi-org entity provider runs for an organization that has no GitHub App installation (e.g. the configured credentials belong to a user who is not an Organization Owner), `getCredentials` either throws a `NotFoundError` or returns no `hea...",
    "linkedIssues": [
      {
        "number": 32972,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/32972",
        "title": "Add a logged warning to GithubMultiorgEntityProvider that says when a Github App is not installed"
      }
    ]
  },
  {
    "number": 834,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(profile): strip raw userEmail from doubts/replies with public transforms",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/834",
    "state": "closed",
    "created_at": "2026-07-09",
    "updated_at": "2026-07-15",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "invalid"
    ],
    "additions": 40,
    "deletions": 18,
    "changedFiles": 6,
    "commits": 5,
    "bodyExcerpt": "Closes #795 The profile GET route returned raw values inside the nested and arrays. This PII can leak if responses are cached or logged. - Import and from - Map the returned doubts/replies through the same public transforms used by and This keeps the profile response consisten...",
    "linkedIssues": [
      {
        "number": 795,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/795",
        "title": "[Bug]: Profile GET Returns Raw userEmail from Doubts and Replies"
      }
    ]
  },
  {
    "number": 34811,
    "repo": "backstage/backstage",
    "title": "fix(techdocs): isolate DOMPurify instance to prevent hook pollution",
    "url": "https://github.com/backstage/backstage/pull/34811",
    "state": "merged",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-11",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "impact": "Isolates DOMPurify instances in TechDocs to prevent sanitizer hook pollution.",
    "labels": [
      "area:techdocs",
      "size:medium",
      "waiting-for:review"
    ],
    "additions": 76,
    "deletions": 9,
    "changedFiles": 3,
    "commits": 1,
    "mergedAt": "2026-07-11",
    "bodyExcerpt": "Fixes the TechDocs rendering opacity issue (#34037). Creates an isolated DOMPurify instance to prevent globally registered hooks (e.g. from Swagger UI) from leaking into TechDocs stylesheet sanitization. - Switch TechDocs HTML sanitization to use a fresh, isolated DOMPurify in...",
    "linkedIssues": [
      {
        "number": 34037,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/issues/34037",
        "title": "\ud83d\udc1b Bug Report: TechDocs page content is invisible after upgrading from 1.48.4 to 1.49.4 \u2014 Shadow DOM opacity remains 0"
      }
    ]
  },
  {
    "number": 921,
    "repo": "kubernetes-sigs/lws",
    "title": "keps: add KEP-894 LeaderWorkerSet topology-aware scheduling",
    "url": "https://github.com/kubernetes-sigs/lws/pull/921",
    "state": "closed",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-15",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "size/L",
      "needs-ok-to-test"
    ],
    "additions": 442,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "Add a provisional KEP design doc for topology-aware scheduling support in LeaderWorkerSet (issue #894). The KEP proposes: - Introducing a `schedulingConstraints` field in LeaderWorkerSetSpec. - Aligning LWS topology constraints with upstream Workload Aware Scheduling (WAS) bui..."
  },
  {
    "number": 833,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(backend): scope doubts GET likes/bookmarks to current page's doubt IDs",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/833",
    "state": "merged",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-09",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:clean",
      "type:bug"
    ],
    "additions": 169,
    "deletions": 8,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-07-09",
    "bodyExcerpt": "Fixes #794 \u2014 the doubts GET endpoint over-fetched the current user's likes and bookmarks. - Both the `likes` and `bookmarks` lookups in the GET handler were filtered only by `userEmail`, pulling **every** like/bookmark the user has ever made across the whole app. - They are no...",
    "linkedIssues": [
      {
        "number": 794,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/794",
        "title": "[Bug]: Doubts GET Fetches ALL User Likes/Bookmarks Globally"
      }
    ]
  },
  {
    "number": 832,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(backend): scope replies GET user-upvotes to this doubt's reply IDs",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/832",
    "state": "merged",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-09",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:clean",
      "type:bug"
    ],
    "additions": 132,
    "deletions": 5,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-07-09",
    "bodyExcerpt": "Fixes #793 \u2014 the replies GET endpoint over-fetched the current user's likes. - The `replyLikes` query now scopes to this doubt's replies via `and(eq(replyLikesTable.userEmail, email), inArray(replyLikesTable.replyId, replyIds))`, where `replyIds` are the IDs returned for the r...",
    "linkedIssues": [
      {
        "number": 793,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/793",
        "title": "[Bug]: Replies GET Fetches ALL User Upvotes Instead of Scoped"
      }
    ]
  },
  {
    "number": 831,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(security): add CSRF protection to unsubscribe route",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/831",
    "state": "merged",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-09",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "gssoc'26",
      "level:advanced",
      "quality:exceptional",
      "type:security"
    ],
    "additions": 190,
    "deletions": 18,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-07-09",
    "bodyExcerpt": "Fixes #786 \u2014 CSRF vulnerability in the unsubscribe route. - The GET handler now generates a cryptographically random one-time nonce (`crypto.randomBytes(32)`) and embeds it both as a hidden form field **and** in a short-lived, `HttpOnly`, `SameSite=Strict` cookie. - The POST h...",
    "linkedIssues": [
      {
        "number": 786,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/786",
        "title": "[Security]: CSRF vulnerability in unsubscribe route"
      }
    ]
  },
  {
    "number": 830,
    "repo": "knoxiboy/DoubtDesk",
    "title": "perf(middleware): cache onboarding DB check in short-lived HttpOnly cookie (#804)",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/830",
    "state": "merged",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-09",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:exceptional",
      "type:security"
    ],
    "additions": 147,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-07-09",
    "bodyExcerpt": "On every authenticated non-API page navigation, the middleware: 1. Called `auth()` to get the userId 2. Fell back to `clerkClient().users.getUser()` if email wasn't in session claims 3. **Always** queried the database to check `onboarded` status This added a full database roun...",
    "linkedIssues": [
      {
        "number": 804,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/804",
        "title": "[Performance]: Middleware Queries Database on Every Non-API Request"
      }
    ]
  },
  {
    "number": 829,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(moderation): validate action body fields with Zod (#797)",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/829",
    "state": "closed",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-09",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "invalid"
    ],
    "additions": 226,
    "deletions": 5,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "Adds strict Zod schema validation to `POST /api/admin/moderation/action` to prevent malformed or malicious inputs from reaching the database. - Added `moderationActionSchema` using `z.object()`: - `logId` \u2192 `z.number().int().positive()` \u2014 rejects strings, floats, negatives, an...",
    "linkedIssues": [
      {
        "number": 797,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/797",
        "title": "[Bug]: Admin Moderation Actions Don't Validate 'action' Against Enum"
      }
    ]
  },
  {
    "number": 828,
    "repo": "knoxiboy/DoubtDesk",
    "title": "security(video): move temp files out of public directory and require Supabase signed URLs",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/828",
    "state": "merged",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-09",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:exceptional",
      "type:security"
    ],
    "additions": 121,
    "deletions": 99,
    "changedFiles": 7,
    "commits": 5,
    "mergedAt": "2026-07-09",
    "bodyExcerpt": "- Move temp audio and video files out of `./public/` into OS tmp directory - Require Supabase Storage and return signed URLs instead of public paths - Update cleanup job to remove temp assets from `/tmp` only - Remove public/videos fallback path from video pipeline Prevents pa...",
    "linkedIssues": [
      {
        "number": 802,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/802",
        "title": "[Security]: Video Generation Writes to Public Directory \u2014 Path Traversal Risk"
      }
    ]
  },
  {
    "number": 819,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix: reset violationCount and clear block state on expiry in checkUserBlock",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/819",
    "state": "merged",
    "created_at": "2026-07-08",
    "updated_at": "2026-07-15",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:clean",
      "type:bug"
    ],
    "additions": 246,
    "deletions": 9,
    "changedFiles": 3,
    "commits": 3,
    "mergedAt": "2026-07-08",
    "bodyExcerpt": "Root Cause When a user's block period elapsed (blockedUntil was in the past), the block fields were never cleared. violationCount remained at >= 3, so the very next moderation flag would add another strike on top of the already-maxed count and instantly re-trigger a block \u2014 cr...",
    "linkedIssues": [
      {
        "number": 344,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/344",
        "title": "[Bug]: Flawed Strike System Causes Permanent Account Block Loop"
      }
    ]
  },
  {
    "number": 920,
    "repo": "kubernetes-sigs/lws",
    "title": "keps: add KEP-893 DisaggregatedSet CompositePodGroup integration",
    "url": "https://github.com/kubernetes-sigs/lws/pull/920",
    "state": "closed",
    "created_at": "2026-07-07",
    "updated_at": "2026-07-15",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "size/L",
      "ok-to-test"
    ],
    "additions": 344,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "**What this PR does** This PR adds a provisional KEP design doc for `DisaggregatedSet` integration with the upstream `CompositePodGroup` API. Ref: https://github.com/kubernetes-sigs/lws/issues/893"
  },
  {
    "number": 919,
    "repo": "kubernetes-sigs/lws",
    "title": "keps: add KEP-892 DisaggregatedSet topology-aware scheduling",
    "url": "https://github.com/kubernetes-sigs/lws/pull/919",
    "state": "closed",
    "created_at": "2026-07-07",
    "updated_at": "2026-07-15",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "size/L",
      "ok-to-test"
    ],
    "additions": 318,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "Add a provisional KEP design doc for topology-aware scheduling support in DisaggregatedSet (issue #892). The KEP proposes: - A `TopologyConstraint` struct with `Key` and `Strength` (Required/Preferred) - `topologyConstraints` field on `DisaggregatedSetSpec` (unit-level) and `D...",
    "linkedIssues": [
      {
        "number": 892,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/892",
        "title": "[DisaggregatedSet] Support topology-aware scheduling"
      }
    ]
  },
  {
    "number": 2299,
    "repo": "openshift/oc",
    "title": "feat(cli): add --external-certificate flag to oc create route edge/reencrypt",
    "url": "https://github.com/openshift/oc/pull/2299",
    "state": "closed",
    "created_at": "2026-07-06",
    "updated_at": "2026-07-22",
    "sig": "SIG CLI & Tools",
    "tech": "Go",
    "labels": [
      "needs-ok-to-test"
    ],
    "additions": 225,
    "deletions": 47,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "Adds support for `spec.tls.externalCertificate` (GA in OCP 4.19) to both `oc create route edge` and `oc create route reencrypt` commands via a new `--external-certificate` flag. Closes #2254 `oc create route edge` and `oc create route reencrypt` have no way to set `spec.tls.ex...",
    "linkedIssues": [
      {
        "number": 2254,
        "repo": "openshift/oc",
        "url": "https://github.com/openshift/oc/issues/2254",
        "title": "[Feature Request] Support creating Routes with external certificate ref in `oc create route`"
      }
    ]
  },
  {
    "number": 783,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix: reset violationCount and clear block state on expiry in checkUserBlock",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/783",
    "state": "closed",
    "created_at": "2026-07-06",
    "updated_at": "2026-07-08",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "invalid"
    ],
    "additions": 28,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "When a user's block period elapsed (`blockedUntil` was in the past), the block fields were never cleared. `violationCount` remained at `>= 3`, so the very next moderation flag would add another strike on top of the already-maxed count and instantly re-trigger a block \u2014 creatin...",
    "linkedIssues": [
      {
        "number": 344,
        "repo": "knoxiboy/DoubtDesk",
        "url": "https://github.com/knoxiboy/DoubtDesk/issues/344",
        "title": "[Bug]: Flawed Strike System Causes Permanent Account Block Loop"
      }
    ]
  },
  {
    "number": 11971,
    "repo": "SigNoz/signoz",
    "title": "Fix SQL injection vulnerabilities in alert history and query endpoints",
    "url": "https://github.com/SigNoz/signoz/pull/11971",
    "state": "closed",
    "created_at": "2026-07-03",
    "updated_at": "2026-07-21",
    "sig": "Observability & Data",
    "tech": "TypeScript / Go",
    "additions": 199,
    "deletions": 37,
    "changedFiles": 4,
    "commits": 1,
    "bodyExcerpt": "Resolves vulnerability issue #11747 by validating ruleID UUIDs in handlers, parameterizing ClickHouse queries, and validating input parameters."
  },
  {
    "number": 914,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: migrate deprecated commonLabels to labels for kustomize v5",
    "url": "https://github.com/kubernetes-sigs/lws/pull/914",
    "state": "closed",
    "created_at": "2026-07-03",
    "updated_at": "2026-07-21",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "size/XS",
      "ok-to-test"
    ],
    "additions": 5,
    "deletions": 3,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "This PR resolves the kustomize v5 deprecation warning for `config/default/kustomization.yaml` (issue #866). - Replaces the deprecated `commonLabels` field with the kustomize v5 `labels` syntax using `includeSelectors: true`. This preserves the existing behaviour of injecting t...",
    "linkedIssues": [
      {
        "number": 866,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/866",
        "title": "config/default: migrate deprecated commonLabels to labels (kustomize v5)"
      }
    ]
  },
  {
    "number": 913,
    "repo": "kubernetes-sigs/lws",
    "title": "webhook: reject LeaderWorkerSet replicas outside [0, 1000000] range",
    "url": "https://github.com/kubernetes-sigs/lws/pull/913",
    "state": "merged",
    "created_at": "2026-07-03",
    "updated_at": "2026-07-07",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "impact": "Enforces [0, 1000000] replica bounds in admission webhooks to prevent overflow.",
    "labels": [
      "lgtm",
      "size/M",
      "approved",
      "ok-to-test"
    ],
    "additions": 48,
    "deletions": 11,
    "changedFiles": 8,
    "commits": 1,
    "mergedAt": "2026-07-07",
    "release": "v0.10.0",
    "bodyExcerpt": "LeaderWorkerSet currently accepts any `int32` value for `spec.replicas`, including negative numbers and astronomically large values. A replica count of `math.MaxInt32` (2,147,483,647) causes the controller to compute pod counts that overflow and crash the reconcile loop \u2014 this...",
    "linkedIssues": [
      {
        "number": 908,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/908",
        "title": "Reject negative and huge number of replicas in LeaderWorkerSet"
      }
    ]
  },
  {
    "number": 912,
    "repo": "kubernetes-sigs/lws",
    "title": "webhook: reject maxSurge=0+maxUnavailable=0 in DisaggregatedSet",
    "url": "https://github.com/kubernetes-sigs/lws/pull/912",
    "state": "merged",
    "created_at": "2026-07-03",
    "updated_at": "2026-07-16",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "impact": "Rejects conflicting maxSurge=0 and maxUnavailable=0 rollout configurations in DisaggregatedSet.",
    "labels": [
      "size/L",
      "lgtm",
      "approved",
      "ok-to-test"
    ],
    "additions": 244,
    "deletions": 13,
    "changedFiles": 4,
    "commits": 1,
    "mergedAt": "2026-07-16",
    "release": "v0.10.0",
    "bodyExcerpt": "Fixes #869. The LWS validating webhook already enforces that `maxSurge=0 + maxUnavailable=0` is rejected when `replicas > 0`. The DisaggregatedSet validating webhook was missing the same check, so a DisaggregatedSet with this combination was admitted; the controller then tried...",
    "linkedIssues": [
      {
        "number": 869,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/869",
        "title": "DisaggregatedSet webhook does not reject maxSurge=0 + maxUnavailable=0, causing infinite reconcile loop"
      }
    ]
  },
  {
    "number": 911,
    "repo": "kubernetes-sigs/lws",
    "title": "docs: fix DisaggregatedSet nits from #811 review",
    "url": "https://github.com/kubernetes-sigs/lws/pull/911",
    "state": "merged",
    "created_at": "2026-07-03",
    "updated_at": "2026-07-06",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "lgtm",
      "size/S",
      "approved",
      "ok-to-test"
    ],
    "additions": 9,
    "deletions": 11,
    "changedFiles": 2,
    "commits": 1,
    "mergedAt": "2026-07-06",
    "release": "v0.10.0",
    "bodyExcerpt": "Follow-up to #811, addressing the nit-picking comments left by @hasB4K during the review. cc @hasB4K @yankay"
  },
  {
    "number": 32278,
    "repo": "helm/helm",
    "title": "fix(lint): validate kubernetes resource names for chart names",
    "url": "https://github.com/helm/helm/pull/32278",
    "state": "closed",
    "created_at": "2026-06-30",
    "updated_at": "2026-11-23",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Go",
    "labels": [
      "size/M",
      "v4.x",
      "Stale"
    ],
    "additions": 32,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 2,
    "bodyExcerpt": "This PR improves `helm lint` validation for chart names to ensure they comply with Kubernetes metadata naming restrictions, preventing issues where charts are named with uppercase letters, underscores, etc. It achieves this by calling `chartutil.ValidateMetadataName`.",
    "linkedIssues": [
      {
        "number": 10537,
        "repo": "helm/helm",
        "url": "https://github.com/helm/helm/issues/10537",
        "title": "helm lint misses bad chart names"
      }
    ]
  },
  {
    "number": 11870,
    "repo": "SigNoz/signoz",
    "title": "fix(SpanLogs): convert ms to seconds before prepareQueryRangePayloadV5 fixes #11843",
    "url": "https://github.com/SigNoz/signoz/pull/11870",
    "state": "open",
    "created_at": "2026-06-26",
    "updated_at": "2026-08-11",
    "sig": "Observability & Data",
    "tech": "TypeScript / Go",
    "additions": 8,
    "deletions": 4,
    "changedFiles": 1,
    "commits": 6,
    "bodyExcerpt": "The **Related Logs** tab in the Span Details drawer was always empty for every span, even when the same logs were queryable in Logs Explorer by `trace_id` / `span_id`. `getSpanLogsQueryPayload` received `startTime`/`endTime` in **milliseconds** from `SpanRelatedSignals.tsx` (w...",
    "linkedIssues": [
      {
        "number": 11843,
        "repo": "SigNoz/signoz",
        "url": "https://github.com/SigNoz/signoz/issues/11843",
        "title": "Span \"Related logs\" tab always empty \u2014 span-logs query sends time window in microseconds (ms passed to a seconds-contract payload builder)"
      }
    ]
  },
  {
    "number": 11863,
    "repo": "SigNoz/signoz",
    "title": "fix(ui): add padding to prevent pagination overlap in Metrics Explorer",
    "url": "https://github.com/SigNoz/signoz/pull/11863",
    "state": "closed",
    "created_at": "2026-06-26",
    "updated_at": "2026-06-26",
    "sig": "Observability & Data",
    "tech": "TypeScript / Go",
    "additions": 2,
    "deletions": 0,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "Adds `padding-bottom: 80px` to `.metrics-table-container` in order to prevent the fixed pagination bar at the bottom of the page from overlapping and hiding the last entry in the list view table.",
    "linkedIssues": [
      {
        "number": 11807,
        "repo": "SigNoz/signoz",
        "url": "https://github.com/SigNoz/signoz/issues/11807",
        "title": "[UI]: Pagination UI in Metrics Explorer Hides The Last Entry"
      }
    ]
  },
  {
    "number": 901,
    "repo": "kubernetes-sigs/lws",
    "title": "docs(site): add DisaggregatedSet documentation",
    "url": "https://github.com/kubernetes-sigs/lws/pull/901",
    "state": "closed",
    "created_at": "2026-06-25",
    "updated_at": "2026-06-30",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "size/L",
      "ok-to-test"
    ],
    "additions": 449,
    "deletions": 1,
    "changedFiles": 6,
    "commits": 1,
    "bodyExcerpt": "Closes #806. Adds first-party website documentation for the `DisaggregatedSet` API (`disaggregatedset.x-k8s.io/v1`), which is bundled with the LWS controller manager from v0.9.0 onwards. Users evaluating disaggregated inference (e.g. prefill/decode splits with vLLM, SGLang, or...",
    "linkedIssues": [
      {
        "number": 806,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/issues/806",
        "title": "Document DisaggregatedSet on the project website (site/)"
      }
    ]
  },
  {
    "number": 5793,
    "repo": "kubernetes-sigs/kubebuilder",
    "title": "fix(tutorial): correct nil StartTime comparator in CronJob history pruning",
    "url": "https://github.com/kubernetes-sigs/kubebuilder/pull/5793",
    "state": "closed",
    "created_at": "2026-06-24",
    "updated_at": "2026-06-28",
    "sig": "API Machinery",
    "tech": "Go",
    "labels": [
      "size/L",
      "needs-ok-to-test"
    ],
    "additions": 194,
    "deletions": 36,
    "changedFiles": 4,
    "commits": 1,
    "bodyExcerpt": "Fixes #5740. PR #5265 replaced `sort.Slice` with `slices.SortStableFunc` in the CronJob tutorial controller but introduced an inconsistent comparator that violates the antisymmetry contract required by the `slices` package: The `cmp(non-nil, nil)` case fell through to `aStartT...",
    "linkedIssues": [
      {
        "number": 5740,
        "repo": "kubernetes-sigs/kubebuilder",
        "url": "https://github.com/kubernetes-sigs/kubebuilder/issues/5740",
        "title": "(tutorial) CronJob sample: inconsistent nil StartTime comparator after sort \u2192 slices migration"
      }
    ]
  },
  {
    "number": 34666,
    "repo": "backstage/backstage",
    "title": "fix(techdocs): isolate DOMPurify instance to prevent hook pollution",
    "url": "https://github.com/backstage/backstage/pull/34666",
    "state": "closed",
    "created_at": "2026-06-20",
    "updated_at": "2026-07-08",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "area:techdocs",
      "size:medium",
      "waiting-for:review"
    ],
    "additions": 61,
    "deletions": 9,
    "changedFiles": 3,
    "commits": 4,
    "bodyExcerpt": "Fixes the TechDocs rendering opacity issue (#34037). Creates an isolated DOMPurify instance to prevent globally registered hooks (e.g. from Swagger UI) from leaking into TechDocs stylesheet sanitization."
  },
  {
    "number": 7323,
    "repo": "expressjs/express",
    "title": "fix(response): throw TypeError on invalid redirect url/status",
    "url": "https://github.com/expressjs/express/pull/7323",
    "state": "closed",
    "created_at": "2026-06-20",
    "updated_at": "2026-06-20",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "labels": [
      "duplicate"
    ],
    "additions": 70,
    "deletions": 7,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "Fixes #6941. When `res.redirect(undefined)` is called, it previously logged a deprecation warning and then proceeded to send an invalid `Location: undefined` header. This commit changes the behavior to throw a `TypeError` immediately if the url is undefined, null, or not a str...",
    "linkedIssues": [
      {
        "number": 6941,
        "repo": "expressjs/express",
        "url": "https://github.com/expressjs/express/issues/6941",
        "title": "res.redirect(undefined) sends invalid Location: undefined header"
      }
    ]
  },
  {
    "number": 11337,
    "repo": "excalidraw/excalidraw",
    "title": "fix: show visual error feedback for invalid hex color input",
    "url": "https://github.com/excalidraw/excalidraw/pull/11337",
    "state": "closed",
    "created_at": "2026-05-15",
    "updated_at": "2026-10-03",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript",
    "additions": 48,
    "deletions": 4,
    "changedFiles": 3,
    "commits": 1,
    "bodyExcerpt": "Closes #9527. Currently, when a user types an invalid hex color (e.g. `zzzzzz`, `12345`, `blue`) into the color picker input, the input is silently ignored with no feedback. This is confusing \u2014 users don't know why their color didn't apply. - Added a local `isInvalid` state th...",
    "linkedIssues": [
      {
        "number": 9527,
        "repo": "excalidraw/excalidraw",
        "url": "https://github.com/excalidraw/excalidraw/issues/9527",
        "title": "Improve Feedback: Display Error Message for Invalid Hexadecimal Color Codes"
      }
    ]
  },
  {
    "number": 11336,
    "repo": "excalidraw/excalidraw",
    "title": "feat: add persistent laser pointer mode (#9884)",
    "url": "https://github.com/excalidraw/excalidraw/pull/11336",
    "state": "closed",
    "created_at": "2026-05-15",
    "updated_at": "2026-08-02",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript",
    "additions": 79,
    "deletions": 1,
    "changedFiles": 8,
    "commits": 2,
    "bodyExcerpt": "Resolves #9884. This PR introduces a persistent laser pointer mode similar to the iPad laser pointer. When the laser tool is active, users can toggle a button to make the laser trail persistent (preventing it from decaying). The trail will remain visible until the mode is togg...",
    "linkedIssues": [
      {
        "number": 9884,
        "repo": "excalidraw/excalidraw",
        "url": "https://github.com/excalidraw/excalidraw/issues/9884",
        "title": "Feature Request: Option to make laser drawings persistent (like iPad laser)"
      }
    ]
  },
  {
    "number": 15355,
    "repo": "medusajs/medusa",
    "title": "fix(currencies): add GMD to supported currencies",
    "url": "https://github.com/medusajs/medusa/pull/15355",
    "state": "closed",
    "created_at": "2026-05-10",
    "updated_at": "2026-05-11",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript",
    "labels": [
      "type: feature",
      "initial-approval"
    ],
    "additions": 21,
    "deletions": 0,
    "changedFiles": 3,
    "commits": 4,
    "bodyExcerpt": "Added the missing `GMD` (Gambian Dalasi, ISO 4217) currency entry to the two hardcoded currency dictionaries used by the Medusa admin dashboard: - `packages/core/utils/src/defaults/currencies.ts` (`@medusajs/utils`) - `packages/admin/dashboard/src/lib/data/currencies.ts` (`@me...",
    "linkedIssues": [
      {
        "number": 15265,
        "repo": "medusajs/medusa",
        "url": "https://github.com/medusajs/medusa/issues/15265",
        "title": "[Bug]: GMD (Gambian Dalasi) missing from default currency list \u2014 admin region-create page crashes"
      }
    ]
  },
  {
    "number": 1885,
    "repo": "node-fetch/node-fetch",
    "title": "fix(response): throw RangeError/TypeError for invalid status per Fetch spec",
    "url": "https://github.com/node-fetch/node-fetch/pull/1885",
    "state": "closed",
    "created_at": "2026-05-10",
    "updated_at": "2026-07-06",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript / Node.js",
    "additions": 36,
    "deletions": 0,
    "changedFiles": 2,
    "commits": 1,
    "bodyExcerpt": "Added spec-compliant validation to the `Response` constructor for invalid `status` values, per the [Fetch specification](https://fetch.spec.whatwg.org/#dom-response). Fixes #1685. The `Response` constructor silently accepted any status code (including `0`, `199`, `600+`) and a...",
    "linkedIssues": [
      {
        "number": 1685,
        "repo": "node-fetch/node-fetch",
        "url": "https://github.com/node-fetch/node-fetch/issues/1685",
        "title": "When initializing a response it should throw if status is not in the range 200 to 599"
      }
    ]
  },
  {
    "number": 1657,
    "repo": "meta/stylex",
    "title": "fix: use correct export syntax for default export in babel-plugin types",
    "url": "https://github.com/meta/stylex/pull/1657",
    "state": "closed",
    "created_at": "2026-05-10",
    "updated_at": "2026-06-26",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript",
    "labels": [
      "CLA Signed"
    ],
    "additions": 1,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 3,
    "bodyExcerpt": "Fixes TS type error in babel-plugin types"
  },
  {
    "number": 15206,
    "repo": "medusajs/medusa",
    "title": "fix(admin): add copy action to original translation values",
    "url": "https://github.com/medusajs/medusa/pull/15206",
    "state": "closed",
    "created_at": "2026-04-27",
    "updated_at": "2026-04-28",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript",
    "labels": [
      "requires-more"
    ],
    "additions": 11,
    "deletions": 4,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "--- > [!NOTE] > **Low Risk** > Low risk UI-only change that adds a conditional `Copy` control next to displayed original translation content. No API, persistence, or business-logic behavior is modified. > > **Overview** > Adds a copy-to-clipboard affordance to the **Original**...",
    "linkedIssues": [
      {
        "number": 14942,
        "repo": "medusajs/medusa",
        "url": "https://github.com/medusajs/medusa/issues/14942",
        "title": "[Bug]: Admin Translations - add copy action for \u201cOriginal\u201d values in `/settings/translations/edit`"
      }
    ]
  },
  {
    "number": 10999,
    "repo": "SigNoz/signoz",
    "title": "fix(frontend): open trace details in new tab from funnel results",
    "url": "https://github.com/SigNoz/signoz/pull/10999",
    "state": "merged",
    "created_at": "2026-04-18",
    "updated_at": "2026-05-06",
    "sig": "Observability & Data",
    "tech": "TypeScript / Go",
    "impact": "Opens trace details in a new tab from SigNoz funnel query results.",
    "labels": [
      "frontend",
      "safe-to-test",
      "trace funnels"
    ],
    "additions": 6,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 3,
    "mergedAt": "2026-05-06",
    "bodyExcerpt": "Opens trace details in a new tab from funnel results table. Closes #9369",
    "linkedIssues": [
      {
        "number": 9369,
        "repo": "SigNoz/signoz",
        "url": "https://github.com/SigNoz/signoz/issues/9369",
        "title": "Trace Funnels: Clicking a trace in results table should open details in a new tab"
      }
    ]
  },
  {
    "number": 10239,
    "repo": "onyx-dot-app/onyx",
    "title": "fix: resolve unclickable citations during streaming",
    "url": "https://github.com/onyx-dot-app/onyx/pull/10239",
    "state": "open",
    "created_at": "2026-04-15",
    "updated_at": "2026-07-24",
    "sig": "Ecosystem & Web",
    "tech": "TypeScript",
    "additions": 48,
    "deletions": 12,
    "changedFiles": 2,
    "commits": 5,
    "bodyExcerpt": "Resolves #5745. During message streaming, the frontend rapidly re-renders components. Standard `onClick` handlers often fail because the component may unmount/remount between `mousedown` and `mouseup`. This PR implements eager `onPointerDown` handlers for citations and links t...",
    "linkedIssues": [
      {
        "number": 5745,
        "repo": "onyx-dot-app/onyx",
        "url": "https://github.com/onyx-dot-app/onyx/issues/5745",
        "title": "Fix clicking of citations during answer stream"
      }
    ]
  },
  {
    "number": 32048,
    "repo": "helm/helm",
    "title": "fix(pull): honor --debug flag in helm pull command",
    "url": "https://github.com/helm/helm/pull/32048",
    "state": "closed",
    "created_at": "2026-04-14",
    "updated_at": "2026-10-20",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Go / Helm",
    "labels": [
      "size/XS",
      "v4.x",
      "Stale"
    ],
    "additions": 6,
    "deletions": 2,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "What changed: Added slog.Debug calls to pkg/getter/httpgetter.go to log the HTTP request URL before fetching, and the status/response URL after the fetch completes. Why: Currently, when a user passes --debug to helm pull, they see no HTTP output because the HTTPGetter download...",
    "linkedIssues": [
      {
        "number": 31098,
        "repo": "helm/helm",
        "url": "https://github.com/helm/helm/issues/31098",
        "title": "--debug flag is ignored on helm pull"
      }
    ]
  },
  {
    "number": 8509,
    "repo": "prometheus-operator/prometheus-operator",
    "title": "feat: Add kal maxlength and maxitems validation to all remaining CRD fields",
    "url": "https://github.com/prometheus-operator/prometheus-operator/pull/8509",
    "state": "open",
    "created_at": "2026-04-12",
    "updated_at": "2026-09-01",
    "sig": "Cluster Lifecycle & Infra",
    "tech": "Go",
    "labels": [
      "stale",
      "size/XL"
    ],
    "additions": 872,
    "deletions": 0,
    "changedFiles": 13,
    "commits": 1,
    "bodyExcerpt": "This PR continues the work initiated in #7895 to enable the `kube-api-linter` (KAL) `maxlength` linter for the Prometheus Operator CRDs, successfully closing #8133. Since manually determining exact limits for hundreds of generic string/array/map fields is challenging and risks..."
  },
  {
    "number": 2964,
    "repo": "kubernetes-sigs/karpenter",
    "title": "fix: accumulate podCount correctly in LogValues reducer",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/2964",
    "state": "closed",
    "created_at": "2026-04-12",
    "updated_at": "2026-04-20",
    "sig": "SIG Autoscaling",
    "tech": "Go",
    "labels": [
      "size/XS",
      "needs-ok-to-test"
    ],
    "additions": 1,
    "deletions": 1,
    "changedFiles": 1,
    "commits": 1,
    "bodyExcerpt": "Fixes #2888. In `pkg/controllers/disruption/types.go`, `LogValues()` computes the `podCount` for disrupted candidates using a `lo.Reduce` closure. Previously, the accumulator `_ int` was ignored and overwritten on each iteration, causing multi-node consolidations to only repor...",
    "linkedIssues": [
      {
        "number": 2888,
        "repo": "kubernetes-sigs/karpenter",
        "url": "https://github.com/kubernetes-sigs/karpenter/issues/2888",
        "title": "lo.Reduce in Command.LogValues discards accumulator, reports last candidate's pod count instead of total"
      }
    ]
  },
  {
    "number": 811,
    "repo": "kubernetes-sigs/lws",
    "title": "docs: add DisaggregatedSet documentation",
    "url": "https://github.com/kubernetes-sigs/lws/pull/811",
    "state": "merged",
    "created_at": "2026-04-12",
    "updated_at": "2026-07-02",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Docs",
    "labels": [
      "size/XL",
      "lgtm",
      "approved",
      "ok-to-test"
    ],
    "additions": 686,
    "deletions": 4,
    "changedFiles": 8,
    "commits": 3,
    "mergedAt": "2026-07-02",
    "release": "v0.10.0",
    "bodyExcerpt": "Adds user-facing documentation for `DisaggregatedSet` on the project website (`site/content/en/docs/`), as requested in #806."
  }
];

export const ALL_ISSUES: UpstreamIssue[] = [
  {
    "number": 1493,
    "repo": "kubernetes-sigs/lws",
    "title": "\u2728 Add spec.suspend to LeaderWorkerSet and DisaggregatedSet",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1493",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/feature"
    ]
  },
  {
    "number": 1491,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b Nil pointer panics when subGroupPolicy.subGroupSize is nil in controllers",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1491",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1492,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1492",
        "state": "open",
        "title": "fix: guard nil SubGroupPolicy.SubGroupSize in controllers"
      }
    ]
  },
  {
    "number": 1489,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b Config validation reports wrong field path and pointer address for schedulerProvider",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1489",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1490,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1490",
        "state": "open",
        "title": "fix: use full field path and string value in schedulerProvider validation"
      }
    ]
  },
  {
    "number": 1486,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b NewRevision sets empty OwnerReference.Kind when lws.Kind is unset",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1486",
    "state": "closed",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1487,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1487",
        "state": "merged",
        "title": "fix: set LeaderWorkerSet Kind in NewRevision OwnerReference"
      }
    ]
  },
  {
    "number": 1484,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b Nil pointer panic in StatefulsetReady when Spec.Replicas is nil",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1484",
    "state": "closed",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1485,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1485",
        "state": "merged",
        "title": "fix: guard nil Spec.Replicas in StatefulsetReady"
      }
    ]
  },
  {
    "number": 1482,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b Reconcile uses stale LeaderWorkerSet after pruning group restart counts",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1482",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1483,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1483",
        "state": "open",
        "title": "fix: refresh LeaderWorkerSet after pruning restart count annotations"
      }
    ]
  },
  {
    "number": 21094,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 cleanup: remove deprecated visibility emptyDir volume and LWS QueueLabel backfill",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/21094",
    "state": "closed",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-27",
    "sig": "SIG Scheduling",
    "comments": 1,
    "labels": [
      "kind/cleanup"
    ],
    "linkedPrs": [
      {
        "number": 21095,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/21095",
        "state": "open",
        "title": "cleanup: remove deprecated visibility emptyDir volume and LWS QueueLabel backfill"
      }
    ]
  },
  {
    "number": 21093,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2728 kueueviz: add Topology and AdmissionCheck views and expose scheduling details",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/21093",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-13",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/feature"
    ],
    "linkedPrs": [
      {
        "number": 21096,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/21096",
        "state": "open",
        "title": "kueueviz: add Topology, AdmissionCheck, and scheduling details views"
      }
    ]
  },
  {
    "number": 21092,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b Ray elastic scheduling gate (fix/ray-elastic-scheduling-gate)",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/21092",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-13",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 21097,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/21097",
        "state": "open",
        "title": "ray: inject and validate ElasticJobSchedulingGate in RayJob and RayService webhooks"
      }
    ]
  },
  {
    "number": 21091,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b \ud83d\udc1b MultiKueue: ResourceSlice checks fail for DRA partitionable counters and consumable capacity on manager cluster",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/21091",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-13",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 21098,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/21098",
        "state": "open",
        "title": "dra: reject MultiKueue workloads using counter or capacity quota"
      }
    ]
  },
  {
    "number": 7464,
    "repo": "mindersec/minder",
    "title": "jq evaluator fails on nested numbers in maps and slices",
    "url": "https://github.com/mindersec/minder/issues/7464",
    "state": "closed",
    "created_at": "2026-12-12",
    "updated_at": "2026-12-12",
    "sig": "CNCF & OpenSSF",
    "comments": 1,
    "labels": [
      "bug"
    ],
    "linkedPrs": [
      {
        "number": 7465,
        "repo": "mindersec/minder",
        "url": "https://github.com/mindersec/minder/pull/7465",
        "state": "merged",
        "title": "fix(eval): normalize nested numbers in JQ evaluator"
      }
    ]
  },
  {
    "number": 20952,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b  MultiKueue: implement ResetLocalStatus for remaining job adapters",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/20952",
    "state": "open",
    "created_at": "2026-12-10",
    "updated_at": "2026-12-10",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 20953,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/20953",
        "state": "open",
        "title": "MultiKueue: implement ResetLocalStatus for remaining batch/ML adapters"
      }
    ]
  },
  {
    "number": 20751,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 test: remove remaining redundant SetFeatureGateDuringTest(..., true) calls for default-enabled gates",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/20751",
    "state": "closed",
    "created_at": "2026-12-08",
    "updated_at": "2026-12-10",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/cleanup"
    ],
    "linkedPrs": [
      {
        "number": 20752,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/20752",
        "state": "merged",
        "title": "test: remove redundant SetFeatureGateDuringTest calls for default-true gates"
      }
    ]
  },
  {
    "number": 20750,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2728 kueuectl: add shell completion for --output flag",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/20750",
    "state": "closed",
    "created_at": "2026-12-08",
    "updated_at": "2026-12-10",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/feature"
    ],
    "linkedPrs": [
      {
        "number": 20753,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/20753",
        "state": "merged",
        "title": "kueuectl: add shell completion for --output flag"
      }
    ]
  },
  {
    "number": 1436,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b Nil pointer panics when leaderWorkerTemplate.size is nil in controllers",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1436",
    "state": "closed",
    "created_at": "2026-12-08",
    "updated_at": "2026-12-22",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1437,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1437",
        "state": "merged",
        "title": "fix: guard nil LeaderWorkerTemplate.Size dereferences in controllers"
      }
    ]
  },
  {
    "number": 1434,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b Nil pointer panics when rollingUpdateConfiguration or partition is omitted",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1434",
    "state": "closed",
    "created_at": "2026-12-08",
    "updated_at": "2026-12-22",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1435,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1435",
        "state": "merged",
        "title": "fix: guard nil rollingUpdateConfiguration and partition in controllers and webhook"
      }
    ]
  },
  {
    "number": 20625,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b  kueuectl create resourceflavor: parseToleration accepts \"=\" and \":\" specs with empty key",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/20625",
    "state": "closed",
    "created_at": "2026-12-07",
    "updated_at": "2026-12-08",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 20629,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/20629",
        "state": "merged",
        "title": "kueuectl: reject empty-key tolerations with '=' or missing effect"
      }
    ]
  },
  {
    "number": 20623,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b kueuectl list workload: wrong slice capacity in filterList and broken --for unexpected type handling",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/20623",
    "state": "closed",
    "created_at": "2026-12-07",
    "updated_at": "2026-12-08",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 20624,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/20624",
        "state": "merged",
        "title": "kueuectl: fix filterList capacity and --for type error handling in list workload"
      }
    ]
  },
  {
    "number": 20049,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2728 kueuectl: add --cohort filter flag for list clusterqueue",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/20049",
    "state": "closed",
    "created_at": "2026-11-30",
    "updated_at": "2026-12-02",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/feature"
    ],
    "linkedPrs": [
      {
        "number": 20048,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/20048",
        "state": "merged",
        "title": "kueuectl: add --cohort filter flag for list clusterqueue"
      }
    ]
  },
  {
    "number": 20046,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 kueuectl, pkg/workload: clean up completion loop variable names and truncated comment",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/20046",
    "state": "closed",
    "created_at": "2026-11-30",
    "updated_at": "2026-11-30",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/cleanup"
    ],
    "linkedPrs": [
      {
        "number": 20047,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/20047",
        "state": "merged",
        "title": "kueuectl, pkg/workload: clean up completion loop variables and truncated comment"
      }
    ]
  },
  {
    "number": 20042,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udcd6 site: add missing partial-preemption and scheduling-assignment-planner annotations to reference table",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/20042",
    "state": "closed",
    "created_at": "2026-11-30",
    "updated_at": "2026-12-02",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/documentation"
    ],
    "linkedPrs": [
      {
        "number": 20043,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/20043",
        "state": "merged",
        "title": "site: add missing partial-preemption and scheduling-assignment-planner annotations"
      }
    ]
  },
  {
    "number": 1389,
    "repo": "kubernetes-sigs/lws",
    "title": "\u2728 kueuectl: add --cohort filter flag for list clusterqueue",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1389",
    "state": "open",
    "created_at": "2026-11-30",
    "updated_at": "2026-11-30",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 1,
    "labels": [
      "kind/feature"
    ]
  },
  {
    "number": 19942,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b kueuectl: validate resource/name format in decodeResourceTypeName and align --for error message",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19942",
    "state": "closed",
    "created_at": "2026-11-28",
    "updated_at": "2026-11-30",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 19943,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/19943",
        "state": "merged",
        "title": "kueuectl: validate resource/name format in decodeResourceTypeName and align --for error message"
      }
    ]
  },
  {
    "number": 19905,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udcd6 Self-nominate Dasmat13 as kueuectl reviewer",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19905",
    "state": "open",
    "created_at": "2026-11-27",
    "updated_at": "2026-11-27",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/documentation"
    ],
    "linkedPrs": [
      {
        "number": 19906,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/19906",
        "state": "open",
        "title": "Self-nominate Dasmat13 as kueuectl reviewer"
      }
    ]
  },
  {
    "number": 19902,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 kueuectl: align resume and stop output for LocalQueue and ClusterQueue",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19902",
    "state": "open",
    "created_at": "2026-11-27",
    "updated_at": "2026-12-12",
    "sig": "SIG Scheduling",
    "comments": 1,
    "labels": [
      "kind/cleanup"
    ]
  },
  {
    "number": 19884,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b kubeflowjob: guard against nil JobStatus in IsActive and PodsReady",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19884",
    "state": "closed",
    "created_at": "2026-11-27",
    "updated_at": "2026-12-09",
    "sig": "SIG Scheduling",
    "comments": 2,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 19885,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/19885",
        "state": "closed",
        "title": "kubeflowjob: guard against nil JobStatus in IsActive and PodsReady"
      }
    ]
  },
  {
    "number": 19847,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b kueuectl: sort delete confirmation output and eliminate extra newlines",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19847",
    "state": "closed",
    "created_at": "2026-11-27",
    "updated_at": "2026-11-28",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 19848,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/19848",
        "state": "merged",
        "title": "kueuectl: keep input order in delete workload confirmation and remove extra blank lines"
      }
    ]
  },
  {
    "number": 19303,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2728 kueuectl: add shell completion for enum flags and cohort/flavor resources",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19303",
    "state": "closed",
    "created_at": "2026-11-22",
    "updated_at": "2026-11-27",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/feature"
    ],
    "linkedPrs": [
      {
        "number": 19304,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/19304",
        "state": "merged",
        "title": "kueuectl: add flag completion for dry-run, list filters and create clusterqueue"
      }
    ]
  },
  {
    "number": 19279,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 kueuectl: clean up redundant args handling and align active filter validation",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19279",
    "state": "closed",
    "created_at": "2026-11-21",
    "updated_at": "2026-11-22",
    "sig": "SIG Scheduling",
    "comments": 1,
    "labels": [
      "kind/cleanup"
    ]
  },
  {
    "number": 19277,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udcd6 docs: document missing annotations in labels_and_annotations.yaml reference",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19277",
    "state": "closed",
    "created_at": "2026-11-21",
    "updated_at": "2026-11-23",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/documentation"
    ],
    "linkedPrs": [
      {
        "number": 19278,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/19278",
        "state": "merged",
        "title": "docs: document missing annotations in labels_and_annotations.yaml reference"
      }
    ]
  },
  {
    "number": 19274,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2728 kueuectl: add remaining core Kueue CRDs to pass-through commands",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/19274",
    "state": "closed",
    "created_at": "2026-11-21",
    "updated_at": "2026-11-27",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/feature"
    ],
    "linkedPrs": [
      {
        "number": 19276,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/19276",
        "state": "merged",
        "title": "kueuectl: add remaining core Kueue CRDs to pass-through commands"
      }
    ]
  },
  {
    "number": 1317,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b  Potential nil pointer and nil map panics across controllers and scheduler providers",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1317",
    "state": "closed",
    "created_at": "2026-11-07",
    "updated_at": "2026-11-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 2,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1318,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1318",
        "state": "closed",
        "title": "fix: prevent nil pointer and nil map panics across controllers and providers"
      }
    ]
  },
  {
    "number": 18385,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 kueuectl: move user-specified resources regex to package level",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/18385",
    "state": "closed",
    "created_at": "2026-11-05",
    "updated_at": "2026-11-05",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/cleanup",
      "sig/scheduling"
    ],
    "linkedPrs": [
      {
        "number": 18386,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/18386",
        "state": "merged",
        "title": "kueuectl: move user specified resources regex to package level"
      }
    ]
  },
  {
    "number": 1302,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b Panic in LeaderWorkerSet reconciler when subGroupPolicyType is omitted",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1302",
    "state": "closed",
    "created_at": "2026-11-05",
    "updated_at": "2026-11-09",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1303,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1303",
        "state": "merged",
        "title": "fix: prevent nil pointer panic when subGroupPolicyType is omitted"
      }
    ]
  },
  {
    "number": 18317,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 Add GinkgoHelper to SparkApplication and Kubeflow test helpers",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/18317",
    "state": "closed",
    "created_at": "2026-11-04",
    "updated_at": "2026-11-04",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/cleanup",
      "sig/scheduling"
    ],
    "linkedPrs": [
      {
        "number": 18318,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/18318",
        "state": "merged",
        "title": "test: add GinkgoHelper to SparkApplication and Kubeflow test helpers"
      }
    ]
  },
  {
    "number": 18312,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udcd6 Missing annotations and labels in labels_and_annotations reference table Template: DOCUMENTATION.md",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/18312",
    "state": "closed",
    "created_at": "2026-11-04",
    "updated_at": "2026-11-07",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/documentation"
    ],
    "linkedPrs": [
      {
        "number": 18313,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/18313",
        "state": "merged",
        "title": "doc: add missing annotations and labels to reference table"
      }
    ]
  },
  {
    "number": 1297,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83d\udc1b DisaggregatedSet: errReplicaGroupsPending during updateStatus causes error backoff instead of 1s requeue",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1297",
    "state": "closed",
    "created_at": "2026-11-04",
    "updated_at": "2026-11-05",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1298,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1298",
        "state": "merged",
        "title": "fix(disaggregatedset): requeue when replica groups are pending during updateStatus"
      }
    ]
  },
  {
    "number": 1270,
    "repo": "kubernetes-sigs/lws",
    "title": "\ud83e\uddf9 Add emojis to GitHub issue templates",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1270",
    "state": "closed",
    "created_at": "2026-10-31",
    "updated_at": "2026-11-01",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/cleanup"
    ],
    "linkedPrs": [
      {
        "number": 1271,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1271",
        "state": "merged",
        "title": "chore: add emojis to issue templates"
      }
    ]
  },
  {
    "number": 1268,
    "repo": "kubernetes-sigs/lws",
    "title": "DisaggregatedSet controller reconciles deleting sets and spams events on terminating child resources",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1268",
    "state": "closed",
    "created_at": "2026-10-31",
    "updated_at": "2026-11-03",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1269,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1269",
        "state": "merged",
        "title": "fix: skip reconciling deleting DisaggregatedSets and terminating child resources"
      }
    ]
  },
  {
    "number": 36530,
    "repo": "backstage/backstage",
    "title": "DevTools: ScheduledTasksContent masks actual backend errors and fails to show loading indicator on plugin change",
    "url": "https://github.com/backstage/backstage/issues/36530",
    "state": "closed",
    "created_at": "2026-10-30",
    "updated_at": "2026-11-10",
    "sig": "CNCF & OpenSSF",
    "comments": 0,
    "labels": [
      "type:bug",
      "needs:triage"
    ],
    "linkedPrs": [
      {
        "number": 36533,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/pull/36533",
        "state": "merged",
        "title": "fix(devtools): preserve backend error and show progress in ScheduledTasksContent"
      }
    ]
  },
  {
    "number": 36526,
    "repo": "backstage/backstage",
    "title": "catalog-backend: Missing return after 400 response in /validate-entity causes ERR_HTTP_HEADERS_SENT",
    "url": "https://github.com/backstage/backstage/issues/36526",
    "state": "closed",
    "created_at": "2026-10-29",
    "updated_at": "2026-10-30",
    "sig": "CNCF & OpenSSF",
    "comments": 0,
    "labels": [
      "type:bug",
      "area:catalog",
      "needs:triage"
    ],
    "linkedPrs": [
      {
        "number": 36527,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/pull/36527",
        "state": "merged",
        "title": "fix(catalog-backend): return 400 response on invalid entity validation"
      }
    ]
  },
  {
    "number": 17936,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 remove legacy StatefulSet workload name fallback",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/17936",
    "state": "open",
    "created_at": "2026-10-28",
    "updated_at": "2026-11-18",
    "sig": "SIG Scheduling",
    "comments": 1,
    "labels": [
      "kind/cleanup"
    ]
  },
  {
    "number": 36460,
    "repo": "backstage/backstage",
    "title": "Scaffolder: Deselection/clearing is ignored in RepoOwnerPicker and RepoBranchPicker",
    "url": "https://github.com/backstage/backstage/issues/36460",
    "state": "closed",
    "created_at": "2026-10-25",
    "updated_at": "2026-11-05",
    "sig": "CNCF & OpenSSF",
    "comments": 2,
    "labels": [
      "type:bug",
      "area:scaffolder",
      "needs:triage"
    ],
    "linkedPrs": [
      {
        "number": 36462,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/pull/36462",
        "state": "closed",
        "title": "Fix(scaffolder): allow clearing selection in RepoOwnerPicker and RepoBranchPicker"
      }
    ]
  },
  {
    "number": 17707,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2728 kueuectl: add cohort and topology to pass-through commands (get, describe, edit, patch, delete)",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/17707",
    "state": "closed",
    "created_at": "2026-10-24",
    "updated_at": "2026-10-27",
    "sig": "SIG Scheduling",
    "comments": 3,
    "labels": [
      "kind/feature"
    ],
    "linkedPrs": [
      {
        "number": 17708,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/17708",
        "state": "merged",
        "title": "kueuectl: add cohort and topology to pass-through commands"
      }
    ]
  },
  {
    "number": 36422,
    "repo": "backstage/backstage",
    "title": "Scaffolder BUI form templates have accessibility gaps for screen readers",
    "url": "https://github.com/backstage/backstage/issues/36422",
    "state": "closed",
    "created_at": "2026-10-22",
    "updated_at": "2026-11-08",
    "sig": "CNCF & OpenSSF",
    "comments": 2,
    "labels": [
      "type:bug",
      "area:scaffolder",
      "needs:triage"
    ],
    "linkedPrs": [
      {
        "number": 36423,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/pull/36423",
        "state": "merged",
        "title": "fix(scaffolder): address accessibility gaps in BUI form templates"
      }
    ]
  },
  {
    "number": 36328,
    "repo": "backstage/backstage",
    "title": "Scaffolder BUI SelectWidget silently ignores multi-select schemas",
    "url": "https://github.com/backstage/backstage/issues/36328",
    "state": "closed",
    "created_at": "2026-10-22",
    "updated_at": "2026-11-10",
    "sig": "CNCF & OpenSSF",
    "comments": 1,
    "labels": [
      "type:bug",
      "area:scaffolder",
      "needs:triage"
    ],
    "linkedPrs": [
      {
        "number": 36331,
        "repo": "backstage/backstage",
        "url": "https://github.com/backstage/backstage/pull/36331",
        "state": "merged",
        "title": "fix(scaffolder): support multi-select schemas in BUI SelectWidget"
      }
    ]
  },
  {
    "number": 1243,
    "repo": "kubernetes-sigs/lws",
    "title": "DisaggregatedSet: validating webhook accepts invalid placementPolicy.topology key",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1243",
    "state": "closed",
    "created_at": "2026-10-21",
    "updated_at": "2026-10-26",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1244,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1244",
        "state": "merged",
        "title": "fix: validate DisaggregatedSet placementPolicy topology key format"
      }
    ]
  },
  {
    "number": 36231,
    "repo": "backstage/backstage",
    "title": "[DevTools] Expose ExternalDependencies subpage in New Frontend System plugin",
    "url": "https://github.com/backstage/backstage/issues/36231",
    "state": "open",
    "created_at": "2026-10-17",
    "updated_at": "2026-12-26",
    "sig": "CNCF & OpenSSF",
    "comments": 4,
    "labels": [
      "type:suggestion",
      "stale",
      "needs:triage"
    ]
  },
  {
    "number": 17120,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udcd6 Missing annotations in labels_and_annotations reference table",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/17120",
    "state": "closed",
    "created_at": "2026-10-13",
    "updated_at": "2026-10-15",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/documentation"
    ],
    "linkedPrs": [
      {
        "number": 17121,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/17121",
        "state": "merged",
        "title": "doc: add missing annotations to labels_and_annotations reference"
      }
    ]
  },
  {
    "number": 17066,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 Test helpers in test/util/behavioral/queues.go missing ginkgo.GinkgoHelper()",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/17066",
    "state": "closed",
    "created_at": "2026-10-12",
    "updated_at": "2026-10-13",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/cleanup"
    ],
    "linkedPrs": [
      {
        "number": 17067,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/17067",
        "state": "closed",
        "title": "test: Add GinkgoHelper to queue assertion helpers"
      }
    ]
  },
  {
    "number": 309,
    "repo": "backstage/community",
    "title": "Org Member: dasmat13",
    "url": "https://github.com/backstage/community/issues/309",
    "state": "closed",
    "created_at": "2026-10-12",
    "updated_at": "2026-11-17",
    "sig": "CNCF & OpenSSF",
    "comments": 6,
    "labels": [
      "org-member-request",
      "org-member-invited"
    ]
  },
  {
    "number": 17061,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83c\udfb2 Hardcoded sleep race condition in provisioning integration test",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/17061",
    "state": "closed",
    "created_at": "2026-10-11",
    "updated_at": "2026-10-22",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug",
      "kind/flake"
    ],
    "linkedPrs": [
      {
        "number": 17062,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/17062",
        "state": "merged",
        "title": "test: Deflake provisioning integration test by polling admission check state instead of sleeping"
      }
    ]
  },
  {
    "number": 17054,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b kueuectl create localqueue calls live API during --dry-run=client",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/17054",
    "state": "closed",
    "created_at": "2026-10-10",
    "updated_at": "2026-10-13",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 17055,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/17055",
        "state": "merged",
        "title": "kueuectl: Skip remote ClusterQueue check on create localqueue client \u2026"
      }
    ]
  },
  {
    "number": 17011,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b ConcurrentAdmissionPolicy migration mode is required in CRD despite documented default",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/17011",
    "state": "closed",
    "created_at": "2026-10-09",
    "updated_at": "2026-11-06",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 17012,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/17012",
        "state": "merged",
        "title": "Default ConcurrentAdmissionPolicy migration mode to TryPreferredFlavors"
      }
    ]
  },
  {
    "number": 16980,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b kueuectl create clusterqueue rejects valid resource names containing hyphens",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/16980",
    "state": "closed",
    "created_at": "2026-10-08",
    "updated_at": "2026-11-15",
    "sig": "SIG Scheduling",
    "comments": 7,
    "labels": [
      "kind/bug"
    ]
  },
  {
    "number": 1140,
    "repo": "kubernetes-sigs/lws",
    "title": "Helm service.port value does not configure the webhook server port",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1140",
    "state": "closed",
    "created_at": "2026-10-08",
    "updated_at": "2026-10-09",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1141,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1141",
        "state": "merged",
        "title": "fix: configure Helm webhook port consistently"
      }
    ]
  },
  {
    "number": 16861,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2728 Observability: Add metrics for DRA device reservations and pending requests per queue",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/16861",
    "state": "open",
    "created_at": "2026-10-07",
    "updated_at": "2026-10-07",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/feature"
    ],
    "linkedPrs": [
      {
        "number": 18024,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/18024",
        "state": "closed",
        "title": "metrics: expose cluster_queue_dra_devices_reserved and pending metrics"
      },
      {
        "number": 16868,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/16868",
        "state": "closed",
        "title": "metrics: expose cluster_queue_dra_devices_reserved and pending metrics"
      }
    ]
  },
  {
    "number": 16855,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b Workload with unmapped DRA DeviceClass stays pending indefinitely with no status condition or event",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/16855",
    "state": "closed",
    "created_at": "2026-10-07",
    "updated_at": "2026-10-21",
    "sig": "SIG Scheduling",
    "comments": 0,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 16857,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/16857",
        "state": "merged",
        "title": "Emit warning event for inadmissible DRA workloads"
      }
    ]
  },
  {
    "number": 1138,
    "repo": "kubernetes-sigs/lws",
    "title": "[BUG]: Old-revision groups use the live restartPolicy during rolling updates",
    "url": "https://github.com/kubernetes-sigs/lws/issues/1138",
    "state": "closed",
    "created_at": "2026-10-07",
    "updated_at": "2026-10-08",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 1,
    "labels": [
      "kind/bug"
    ],
    "linkedPrs": [
      {
        "number": 1139,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/1139",
        "state": "merged",
        "title": "Use group revision for restart policy"
      }
    ]
  },
  {
    "number": 16536,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2602\ufe0f DRA node-allocatable resource quota accounting for v0.21",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/16536",
    "state": "open",
    "created_at": "2026-10-02",
    "updated_at": "2026-12-31",
    "sig": "SIG Scheduling",
    "comments": 2,
    "labels": [
      "lifecycle/stale",
      "area/dra",
      "kind/umbrella"
    ]
  },
  {
    "number": 16393,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b KueueViz: Workloads page crashes when no workloads exist due to missing Alert import",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/16393",
    "state": "closed",
    "created_at": "2026-09-30",
    "updated_at": "2026-09-30",
    "sig": "SIG Scheduling",
    "comments": 0,
    "linkedPrs": [
      {
        "number": 16394,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/16394",
        "state": "merged",
        "title": "kueueviz: add missing Alert import in Workloads page"
      }
    ]
  },
  {
    "number": 16391,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83d\udc1b KueueViz: LocalQueue detail page workloads table is missing Status cell and returns null for empty lists",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/16391",
    "state": "closed",
    "created_at": "2026-09-30",
    "updated_at": "2026-10-05",
    "sig": "SIG Scheduling",
    "comments": 0,
    "linkedPrs": [
      {
        "number": 16392,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/16392",
        "state": "merged",
        "title": "kueueviz: fix missing Status cell and nil-slice response on LocalQueue detail"
      }
    ]
  },
  {
    "number": 13911,
    "repo": "kubernetes-sigs/kueue",
    "title": "Cache RuntimeClasses in queue manager for workload resource adjustments",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/13911",
    "state": "closed",
    "created_at": "2026-08-06",
    "updated_at": "2026-09-23",
    "sig": "SIG Scheduling",
    "comments": 2,
    "labels": [
      "kind/feature"
    ],
    "linkedPrs": [
      {
        "number": 13912,
        "repo": "kubernetes-sigs/kueue",
        "url": "https://github.com/kubernetes-sigs/kueue/pull/13912",
        "state": "closed",
        "title": "fix(workload): cache RuntimeClasses in queue manager for workload resource adjustments"
      }
    ]
  },
  {
    "number": 283,
    "repo": "kubernetes-sigs/dra-driver-cpu",
    "title": "Cleanup: Simplify CPUInfoProvider interface by removing GetCPUInfos",
    "url": "https://github.com/kubernetes-sigs/dra-driver-cpu/issues/283",
    "state": "closed",
    "created_at": "2026-08-06",
    "updated_at": "2026-08-06",
    "sig": "SIG Node & DRA",
    "comments": 0
  },
  {
    "number": 959,
    "repo": "kubernetes-sigs/lws",
    "title": "DisaggregatedSet admission accepts names that generate invalid LWS and Service names",
    "url": "https://github.com/kubernetes-sigs/lws/issues/959",
    "state": "closed",
    "created_at": "2026-08-02",
    "updated_at": "2026-08-18",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 1,
    "labels": [
      "kind/bug",
      "sig/apps"
    ],
    "linkedPrs": [
      {
        "number": 966,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/966",
        "state": "merged",
        "title": "Validate generated LWS/Service name lengths at DisaggregatedSet admission"
      }
    ]
  },
  {
    "number": 6089,
    "repo": "kubernetes-sigs/krew-index",
    "title": "Ok sir @ahmetb I will implement it",
    "url": "https://github.com/kubernetes-sigs/krew-index/issues/6089",
    "state": "closed",
    "created_at": "2026-07-18",
    "updated_at": "2026-07-18",
    "sig": "SIG CLI & Tools",
    "comments": 0
  },
  {
    "number": 236,
    "repo": "kubernetes-sigs/dra-driver-cpu",
    "title": "enriched ctx thrown away in most nri/dra hooks, opID and other fields get lost for downstream calls",
    "url": "https://github.com/kubernetes-sigs/dra-driver-cpu/issues/236",
    "state": "closed",
    "created_at": "2026-07-17",
    "updated_at": "2026-07-17",
    "sig": "SIG Node & DRA",
    "comments": 3,
    "labels": [
      "kind/cleanup"
    ]
  },
  {
    "number": 931,
    "repo": "kubernetes-sigs/lws",
    "title": "Fix nil-pointer panics in LeaderWorkerSet webhook and controller under nil conditions",
    "url": "https://github.com/kubernetes-sigs/lws/issues/931",
    "state": "closed",
    "created_at": "2026-07-16",
    "updated_at": "2026-09-07",
    "sig": "SIG Multi-Cluster (LWS)",
    "comments": 2,
    "linkedPrs": [
      {
        "number": 932,
        "repo": "kubernetes-sigs/lws",
        "url": "https://github.com/kubernetes-sigs/lws/pull/932",
        "state": "merged",
        "title": "fix: prevent nil pointer panics in webhook and controller"
      }
    ]
  },
  {
    "number": 6492,
    "repo": "kubernetes/org",
    "title": "REQUEST: New membership for Dasmat13",
    "url": "https://github.com/kubernetes/org/issues/6492",
    "state": "closed",
    "created_at": "2026-07-08",
    "updated_at": "2026-09-01",
    "sig": "Ecosystem & Web",
    "comments": 8,
    "labels": [
      "area/github-membership"
    ]
  }
];

export const ALL_REVIEWS: CodeReview[] = [
  {
    "number": 19940,
    "repo": "kubernetes-sigs/kueue",
    "title": "Truncate the DeactivationTarget condition message to the CRD limit",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19940",
    "prState": "merged",
    "reviewState": "COMMENTED",
    "reviewCount": 2,
    "reviewed_at": "2026-11-29",
    "sig": "SIG Scheduling"
  },
  {
    "number": 19645,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: reject ambiguous --for matches with --all-namespaces",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19645",
    "prState": "open",
    "reviewState": "COMMENTED",
    "reviewCount": 4,
    "reviewed_at": "2026-11-28",
    "sig": "SIG Scheduling"
  },
  {
    "number": 19899,
    "repo": "kubernetes-sigs/kueue",
    "title": "Test admission after a Workload waiting for PodsReady is deleted",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19899",
    "prState": "open",
    "reviewState": "COMMENTED",
    "reviewCount": 3,
    "reviewed_at": "2026-11-27",
    "sig": "SIG Scheduling"
  },
  {
    "number": 1367,
    "repo": "kubernetes-sigs/lws",
    "title": "fix(schedulerprovider): let ordinal leaders own their Volcano PodGroups",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1367",
    "prState": "merged",
    "reviewState": "COMMENTED",
    "reviewCount": 2,
    "reviewed_at": "2026-11-27",
    "sig": "SIG Multi-Cluster (LWS)"
  },
  {
    "number": 18555,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(multikueue): recover terminal RayJob status through replaced workload slices",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18555",
    "prState": "merged",
    "reviewState": "COMMENTED",
    "reviewCount": 3,
    "reviewed_at": "2026-11-10",
    "sig": "SIG Scheduling"
  },
  {
    "number": 386,
    "repo": "matomo-org/docker",
    "title": "Update PHP to 8.4 and redis extension to 6.2",
    "url": "https://github.com/matomo-org/docker/pull/386",
    "prState": "closed",
    "reviewState": "APPROVED",
    "reviewCount": 1,
    "reviewed_at": "2025-07-09",
    "sig": "Ecosystem & Web"
  }
];

export const METRICS = {
  totalPrs: ALL_PULL_REQUESTS.length,
  mergedPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'merged').length,
  openPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'open').length,
  closedPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'closed').length,
  totalIssues: ALL_ISSUES.length,
  openIssues: ALL_ISSUES.filter(i => i.state === 'open').length,
  closedIssues: ALL_ISSUES.filter(i => i.state === 'closed').length,
  totalReviews: ALL_REVIEWS.length,
  releasedPrs: 92,
  totalAdditions: 42824,
  totalDeletions: 4596,
  medianMergeHours: 47.9,
  totalContributions: 3,
  commitContributions: 3,
  issueContributions: 0,
  reviewContributions: 0,
  calendarYear: 2027,
  cncfRepos: new Set(ALL_PULL_REQUESTS.map(p => p.repo)).size,
  krewPlugins: 2,
  azureCerts: 2,
  syncedAt: '2027-01-02'
};

export const REPO_BREAKDOWN = [
  {
    "label": "Kueue",
    "count": 72,
    "color": "kueue"
  },
  {
    "label": "LeaderWorkerSet",
    "count": 27,
    "color": "lws"
  },
  {
    "label": "Backstage",
    "count": 18,
    "color": "backstage"
  },
  {
    "label": "Kubespray & K8s Core",
    "count": 18,
    "color": "k8s"
  },
  {
    "label": "Cilium, Minder & OSS",
    "count": 23,
    "color": "other"
  }
];

export const SIG_CATEGORIES = [
  {
    "id": "all",
    "label": "All Subprojects",
    "count": 266
  },
  {
    "id": "sig-scheduling",
    "label": "SIG Scheduling",
    "count": 98
  },
  {
    "id": "cncf-openssf",
    "label": "CNCF & OpenSSF",
    "count": 42
  },
  {
    "id": "sig-multi-cluster-lws",
    "label": "SIG Multi-Cluster (LWS)",
    "count": 42
  },
  {
    "id": "ecosystem-web",
    "label": "Ecosystem & Web",
    "count": 22
  },
  {
    "id": "cluster-lifecycle-infra",
    "label": "Cluster Lifecycle & Infra",
    "count": 16
  },
  {
    "id": "sig-node-dra",
    "label": "SIG Node & DRA",
    "count": 10
  },
  {
    "id": "observability-data",
    "label": "Observability & Data",
    "count": 8
  },
  {
    "id": "networking-cni",
    "label": "Networking & CNI",
    "count": 8
  },
  {
    "id": "api-machinery",
    "label": "API Machinery",
    "count": 6
  },
  {
    "id": "sig-docs",
    "label": "SIG Docs",
    "count": 5
  },
  {
    "id": "sig-cli-tools",
    "label": "SIG CLI & Tools",
    "count": 5
  },
  {
    "id": "sig-autoscaling",
    "label": "SIG Autoscaling",
    "count": 4
  }
];

export const MONTHLY_VELOCITY: MonthlyVelocityPoint[] = [
  {
    "month": "2026-01",
    "merged": 0,
    "open": 0,
    "closed": 0
  },
  {
    "month": "2026-02",
    "merged": 0,
    "open": 0,
    "closed": 0
  },
  {
    "month": "2026-03",
    "merged": 0,
    "open": 0,
    "closed": 0
  },
  {
    "month": "2026-04",
    "merged": 2,
    "open": 2,
    "closed": 3
  },
  {
    "month": "2026-05",
    "merged": 0,
    "open": 0,
    "closed": 5
  },
  {
    "month": "2026-06",
    "merged": 0,
    "open": 1,
    "closed": 6
  },
  {
    "month": "2026-07",
    "merged": 37,
    "open": 6,
    "closed": 31
  },
  {
    "month": "2026-08",
    "merged": 15,
    "open": 3,
    "closed": 8
  },
  {
    "month": "2026-09",
    "merged": 15,
    "open": 1,
    "closed": 3
  },
  {
    "month": "2026-10",
    "merged": 40,
    "open": 5,
    "closed": 7
  },
  {
    "month": "2026-11",
    "merged": 26,
    "open": 4,
    "closed": 5
  },
  {
    "month": "2026-12",
    "merged": 23,
    "open": 16,
    "closed": 2
  }
];

export const CALENDAR_KEYS: string[] = ["rolling", "2027", "2026", "2025", "2024"];

export const CONTRIBUTION_CALENDARS: Record<string, ContributionCalendarData> = {"rolling": {"label": "Last 12 months", "total": 1327, "commits": 395, "prs": 307, "issues": 156, "reviews": 6, "weeks": [[["2025-12-28", 0, 0], ["2025-12-29", 0, 0], ["2025-12-30", 0, 0], ["2025-12-31", 0, 0], ["2026-01-01", 0, 0], ["2026-01-02", 0, 0], ["2026-01-03", 0, 0]], [["2026-01-04", 0, 0], ["2026-01-05", 0, 0], ["2026-01-06", 0, 0], ["2026-01-07", 0, 0], ["2026-01-08", 0, 0], ["2026-01-09", 0, 0], ["2026-01-10", 0, 0]], [["2026-01-11", 0, 0], ["2026-01-12", 0, 0], ["2026-01-13", 0, 0], ["2026-01-14", 0, 0], ["2026-01-15", 0, 0], ["2026-01-16", 0, 0], ["2026-01-17", 1, 1]], [["2026-01-18", 2, 1], ["2026-01-19", 0, 0], ["2026-01-20", 0, 0], ["2026-01-21", 0, 0], ["2026-01-22", 0, 0], ["2026-01-23", 0, 0], ["2026-01-24", 0, 0]], [["2026-01-25", 0, 0], ["2026-01-26", 0, 0], ["2026-01-27", 0, 0], ["2026-01-28", 0, 0], ["2026-01-29", 0, 0], ["2026-01-30", 0, 0], ["2026-01-31", 0, 0]], [["2026-02-01", 0, 0], ["2026-02-02", 0, 0], ["2026-02-03", 0, 0], ["2026-02-04", 0, 0], ["2026-02-05", 0, 0], ["2026-02-06", 0, 0], ["2026-02-07", 0, 0]], [["2026-02-08", 0, 0], ["2026-02-09", 0, 0], ["2026-02-10", 0, 0], ["2026-02-11", 0, 0], ["2026-02-12", 0, 0], ["2026-02-13", 0, 0], ["2026-02-14", 0, 0]], [["2026-02-15", 0, 0], ["2026-02-16", 0, 0], ["2026-02-17", 0, 0], ["2026-02-18", 0, 0], ["2026-02-19", 0, 0], ["2026-02-20", 0, 0], ["2026-02-21", 0, 0]], [["2026-02-22", 0, 0], ["2026-02-23", 0, 0], ["2026-02-24", 0, 0], ["2026-02-25", 0, 0], ["2026-02-26", 0, 0], ["2026-02-27", 0, 0], ["2026-02-28", 0, 0]], [["2026-03-01", 0, 0], ["2026-03-02", 0, 0], ["2026-03-03", 0, 0], ["2026-03-04", 0, 0], ["2026-03-05", 0, 0], ["2026-03-06", 0, 0], ["2026-03-07", 0, 0]], [["2026-03-08", 0, 0], ["2026-03-09", 0, 0], ["2026-03-10", 0, 0], ["2026-03-11", 0, 0], ["2026-03-12", 0, 0], ["2026-03-13", 0, 0], ["2026-03-14", 0, 0]], [["2026-03-15", 0, 0], ["2026-03-16", 0, 0], ["2026-03-17", 0, 0], ["2026-03-18", 0, 0], ["2026-03-19", 0, 0], ["2026-03-20", 0, 0], ["2026-03-21", 0, 0]], [["2026-03-22", 0, 0], ["2026-03-23", 0, 0], ["2026-03-24", 0, 0], ["2026-03-25", 0, 0], ["2026-03-26", 0, 0], ["2026-03-27", 3, 1], ["2026-03-28", 1, 1]], [["2026-03-29", 0, 0], ["2026-03-30", 0, 0], ["2026-03-31", 0, 0], ["2026-04-01", 5, 1], ["2026-04-02", 4, 1], ["2026-04-03", 0, 0], ["2026-04-04", 0, 0]], [["2026-04-05", 0, 0], ["2026-04-06", 0, 0], ["2026-04-07", 0, 0], ["2026-04-08", 0, 0], ["2026-04-09", 1, 1], ["2026-04-10", 0, 0], ["2026-04-11", 0, 0]], [["2026-04-12", 14, 2], ["2026-04-13", 0, 0], ["2026-04-14", 3, 1], ["2026-04-15", 2, 1], ["2026-04-16", 1, 1], ["2026-04-17", 2, 1], ["2026-04-18", 2, 1]], [["2026-04-19", 1, 1], ["2026-04-20", 0, 0], ["2026-04-21", 2, 1], ["2026-04-22", 1, 1], ["2026-04-23", 12, 2], ["2026-04-24", 1, 1], ["2026-04-25", 1, 1]], [["2026-04-26", 2, 1], ["2026-04-27", 2, 1], ["2026-04-28", 0, 0], ["2026-04-29", 0, 0], ["2026-04-30", 3, 1], ["2026-05-01", 0, 0], ["2026-05-02", 1, 1]], [["2026-05-03", 0, 0], ["2026-05-04", 2, 1], ["2026-05-05", 0, 0], ["2026-05-06", 3, 1], ["2026-05-07", 0, 0], ["2026-05-08", 0, 0], ["2026-05-09", 1, 1]], [["2026-05-10", 2, 1], ["2026-05-11", 3, 1], ["2026-05-12", 0, 0], ["2026-05-13", 0, 0], ["2026-05-14", 0, 0], ["2026-05-15", 1, 1], ["2026-05-16", 2, 1]], [["2026-05-17", 0, 0], ["2026-05-18", 0, 0], ["2026-05-19", 0, 0], ["2026-05-20", 0, 0], ["2026-05-21", 0, 0], ["2026-05-22", 0, 0], ["2026-05-23", 0, 0]], [["2026-05-24", 0, 0], ["2026-05-25", 4, 1], ["2026-05-26", 3, 1], ["2026-05-27", 0, 0], ["2026-05-28", 0, 0], ["2026-05-29", 0, 0], ["2026-05-30", 0, 0]], [["2026-05-31", 0, 0], ["2026-06-01", 0, 0], ["2026-06-02", 0, 0], ["2026-06-03", 4, 1], ["2026-06-04", 1, 1], ["2026-06-05", 1, 1], ["2026-06-06", 3, 1]], [["2026-06-07", 0, 0], ["2026-06-08", 0, 0], ["2026-06-09", 2, 1], ["2026-06-10", 11, 2], ["2026-06-11", 0, 0], ["2026-06-12", 2, 1], ["2026-06-13", 0, 0]], [["2026-06-14", 0, 0], ["2026-06-15", 0, 0], ["2026-06-16", 0, 0], ["2026-06-17", 0, 0], ["2026-06-18", 0, 0], ["2026-06-19", 0, 0], ["2026-06-20", 1, 1]], [["2026-06-21", 2, 1], ["2026-06-22", 0, 0], ["2026-06-23", 0, 0], ["2026-06-24", 1, 1], ["2026-06-25", 2, 1], ["2026-06-26", 6, 1], ["2026-06-27", 1, 1]], [["2026-06-28", 6, 1], ["2026-06-29", 0, 0], ["2026-06-30", 0, 0], ["2026-07-01", 8, 1], ["2026-07-02", 1, 1], ["2026-07-03", 0, 0], ["2026-07-04", 12, 2]], [["2026-07-05", 4, 1], ["2026-07-06", 7, 1], ["2026-07-07", 2, 1], ["2026-07-08", 12, 2], ["2026-07-09", 86, 4], ["2026-07-10", 5, 1], ["2026-07-11", 36, 4]], [["2026-07-12", 6, 1], ["2026-07-13", 49, 4], ["2026-07-14", 24, 3], ["2026-07-15", 20, 3], ["2026-07-16", 37, 4], ["2026-07-17", 21, 3], ["2026-07-18", 2, 1]], [["2026-07-19", 4, 1], ["2026-07-20", 6, 1], ["2026-07-21", 15, 2], ["2026-07-22", 16, 2], ["2026-07-23", 19, 3], ["2026-07-24", 1, 1], ["2026-07-25", 30, 4]], [["2026-07-26", 10, 2], ["2026-07-27", 3, 1], ["2026-07-28", 2, 1], ["2026-07-29", 14, 2], ["2026-07-30", 9, 1], ["2026-07-31", 2, 1], ["2026-08-01", 3, 1]], [["2026-08-02", 15, 2], ["2026-08-03", 11, 2], ["2026-08-04", 4, 1], ["2026-08-05", 1, 1], ["2026-08-06", 9, 1], ["2026-08-07", 1, 1], ["2026-08-08", 11, 2]], [["2026-08-09", 5, 1], ["2026-08-10", 19, 3], ["2026-08-11", 33, 4], ["2026-08-12", 26, 3], ["2026-08-13", 24, 3], ["2026-08-14", 14, 2], ["2026-08-15", 18, 2]], [["2026-08-16", 8, 1], ["2026-08-17", 11, 2], ["2026-08-18", 10, 2], ["2026-08-19", 21, 3], ["2026-08-20", 17, 2], ["2026-08-21", 3, 1], ["2026-08-22", 1, 1]], [["2026-08-23", 0, 0], ["2026-08-24", 4, 1], ["2026-08-25", 6, 1], ["2026-08-26", 10, 2], ["2026-08-27", 12, 2], ["2026-08-28", 0, 0], ["2026-08-29", 1, 1]], [["2026-08-30", 0, 0], ["2026-08-31", 1, 1], ["2026-09-01", 1, 1], ["2026-09-02", 1, 1], ["2026-09-03", 0, 0], ["2026-09-04", 0, 0], ["2026-09-05", 1, 1]], [["2026-09-06", 0, 0], ["2026-09-07", 1, 1], ["2026-09-08", 0, 0], ["2026-09-09", 0, 0], ["2026-09-10", 0, 0], ["2026-09-11", 7, 1], ["2026-09-12", 1, 1]], [["2026-09-13", 1, 1], ["2026-09-14", 4, 1], ["2026-09-15", 2, 1], ["2026-09-16", 0, 0], ["2026-09-17", 1, 1], ["2026-09-18", 0, 0], ["2026-09-19", 3, 1]], [["2026-09-20", 0, 0], ["2026-09-21", 1, 1], ["2026-09-22", 1, 1], ["2026-09-23", 6, 1], ["2026-09-24", 0, 0], ["2026-09-25", 1, 1], ["2026-09-26", 1, 1]], [["2026-09-27", 4, 1], ["2026-09-28", 4, 1], ["2026-09-29", 0, 0], ["2026-09-30", 7, 1], ["2026-10-01", 4, 1], ["2026-10-02", 4, 1], ["2026-10-03", 3, 1]], [["2026-10-04", 0, 0], ["2026-10-05", 2, 1], ["2026-10-06", 0, 0], ["2026-10-07", 1, 1], ["2026-10-08", 12, 2], ["2026-10-09", 6, 1], ["2026-10-10", 2, 1]], [["2026-10-11", 2, 1], ["2026-10-12", 5, 1], ["2026-10-13", 3, 1], ["2026-10-14", 1, 1], ["2026-10-15", 1, 1], ["2026-10-16", 2, 1], ["2026-10-17", 1, 1]], [["2026-10-18", 1, 1], ["2026-10-19", 6, 1], ["2026-10-20", 2, 1], ["2026-10-21", 5, 1], ["2026-10-22", 8, 1], ["2026-10-23", 0, 0], ["2026-10-24", 3, 1]], [["2026-10-25", 4, 1], ["2026-10-26", 1, 1], ["2026-10-27", 5, 1], ["2026-10-28", 10, 2], ["2026-10-29", 2, 1], ["2026-10-30", 11, 2], ["2026-10-31", 2, 1]], [["2026-11-01", 5, 1], ["2026-11-02", 0, 0], ["2026-11-03", 1, 1], ["2026-11-04", 6, 1], ["2026-11-05", 13, 2], ["2026-11-06", 4, 1], ["2026-11-07", 4, 1]], [["2026-11-08", 2, 1], ["2026-11-09", 1, 1], ["2026-11-10", 4, 1], ["2026-11-11", 1, 1], ["2026-11-12", 6, 1], ["2026-11-13", 2, 1], ["2026-11-14", 0, 0]], [["2026-11-15", 1, 1], ["2026-11-16", 1, 1], ["2026-11-17", 0, 0], ["2026-11-18", 0, 0], ["2026-11-19", 0, 0], ["2026-11-20", 1, 1], ["2026-11-21", 0, 0]], [["2026-11-22", 5, 1], ["2026-11-23", 6, 1], ["2026-11-24", 1, 1], ["2026-11-25", 0, 0], ["2026-11-26", 0, 0], ["2026-11-27", 16, 2], ["2026-11-28", 7, 1]], [["2026-11-29", 6, 1], ["2026-11-30", 1, 1], ["2026-12-01", 9, 1], ["2026-12-02", 2, 1], ["2026-12-03", 0, 0], ["2026-12-04", 0, 0], ["2026-12-05", 0, 0]], [["2026-12-06", 0, 0], ["2026-12-07", 8, 1], ["2026-12-08", 6, 1], ["2026-12-09", 8, 1], ["2026-12-10", 5, 1], ["2026-12-11", 1, 1], ["2026-12-12", 11, 2]], [["2026-12-13", 3, 1], ["2026-12-14", 16, 2], ["2026-12-15", 1, 1], ["2026-12-16", 1, 1], ["2026-12-17", 1, 1], ["2026-12-18", 0, 0], ["2026-12-19", 2, 1]], [["2026-12-20", 2, 1], ["2026-12-21", 0, 0], ["2026-12-22", 9, 1], ["2026-12-23", 21, 3], ["2026-12-24", 9, 1], ["2026-12-25", 1, 1], ["2026-12-26", 1, 1]], [["2026-12-27", 0, 0], ["2026-12-28", 15, 2], ["2026-12-29", 22, 3], ["2026-12-30", 26, 3], ["2026-12-31", 0, 0], ["2027-01-01", 3, 1], ["2027-01-02", 0, 0]]]}, "2027": {"label": "2027", "total": 3, "commits": 3, "prs": 0, "issues": 0, "reviews": 0, "weeks": [[["2027-01-01", 3, 4], ["2027-01-02", 0, 0]], [["2027-01-03", 0, 0], ["2027-01-04", 0, 0], ["2027-01-05", 0, 0], ["2027-01-06", 0, 0], ["2027-01-07", 0, 0], ["2027-01-08", 0, 0], ["2027-01-09", 0, 0]], [["2027-01-10", 0, 0], ["2027-01-11", 0, 0], ["2027-01-12", 0, 0], ["2027-01-13", 0, 0], ["2027-01-14", 0, 0], ["2027-01-15", 0, 0], ["2027-01-16", 0, 0]], [["2027-01-17", 0, 0], ["2027-01-18", 0, 0], ["2027-01-19", 0, 0], ["2027-01-20", 0, 0], ["2027-01-21", 0, 0], ["2027-01-22", 0, 0], ["2027-01-23", 0, 0]], [["2027-01-24", 0, 0], ["2027-01-25", 0, 0], ["2027-01-26", 0, 0], ["2027-01-27", 0, 0], ["2027-01-28", 0, 0], ["2027-01-29", 0, 0], ["2027-01-30", 0, 0]], [["2027-01-31", 0, 0], ["2027-02-01", 0, 0], ["2027-02-02", 0, 0], ["2027-02-03", 0, 0], ["2027-02-04", 0, 0], ["2027-02-05", 0, 0], ["2027-02-06", 0, 0]], [["2027-02-07", 0, 0], ["2027-02-08", 0, 0], ["2027-02-09", 0, 0], ["2027-02-10", 0, 0], ["2027-02-11", 0, 0], ["2027-02-12", 0, 0], ["2027-02-13", 0, 0]], [["2027-02-14", 0, 0], ["2027-02-15", 0, 0], ["2027-02-16", 0, 0], ["2027-02-17", 0, 0], ["2027-02-18", 0, 0], ["2027-02-19", 0, 0], ["2027-02-20", 0, 0]], [["2027-02-21", 0, 0], ["2027-02-22", 0, 0], ["2027-02-23", 0, 0], ["2027-02-24", 0, 0], ["2027-02-25", 0, 0], ["2027-02-26", 0, 0], ["2027-02-27", 0, 0]], [["2027-02-28", 0, 0], ["2027-03-01", 0, 0], ["2027-03-02", 0, 0], ["2027-03-03", 0, 0], ["2027-03-04", 0, 0], ["2027-03-05", 0, 0], ["2027-03-06", 0, 0]], [["2027-03-07", 0, 0], ["2027-03-08", 0, 0], ["2027-03-09", 0, 0], ["2027-03-10", 0, 0], ["2027-03-11", 0, 0], ["2027-03-12", 0, 0], ["2027-03-13", 0, 0]], [["2027-03-14", 0, 0], ["2027-03-15", 0, 0], ["2027-03-16", 0, 0], ["2027-03-17", 0, 0], ["2027-03-18", 0, 0], ["2027-03-19", 0, 0], ["2027-03-20", 0, 0]], [["2027-03-21", 0, 0], ["2027-03-22", 0, 0], ["2027-03-23", 0, 0], ["2027-03-24", 0, 0], ["2027-03-25", 0, 0], ["2027-03-26", 0, 0], ["2027-03-27", 0, 0]], [["2027-03-28", 0, 0], ["2027-03-29", 0, 0], ["2027-03-30", 0, 0], ["2027-03-31", 0, 0], ["2027-04-01", 0, 0], ["2027-04-02", 0, 0], ["2027-04-03", 0, 0]], [["2027-04-04", 0, 0], ["2027-04-05", 0, 0], ["2027-04-06", 0, 0], ["2027-04-07", 0, 0], ["2027-04-08", 0, 0], ["2027-04-09", 0, 0], ["2027-04-10", 0, 0]], [["2027-04-11", 0, 0], ["2027-04-12", 0, 0], ["2027-04-13", 0, 0], ["2027-04-14", 0, 0], ["2027-04-15", 0, 0], ["2027-04-16", 0, 0], ["2027-04-17", 0, 0]], [["2027-04-18", 0, 0], ["2027-04-19", 0, 0], ["2027-04-20", 0, 0], ["2027-04-21", 0, 0], ["2027-04-22", 0, 0], ["2027-04-23", 0, 0], ["2027-04-24", 0, 0]], [["2027-04-25", 0, 0], ["2027-04-26", 0, 0], ["2027-04-27", 0, 0], ["2027-04-28", 0, 0], ["2027-04-29", 0, 0], ["2027-04-30", 0, 0], ["2027-05-01", 0, 0]], [["2027-05-02", 0, 0], ["2027-05-03", 0, 0], ["2027-05-04", 0, 0], ["2027-05-05", 0, 0], ["2027-05-06", 0, 0], ["2027-05-07", 0, 0], ["2027-05-08", 0, 0]], [["2027-05-09", 0, 0], ["2027-05-10", 0, 0], ["2027-05-11", 0, 0], ["2027-05-12", 0, 0], ["2027-05-13", 0, 0], ["2027-05-14", 0, 0], ["2027-05-15", 0, 0]], [["2027-05-16", 0, 0], ["2027-05-17", 0, 0], ["2027-05-18", 0, 0], ["2027-05-19", 0, 0], ["2027-05-20", 0, 0], ["2027-05-21", 0, 0], ["2027-05-22", 0, 0]], [["2027-05-23", 0, 0], ["2027-05-24", 0, 0], ["2027-05-25", 0, 0], ["2027-05-26", 0, 0], ["2027-05-27", 0, 0], ["2027-05-28", 0, 0], ["2027-05-29", 0, 0]], [["2027-05-30", 0, 0], ["2027-05-31", 0, 0], ["2027-06-01", 0, 0], ["2027-06-02", 0, 0], ["2027-06-03", 0, 0], ["2027-06-04", 0, 0], ["2027-06-05", 0, 0]], [["2027-06-06", 0, 0], ["2027-06-07", 0, 0], ["2027-06-08", 0, 0], ["2027-06-09", 0, 0], ["2027-06-10", 0, 0], ["2027-06-11", 0, 0], ["2027-06-12", 0, 0]], [["2027-06-13", 0, 0], ["2027-06-14", 0, 0], ["2027-06-15", 0, 0], ["2027-06-16", 0, 0], ["2027-06-17", 0, 0], ["2027-06-18", 0, 0], ["2027-06-19", 0, 0]], [["2027-06-20", 0, 0], ["2027-06-21", 0, 0], ["2027-06-22", 0, 0], ["2027-06-23", 0, 0], ["2027-06-24", 0, 0], ["2027-06-25", 0, 0], ["2027-06-26", 0, 0]], [["2027-06-27", 0, 0], ["2027-06-28", 0, 0], ["2027-06-29", 0, 0], ["2027-06-30", 0, 0], ["2027-07-01", 0, 0], ["2027-07-02", 0, 0], ["2027-07-03", 0, 0]], [["2027-07-04", 0, 0], ["2027-07-05", 0, 0], ["2027-07-06", 0, 0], ["2027-07-07", 0, 0], ["2027-07-08", 0, 0], ["2027-07-09", 0, 0], ["2027-07-10", 0, 0]], [["2027-07-11", 0, 0], ["2027-07-12", 0, 0], ["2027-07-13", 0, 0], ["2027-07-14", 0, 0], ["2027-07-15", 0, 0], ["2027-07-16", 0, 0], ["2027-07-17", 0, 0]], [["2027-07-18", 0, 0], ["2027-07-19", 0, 0], ["2027-07-20", 0, 0], ["2027-07-21", 0, 0], ["2027-07-22", 0, 0], ["2027-07-23", 0, 0], ["2027-07-24", 0, 0]], [["2027-07-25", 0, 0], ["2027-07-26", 0, 0], ["2027-07-27", 0, 0], ["2027-07-28", 0, 0], ["2027-07-29", 0, 0], ["2027-07-30", 0, 0], ["2027-07-31", 0, 0]], [["2027-08-01", 0, 0], ["2027-08-02", 0, 0], ["2027-08-03", 0, 0], ["2027-08-04", 0, 0], ["2027-08-05", 0, 0], ["2027-08-06", 0, 0], ["2027-08-07", 0, 0]], [["2027-08-08", 0, 0], ["2027-08-09", 0, 0], ["2027-08-10", 0, 0], ["2027-08-11", 0, 0], ["2027-08-12", 0, 0], ["2027-08-13", 0, 0], ["2027-08-14", 0, 0]], [["2027-08-15", 0, 0], ["2027-08-16", 0, 0], ["2027-08-17", 0, 0], ["2027-08-18", 0, 0], ["2027-08-19", 0, 0], ["2027-08-20", 0, 0], ["2027-08-21", 0, 0]], [["2027-08-22", 0, 0], ["2027-08-23", 0, 0], ["2027-08-24", 0, 0], ["2027-08-25", 0, 0], ["2027-08-26", 0, 0], ["2027-08-27", 0, 0], ["2027-08-28", 0, 0]], [["2027-08-29", 0, 0], ["2027-08-30", 0, 0], ["2027-08-31", 0, 0], ["2027-09-01", 0, 0], ["2027-09-02", 0, 0], ["2027-09-03", 0, 0], ["2027-09-04", 0, 0]], [["2027-09-05", 0, 0], ["2027-09-06", 0, 0], ["2027-09-07", 0, 0], ["2027-09-08", 0, 0], ["2027-09-09", 0, 0], ["2027-09-10", 0, 0], ["2027-09-11", 0, 0]], [["2027-09-12", 0, 0], ["2027-09-13", 0, 0], ["2027-09-14", 0, 0], ["2027-09-15", 0, 0], ["2027-09-16", 0, 0], ["2027-09-17", 0, 0], ["2027-09-18", 0, 0]], [["2027-09-19", 0, 0], ["2027-09-20", 0, 0], ["2027-09-21", 0, 0], ["2027-09-22", 0, 0], ["2027-09-23", 0, 0], ["2027-09-24", 0, 0], ["2027-09-25", 0, 0]], [["2027-09-26", 0, 0], ["2027-09-27", 0, 0], ["2027-09-28", 0, 0], ["2027-09-29", 0, 0], ["2027-09-30", 0, 0], ["2027-10-01", 0, 0], ["2027-10-02", 0, 0]], [["2027-10-03", 0, 0], ["2027-10-04", 0, 0], ["2027-10-05", 0, 0], ["2027-10-06", 0, 0], ["2027-10-07", 0, 0], ["2027-10-08", 0, 0], ["2027-10-09", 0, 0]], [["2027-10-10", 0, 0], ["2027-10-11", 0, 0], ["2027-10-12", 0, 0], ["2027-10-13", 0, 0], ["2027-10-14", 0, 0], ["2027-10-15", 0, 0], ["2027-10-16", 0, 0]], [["2027-10-17", 0, 0], ["2027-10-18", 0, 0], ["2027-10-19", 0, 0], ["2027-10-20", 0, 0], ["2027-10-21", 0, 0], ["2027-10-22", 0, 0], ["2027-10-23", 0, 0]], [["2027-10-24", 0, 0], ["2027-10-25", 0, 0], ["2027-10-26", 0, 0], ["2027-10-27", 0, 0], ["2027-10-28", 0, 0], ["2027-10-29", 0, 0], ["2027-10-30", 0, 0]], [["2027-10-31", 0, 0], ["2027-11-01", 0, 0], ["2027-11-02", 0, 0], ["2027-11-03", 0, 0], ["2027-11-04", 0, 0], ["2027-11-05", 0, 0], ["2027-11-06", 0, 0]], [["2027-11-07", 0, 0], ["2027-11-08", 0, 0], ["2027-11-09", 0, 0], ["2027-11-10", 0, 0], ["2027-11-11", 0, 0], ["2027-11-12", 0, 0], ["2027-11-13", 0, 0]], [["2027-11-14", 0, 0], ["2027-11-15", 0, 0], ["2027-11-16", 0, 0], ["2027-11-17", 0, 0], ["2027-11-18", 0, 0], ["2027-11-19", 0, 0], ["2027-11-20", 0, 0]], [["2027-11-21", 0, 0], ["2027-11-22", 0, 0], ["2027-11-23", 0, 0], ["2027-11-24", 0, 0], ["2027-11-25", 0, 0], ["2027-11-26", 0, 0], ["2027-11-27", 0, 0]], [["2027-11-28", 0, 0], ["2027-11-29", 0, 0], ["2027-11-30", 0, 0], ["2027-12-01", 0, 0], ["2027-12-02", 0, 0], ["2027-12-03", 0, 0], ["2027-12-04", 0, 0]], [["2027-12-05", 0, 0], ["2027-12-06", 0, 0], ["2027-12-07", 0, 0], ["2027-12-08", 0, 0], ["2027-12-09", 0, 0], ["2027-12-10", 0, 0], ["2027-12-11", 0, 0]], [["2027-12-12", 0, 0], ["2027-12-13", 0, 0], ["2027-12-14", 0, 0], ["2027-12-15", 0, 0], ["2027-12-16", 0, 0], ["2027-12-17", 0, 0], ["2027-12-18", 0, 0]], [["2027-12-19", 0, 0], ["2027-12-20", 0, 0], ["2027-12-21", 0, 0], ["2027-12-22", 0, 0], ["2027-12-23", 0, 0], ["2027-12-24", 0, 0], ["2027-12-25", 0, 0]], [["2027-12-26", 0, 0], ["2027-12-27", 0, 0], ["2027-12-28", 0, 0], ["2027-12-29", 0, 0], ["2027-12-30", 0, 0], ["2027-12-31", 0, 0]]]}, "2026": {"label": "2026", "total": 1324, "commits": 392, "prs": 307, "issues": 156, "reviews": 6, "weeks": [[["2026-01-01", 0, 0], ["2026-01-02", 0, 0], ["2026-01-03", 0, 0]], [["2026-01-04", 0, 0], ["2026-01-05", 0, 0], ["2026-01-06", 0, 0], ["2026-01-07", 0, 0], ["2026-01-08", 0, 0], ["2026-01-09", 0, 0], ["2026-01-10", 0, 0]], [["2026-01-11", 0, 0], ["2026-01-12", 0, 0], ["2026-01-13", 0, 0], ["2026-01-14", 0, 0], ["2026-01-15", 0, 0], ["2026-01-16", 0, 0], ["2026-01-17", 1, 1]], [["2026-01-18", 2, 1], ["2026-01-19", 0, 0], ["2026-01-20", 0, 0], ["2026-01-21", 0, 0], ["2026-01-22", 0, 0], ["2026-01-23", 0, 0], ["2026-01-24", 0, 0]], [["2026-01-25", 0, 0], ["2026-01-26", 0, 0], ["2026-01-27", 0, 0], ["2026-01-28", 0, 0], ["2026-01-29", 0, 0], ["2026-01-30", 0, 0], ["2026-01-31", 0, 0]], [["2026-02-01", 0, 0], ["2026-02-02", 0, 0], ["2026-02-03", 0, 0], ["2026-02-04", 0, 0], ["2026-02-05", 0, 0], ["2026-02-06", 0, 0], ["2026-02-07", 0, 0]], [["2026-02-08", 0, 0], ["2026-02-09", 0, 0], ["2026-02-10", 0, 0], ["2026-02-11", 0, 0], ["2026-02-12", 0, 0], ["2026-02-13", 0, 0], ["2026-02-14", 0, 0]], [["2026-02-15", 0, 0], ["2026-02-16", 0, 0], ["2026-02-17", 0, 0], ["2026-02-18", 0, 0], ["2026-02-19", 0, 0], ["2026-02-20", 0, 0], ["2026-02-21", 0, 0]], [["2026-02-22", 0, 0], ["2026-02-23", 0, 0], ["2026-02-24", 0, 0], ["2026-02-25", 0, 0], ["2026-02-26", 0, 0], ["2026-02-27", 0, 0], ["2026-02-28", 0, 0]], [["2026-03-01", 0, 0], ["2026-03-02", 0, 0], ["2026-03-03", 0, 0], ["2026-03-04", 0, 0], ["2026-03-05", 0, 0], ["2026-03-06", 0, 0], ["2026-03-07", 0, 0]], [["2026-03-08", 0, 0], ["2026-03-09", 0, 0], ["2026-03-10", 0, 0], ["2026-03-11", 0, 0], ["2026-03-12", 0, 0], ["2026-03-13", 0, 0], ["2026-03-14", 0, 0]], [["2026-03-15", 0, 0], ["2026-03-16", 0, 0], ["2026-03-17", 0, 0], ["2026-03-18", 0, 0], ["2026-03-19", 0, 0], ["2026-03-20", 0, 0], ["2026-03-21", 0, 0]], [["2026-03-22", 0, 0], ["2026-03-23", 0, 0], ["2026-03-24", 0, 0], ["2026-03-25", 0, 0], ["2026-03-26", 0, 0], ["2026-03-27", 3, 1], ["2026-03-28", 1, 1]], [["2026-03-29", 0, 0], ["2026-03-30", 0, 0], ["2026-03-31", 0, 0], ["2026-04-01", 5, 1], ["2026-04-02", 4, 1], ["2026-04-03", 0, 0], ["2026-04-04", 0, 0]], [["2026-04-05", 0, 0], ["2026-04-06", 0, 0], ["2026-04-07", 0, 0], ["2026-04-08", 0, 0], ["2026-04-09", 1, 1], ["2026-04-10", 0, 0], ["2026-04-11", 0, 0]], [["2026-04-12", 14, 2], ["2026-04-13", 0, 0], ["2026-04-14", 3, 1], ["2026-04-15", 2, 1], ["2026-04-16", 1, 1], ["2026-04-17", 2, 1], ["2026-04-18", 2, 1]], [["2026-04-19", 1, 1], ["2026-04-20", 0, 0], ["2026-04-21", 2, 1], ["2026-04-22", 1, 1], ["2026-04-23", 12, 2], ["2026-04-24", 1, 1], ["2026-04-25", 1, 1]], [["2026-04-26", 2, 1], ["2026-04-27", 2, 1], ["2026-04-28", 0, 0], ["2026-04-29", 0, 0], ["2026-04-30", 3, 1], ["2026-05-01", 0, 0], ["2026-05-02", 1, 1]], [["2026-05-03", 0, 0], ["2026-05-04", 2, 1], ["2026-05-05", 0, 0], ["2026-05-06", 3, 1], ["2026-05-07", 0, 0], ["2026-05-08", 0, 0], ["2026-05-09", 1, 1]], [["2026-05-10", 2, 1], ["2026-05-11", 3, 1], ["2026-05-12", 0, 0], ["2026-05-13", 0, 0], ["2026-05-14", 0, 0], ["2026-05-15", 1, 1], ["2026-05-16", 2, 1]], [["2026-05-17", 0, 0], ["2026-05-18", 0, 0], ["2026-05-19", 0, 0], ["2026-05-20", 0, 0], ["2026-05-21", 0, 0], ["2026-05-22", 0, 0], ["2026-05-23", 0, 0]], [["2026-05-24", 0, 0], ["2026-05-25", 4, 1], ["2026-05-26", 3, 1], ["2026-05-27", 0, 0], ["2026-05-28", 0, 0], ["2026-05-29", 0, 0], ["2026-05-30", 0, 0]], [["2026-05-31", 0, 0], ["2026-06-01", 0, 0], ["2026-06-02", 0, 0], ["2026-06-03", 4, 1], ["2026-06-04", 1, 1], ["2026-06-05", 1, 1], ["2026-06-06", 3, 1]], [["2026-06-07", 0, 0], ["2026-06-08", 0, 0], ["2026-06-09", 2, 1], ["2026-06-10", 11, 2], ["2026-06-11", 0, 0], ["2026-06-12", 2, 1], ["2026-06-13", 0, 0]], [["2026-06-14", 0, 0], ["2026-06-15", 0, 0], ["2026-06-16", 0, 0], ["2026-06-17", 0, 0], ["2026-06-18", 0, 0], ["2026-06-19", 0, 0], ["2026-06-20", 1, 1]], [["2026-06-21", 2, 1], ["2026-06-22", 0, 0], ["2026-06-23", 0, 0], ["2026-06-24", 1, 1], ["2026-06-25", 2, 1], ["2026-06-26", 6, 1], ["2026-06-27", 1, 1]], [["2026-06-28", 6, 1], ["2026-06-29", 0, 0], ["2026-06-30", 0, 0], ["2026-07-01", 8, 1], ["2026-07-02", 1, 1], ["2026-07-03", 0, 0], ["2026-07-04", 12, 2]], [["2026-07-05", 4, 1], ["2026-07-06", 7, 1], ["2026-07-07", 2, 1], ["2026-07-08", 12, 2], ["2026-07-09", 86, 4], ["2026-07-10", 5, 1], ["2026-07-11", 36, 4]], [["2026-07-12", 6, 1], ["2026-07-13", 49, 4], ["2026-07-14", 24, 3], ["2026-07-15", 20, 3], ["2026-07-16", 37, 4], ["2026-07-17", 21, 3], ["2026-07-18", 2, 1]], [["2026-07-19", 4, 1], ["2026-07-20", 6, 1], ["2026-07-21", 15, 2], ["2026-07-22", 16, 2], ["2026-07-23", 19, 3], ["2026-07-24", 1, 1], ["2026-07-25", 30, 4]], [["2026-07-26", 10, 2], ["2026-07-27", 3, 1], ["2026-07-28", 2, 1], ["2026-07-29", 14, 2], ["2026-07-30", 9, 1], ["2026-07-31", 2, 1], ["2026-08-01", 3, 1]], [["2026-08-02", 15, 2], ["2026-08-03", 11, 2], ["2026-08-04", 4, 1], ["2026-08-05", 1, 1], ["2026-08-06", 9, 1], ["2026-08-07", 1, 1], ["2026-08-08", 11, 2]], [["2026-08-09", 5, 1], ["2026-08-10", 19, 3], ["2026-08-11", 33, 4], ["2026-08-12", 26, 3], ["2026-08-13", 24, 3], ["2026-08-14", 14, 2], ["2026-08-15", 18, 2]], [["2026-08-16", 8, 1], ["2026-08-17", 11, 2], ["2026-08-18", 10, 2], ["2026-08-19", 21, 3], ["2026-08-20", 17, 2], ["2026-08-21", 3, 1], ["2026-08-22", 1, 1]], [["2026-08-23", 0, 0], ["2026-08-24", 4, 1], ["2026-08-25", 6, 1], ["2026-08-26", 10, 2], ["2026-08-27", 12, 2], ["2026-08-28", 0, 0], ["2026-08-29", 1, 1]], [["2026-08-30", 0, 0], ["2026-08-31", 1, 1], ["2026-09-01", 1, 1], ["2026-09-02", 1, 1], ["2026-09-03", 0, 0], ["2026-09-04", 0, 0], ["2026-09-05", 1, 1]], [["2026-09-06", 0, 0], ["2026-09-07", 1, 1], ["2026-09-08", 0, 0], ["2026-09-09", 0, 0], ["2026-09-10", 0, 0], ["2026-09-11", 7, 1], ["2026-09-12", 1, 1]], [["2026-09-13", 1, 1], ["2026-09-14", 4, 1], ["2026-09-15", 2, 1], ["2026-09-16", 0, 0], ["2026-09-17", 1, 1], ["2026-09-18", 0, 0], ["2026-09-19", 3, 1]], [["2026-09-20", 0, 0], ["2026-09-21", 1, 1], ["2026-09-22", 1, 1], ["2026-09-23", 6, 1], ["2026-09-24", 0, 0], ["2026-09-25", 1, 1], ["2026-09-26", 1, 1]], [["2026-09-27", 4, 1], ["2026-09-28", 4, 1], ["2026-09-29", 0, 0], ["2026-09-30", 7, 1], ["2026-10-01", 4, 1], ["2026-10-02", 4, 1], ["2026-10-03", 3, 1]], [["2026-10-04", 0, 0], ["2026-10-05", 2, 1], ["2026-10-06", 0, 0], ["2026-10-07", 1, 1], ["2026-10-08", 12, 2], ["2026-10-09", 6, 1], ["2026-10-10", 2, 1]], [["2026-10-11", 2, 1], ["2026-10-12", 5, 1], ["2026-10-13", 3, 1], ["2026-10-14", 1, 1], ["2026-10-15", 1, 1], ["2026-10-16", 2, 1], ["2026-10-17", 1, 1]], [["2026-10-18", 1, 1], ["2026-10-19", 6, 1], ["2026-10-20", 2, 1], ["2026-10-21", 5, 1], ["2026-10-22", 8, 1], ["2026-10-23", 0, 0], ["2026-10-24", 3, 1]], [["2026-10-25", 4, 1], ["2026-10-26", 1, 1], ["2026-10-27", 5, 1], ["2026-10-28", 10, 2], ["2026-10-29", 2, 1], ["2026-10-30", 11, 2], ["2026-10-31", 2, 1]], [["2026-11-01", 5, 1], ["2026-11-02", 0, 0], ["2026-11-03", 1, 1], ["2026-11-04", 6, 1], ["2026-11-05", 13, 2], ["2026-11-06", 4, 1], ["2026-11-07", 4, 1]], [["2026-11-08", 2, 1], ["2026-11-09", 1, 1], ["2026-11-10", 4, 1], ["2026-11-11", 1, 1], ["2026-11-12", 6, 1], ["2026-11-13", 2, 1], ["2026-11-14", 0, 0]], [["2026-11-15", 1, 1], ["2026-11-16", 1, 1], ["2026-11-17", 0, 0], ["2026-11-18", 0, 0], ["2026-11-19", 0, 0], ["2026-11-20", 1, 1], ["2026-11-21", 0, 0]], [["2026-11-22", 5, 1], ["2026-11-23", 6, 1], ["2026-11-24", 1, 1], ["2026-11-25", 0, 0], ["2026-11-26", 0, 0], ["2026-11-27", 16, 2], ["2026-11-28", 7, 1]], [["2026-11-29", 6, 1], ["2026-11-30", 1, 1], ["2026-12-01", 9, 1], ["2026-12-02", 2, 1], ["2026-12-03", 0, 0], ["2026-12-04", 0, 0], ["2026-12-05", 0, 0]], [["2026-12-06", 0, 0], ["2026-12-07", 8, 1], ["2026-12-08", 6, 1], ["2026-12-09", 8, 1], ["2026-12-10", 5, 1], ["2026-12-11", 1, 1], ["2026-12-12", 11, 2]], [["2026-12-13", 3, 1], ["2026-12-14", 16, 2], ["2026-12-15", 1, 1], ["2026-12-16", 1, 1], ["2026-12-17", 1, 1], ["2026-12-18", 0, 0], ["2026-12-19", 2, 1]], [["2026-12-20", 2, 1], ["2026-12-21", 0, 0], ["2026-12-22", 9, 1], ["2026-12-23", 21, 3], ["2026-12-24", 9, 1], ["2026-12-25", 1, 1], ["2026-12-26", 1, 1]], [["2026-12-27", 0, 0], ["2026-12-28", 15, 2], ["2026-12-29", 22, 3], ["2026-12-30", 26, 3], ["2026-12-31", 0, 0]]]}, "2025": {"label": "2025", "total": 181, "commits": 126, "prs": 3, "issues": 0, "reviews": 2, "weeks": [[["2025-01-01", 0, 0], ["2025-01-02", 0, 0], ["2025-01-03", 0, 0], ["2025-01-04", 0, 0]], [["2025-01-05", 0, 0], ["2025-01-06", 0, 0], ["2025-01-07", 0, 0], ["2025-01-08", 0, 0], ["2025-01-09", 0, 0], ["2025-01-10", 0, 0], ["2025-01-11", 0, 0]], [["2025-01-12", 0, 0], ["2025-01-13", 0, 0], ["2025-01-14", 0, 0], ["2025-01-15", 0, 0], ["2025-01-16", 0, 0], ["2025-01-17", 0, 0], ["2025-01-18", 0, 0]], [["2025-01-19", 0, 0], ["2025-01-20", 0, 0], ["2025-01-21", 0, 0], ["2025-01-22", 0, 0], ["2025-01-23", 0, 0], ["2025-01-24", 0, 0], ["2025-01-25", 0, 0]], [["2025-01-26", 0, 0], ["2025-01-27", 0, 0], ["2025-01-28", 0, 0], ["2025-01-29", 0, 0], ["2025-01-30", 0, 0], ["2025-01-31", 0, 0], ["2025-02-01", 0, 0]], [["2025-02-02", 0, 0], ["2025-02-03", 0, 0], ["2025-02-04", 0, 0], ["2025-02-05", 0, 0], ["2025-02-06", 0, 0], ["2025-02-07", 0, 0], ["2025-02-08", 0, 0]], [["2025-02-09", 0, 0], ["2025-02-10", 0, 0], ["2025-02-11", 0, 0], ["2025-02-12", 0, 0], ["2025-02-13", 0, 0], ["2025-02-14", 0, 0], ["2025-02-15", 0, 0]], [["2025-02-16", 0, 0], ["2025-02-17", 0, 0], ["2025-02-18", 0, 0], ["2025-02-19", 0, 0], ["2025-02-20", 0, 0], ["2025-02-21", 0, 0], ["2025-02-22", 1, 1]], [["2025-02-23", 0, 0], ["2025-02-24", 0, 0], ["2025-02-25", 0, 0], ["2025-02-26", 0, 0], ["2025-02-27", 0, 0], ["2025-02-28", 0, 0], ["2025-03-01", 0, 0]], [["2025-03-02", 0, 0], ["2025-03-03", 0, 0], ["2025-03-04", 0, 0], ["2025-03-05", 0, 0], ["2025-03-06", 0, 0], ["2025-03-07", 0, 0], ["2025-03-08", 0, 0]], [["2025-03-09", 0, 0], ["2025-03-10", 0, 0], ["2025-03-11", 0, 0], ["2025-03-12", 0, 0], ["2025-03-13", 0, 0], ["2025-03-14", 0, 0], ["2025-03-15", 0, 0]], [["2025-03-16", 0, 0], ["2025-03-17", 0, 0], ["2025-03-18", 0, 0], ["2025-03-19", 0, 0], ["2025-03-20", 0, 0], ["2025-03-21", 0, 0], ["2025-03-22", 0, 0]], [["2025-03-23", 0, 0], ["2025-03-24", 0, 0], ["2025-03-25", 0, 0], ["2025-03-26", 0, 0], ["2025-03-27", 0, 0], ["2025-03-28", 0, 0], ["2025-03-29", 0, 0]], [["2025-03-30", 0, 0], ["2025-03-31", 0, 0], ["2025-04-01", 0, 0], ["2025-04-02", 0, 0], ["2025-04-03", 0, 0], ["2025-04-04", 0, 0], ["2025-04-05", 0, 0]], [["2025-04-06", 0, 0], ["2025-04-07", 0, 0], ["2025-04-08", 0, 0], ["2025-04-09", 0, 0], ["2025-04-10", 0, 0], ["2025-04-11", 0, 0], ["2025-04-12", 0, 0]], [["2025-04-13", 0, 0], ["2025-04-14", 0, 0], ["2025-04-15", 0, 0], ["2025-04-16", 0, 0], ["2025-04-17", 0, 0], ["2025-04-18", 0, 0], ["2025-04-19", 0, 0]], [["2025-04-20", 0, 0], ["2025-04-21", 0, 0], ["2025-04-22", 0, 0], ["2025-04-23", 0, 0], ["2025-04-24", 0, 0], ["2025-04-25", 0, 0], ["2025-04-26", 0, 0]], [["2025-04-27", 0, 0], ["2025-04-28", 0, 0], ["2025-04-29", 0, 0], ["2025-04-30", 0, 0], ["2025-05-01", 0, 0], ["2025-05-02", 0, 0], ["2025-05-03", 0, 0]], [["2025-05-04", 0, 0], ["2025-05-05", 0, 0], ["2025-05-06", 0, 0], ["2025-05-07", 0, 0], ["2025-05-08", 0, 0], ["2025-05-09", 0, 0], ["2025-05-10", 0, 0]], [["2025-05-11", 0, 0], ["2025-05-12", 0, 0], ["2025-05-13", 0, 0], ["2025-05-14", 0, 0], ["2025-05-15", 0, 0], ["2025-05-16", 0, 0], ["2025-05-17", 0, 0]], [["2025-05-18", 0, 0], ["2025-05-19", 0, 0], ["2025-05-20", 0, 0], ["2025-05-21", 0, 0], ["2025-05-22", 0, 0], ["2025-05-23", 0, 0], ["2025-05-24", 0, 0]], [["2025-05-25", 0, 0], ["2025-05-26", 2, 1], ["2025-05-27", 3, 1], ["2025-05-28", 0, 0], ["2025-05-29", 0, 0], ["2025-05-30", 0, 0], ["2025-05-31", 0, 0]], [["2025-06-01", 1, 1], ["2025-06-02", 0, 0], ["2025-06-03", 0, 0], ["2025-06-04", 0, 0], ["2025-06-05", 0, 0], ["2025-06-06", 0, 0], ["2025-06-07", 0, 0]], [["2025-06-08", 0, 0], ["2025-06-09", 0, 0], ["2025-06-10", 0, 0], ["2025-06-11", 0, 0], ["2025-06-12", 0, 0], ["2025-06-13", 0, 0], ["2025-06-14", 0, 0]], [["2025-06-15", 0, 0], ["2025-06-16", 0, 0], ["2025-06-17", 0, 0], ["2025-06-18", 0, 0], ["2025-06-19", 11, 4], ["2025-06-20", 0, 0], ["2025-06-21", 0, 0]], [["2025-06-22", 0, 0], ["2025-06-23", 4, 2], ["2025-06-24", 1, 1], ["2025-06-25", 17, 4], ["2025-06-26", 1, 1], ["2025-06-27", 1, 1], ["2025-06-28", 0, 0]], [["2025-06-29", 0, 0], ["2025-06-30", 0, 0], ["2025-07-01", 0, 0], ["2025-07-02", 0, 0], ["2025-07-03", 0, 0], ["2025-07-04", 4, 2], ["2025-07-05", 19, 4]], [["2025-07-06", 3, 1], ["2025-07-07", 0, 0], ["2025-07-08", 0, 0], ["2025-07-09", 5, 2], ["2025-07-10", 4, 2], ["2025-07-11", 13, 4], ["2025-07-12", 0, 0]], [["2025-07-13", 0, 0], ["2025-07-14", 0, 0], ["2025-07-15", 0, 0], ["2025-07-16", 0, 0], ["2025-07-17", 3, 1], ["2025-07-18", 7, 3], ["2025-07-19", 4, 2]], [["2025-07-20", 3, 1], ["2025-07-21", 3, 1], ["2025-07-22", 0, 0], ["2025-07-23", 3, 1], ["2025-07-24", 1, 1], ["2025-07-25", 10, 4], ["2025-07-26", 0, 0]], [["2025-07-27", 8, 3], ["2025-07-28", 0, 0], ["2025-07-29", 0, 0], ["2025-07-30", 0, 0], ["2025-07-31", 0, 0], ["2025-08-01", 0, 0], ["2025-08-02", 0, 0]], [["2025-08-03", 0, 0], ["2025-08-04", 0, 0], ["2025-08-05", 1, 1], ["2025-08-06", 1, 1], ["2025-08-07", 0, 0], ["2025-08-08", 7, 3], ["2025-08-09", 1, 1]], [["2025-08-10", 1, 1], ["2025-08-11", 1, 1], ["2025-08-12", 0, 0], ["2025-08-13", 3, 1], ["2025-08-14", 0, 0], ["2025-08-15", 0, 0], ["2025-08-16", 0, 0]], [["2025-08-17", 0, 0], ["2025-08-18", 0, 0], ["2025-08-19", 0, 0], ["2025-08-20", 2, 1], ["2025-08-21", 0, 0], ["2025-08-22", 0, 0], ["2025-08-23", 0, 0]], [["2025-08-24", 1, 1], ["2025-08-25", 2, 1], ["2025-08-26", 0, 0], ["2025-08-27", 0, 0], ["2025-08-28", 0, 0], ["2025-08-29", 0, 0], ["2025-08-30", 0, 0]], [["2025-08-31", 0, 0], ["2025-09-01", 0, 0], ["2025-09-02", 0, 0], ["2025-09-03", 0, 0], ["2025-09-04", 0, 0], ["2025-09-05", 0, 0], ["2025-09-06", 0, 0]], [["2025-09-07", 0, 0], ["2025-09-08", 0, 0], ["2025-09-09", 0, 0], ["2025-09-10", 0, 0], ["2025-09-11", 0, 0], ["2025-09-12", 0, 0], ["2025-09-13", 6, 2]], [["2025-09-14", 0, 0], ["2025-09-15", 0, 0], ["2025-09-16", 0, 0], ["2025-09-17", 0, 0], ["2025-09-18", 0, 0], ["2025-09-19", 0, 0], ["2025-09-20", 0, 0]], [["2025-09-21", 0, 0], ["2025-09-22", 0, 0], ["2025-09-23", 0, 0], ["2025-09-24", 0, 0], ["2025-09-25", 0, 0], ["2025-09-26", 0, 0], ["2025-09-27", 0, 0]], [["2025-09-28", 0, 0], ["2025-09-29", 0, 0], ["2025-09-30", 0, 0], ["2025-10-01", 0, 0], ["2025-10-02", 0, 0], ["2025-10-03", 0, 0], ["2025-10-04", 0, 0]], [["2025-10-05", 0, 0], ["2025-10-06", 0, 0], ["2025-10-07", 0, 0], ["2025-10-08", 0, 0], ["2025-10-09", 0, 0], ["2025-10-10", 0, 0], ["2025-10-11", 0, 0]], [["2025-10-12", 0, 0], ["2025-10-13", 0, 0], ["2025-10-14", 0, 0], ["2025-10-15", 0, 0], ["2025-10-16", 2, 1], ["2025-10-17", 3, 1], ["2025-10-18", 0, 0]], [["2025-10-19", 3, 1], ["2025-10-20", 4, 2], ["2025-10-21", 0, 0], ["2025-10-22", 0, 0], ["2025-10-23", 0, 0], ["2025-10-24", 1, 1], ["2025-10-25", 2, 1]], [["2025-10-26", 0, 0], ["2025-10-27", 6, 2], ["2025-10-28", 1, 1], ["2025-10-29", 0, 0], ["2025-10-30", 0, 0], ["2025-10-31", 0, 0], ["2025-11-01", 0, 0]], [["2025-11-02", 0, 0], ["2025-11-03", 1, 1], ["2025-11-04", 0, 0], ["2025-11-05", 0, 0], ["2025-11-06", 0, 0], ["2025-11-07", 0, 0], ["2025-11-08", 0, 0]], [["2025-11-09", 0, 0], ["2025-11-10", 0, 0], ["2025-11-11", 0, 0], ["2025-11-12", 0, 0], ["2025-11-13", 0, 0], ["2025-11-14", 0, 0], ["2025-11-15", 0, 0]], [["2025-11-16", 0, 0], ["2025-11-17", 0, 0], ["2025-11-18", 0, 0], ["2025-11-19", 0, 0], ["2025-11-20", 0, 0], ["2025-11-21", 0, 0], ["2025-11-22", 0, 0]], [["2025-11-23", 0, 0], ["2025-11-24", 0, 0], ["2025-11-25", 0, 0], ["2025-11-26", 0, 0], ["2025-11-27", 0, 0], ["2025-11-28", 0, 0], ["2025-11-29", 0, 0]], [["2025-11-30", 0, 0], ["2025-12-01", 0, 0], ["2025-12-02", 0, 0], ["2025-12-03", 0, 0], ["2025-12-04", 0, 0], ["2025-12-05", 0, 0], ["2025-12-06", 0, 0]], [["2025-12-07", 0, 0], ["2025-12-08", 0, 0], ["2025-12-09", 0, 0], ["2025-12-10", 0, 0], ["2025-12-11", 0, 0], ["2025-12-12", 0, 0], ["2025-12-13", 0, 0]], [["2025-12-14", 0, 0], ["2025-12-15", 0, 0], ["2025-12-16", 0, 0], ["2025-12-17", 0, 0], ["2025-12-18", 0, 0], ["2025-12-19", 0, 0], ["2025-12-20", 0, 0]], [["2025-12-21", 0, 0], ["2025-12-22", 0, 0], ["2025-12-23", 0, 0], ["2025-12-24", 0, 0], ["2025-12-25", 0, 0], ["2025-12-26", 0, 0], ["2025-12-27", 0, 0]], [["2025-12-28", 0, 0], ["2025-12-29", 0, 0], ["2025-12-30", 0, 0], ["2025-12-31", 0, 0]]]}, "2024": {"label": "2024", "total": 1, "commits": 0, "prs": 0, "issues": 0, "reviews": 0, "weeks": [[["2024-01-01", 0, 0], ["2024-01-02", 0, 0], ["2024-01-03", 0, 0], ["2024-01-04", 0, 0], ["2024-01-05", 0, 0], ["2024-01-06", 0, 0]], [["2024-01-07", 0, 0], ["2024-01-08", 0, 0], ["2024-01-09", 0, 0], ["2024-01-10", 0, 0], ["2024-01-11", 0, 0], ["2024-01-12", 0, 0], ["2024-01-13", 0, 0]], [["2024-01-14", 0, 0], ["2024-01-15", 0, 0], ["2024-01-16", 0, 0], ["2024-01-17", 0, 0], ["2024-01-18", 0, 0], ["2024-01-19", 0, 0], ["2024-01-20", 0, 0]], [["2024-01-21", 0, 0], ["2024-01-22", 0, 0], ["2024-01-23", 0, 0], ["2024-01-24", 0, 0], ["2024-01-25", 0, 0], ["2024-01-26", 0, 0], ["2024-01-27", 0, 0]], [["2024-01-28", 0, 0], ["2024-01-29", 0, 0], ["2024-01-30", 0, 0], ["2024-01-31", 0, 0], ["2024-02-01", 0, 0], ["2024-02-02", 0, 0], ["2024-02-03", 0, 0]], [["2024-02-04", 0, 0], ["2024-02-05", 0, 0], ["2024-02-06", 0, 0], ["2024-02-07", 0, 0], ["2024-02-08", 0, 0], ["2024-02-09", 0, 0], ["2024-02-10", 0, 0]], [["2024-02-11", 0, 0], ["2024-02-12", 0, 0], ["2024-02-13", 0, 0], ["2024-02-14", 0, 0], ["2024-02-15", 0, 0], ["2024-02-16", 0, 0], ["2024-02-17", 0, 0]], [["2024-02-18", 0, 0], ["2024-02-19", 0, 0], ["2024-02-20", 0, 0], ["2024-02-21", 0, 0], ["2024-02-22", 0, 0], ["2024-02-23", 0, 0], ["2024-02-24", 0, 0]], [["2024-02-25", 0, 0], ["2024-02-26", 0, 0], ["2024-02-27", 0, 0], ["2024-02-28", 0, 0], ["2024-02-29", 0, 0], ["2024-03-01", 0, 0], ["2024-03-02", 0, 0]], [["2024-03-03", 0, 0], ["2024-03-04", 0, 0], ["2024-03-05", 0, 0], ["2024-03-06", 0, 0], ["2024-03-07", 0, 0], ["2024-03-08", 0, 0], ["2024-03-09", 0, 0]], [["2024-03-10", 0, 0], ["2024-03-11", 0, 0], ["2024-03-12", 0, 0], ["2024-03-13", 0, 0], ["2024-03-14", 0, 0], ["2024-03-15", 0, 0], ["2024-03-16", 0, 0]], [["2024-03-17", 0, 0], ["2024-03-18", 0, 0], ["2024-03-19", 0, 0], ["2024-03-20", 0, 0], ["2024-03-21", 0, 0], ["2024-03-22", 1, 4], ["2024-03-23", 0, 0]], [["2024-03-24", 0, 0], ["2024-03-25", 0, 0], ["2024-03-26", 0, 0], ["2024-03-27", 0, 0], ["2024-03-28", 0, 0], ["2024-03-29", 0, 0], ["2024-03-30", 0, 0]], [["2024-03-31", 0, 0], ["2024-04-01", 0, 0], ["2024-04-02", 0, 0], ["2024-04-03", 0, 0], ["2024-04-04", 0, 0], ["2024-04-05", 0, 0], ["2024-04-06", 0, 0]], [["2024-04-07", 0, 0], ["2024-04-08", 0, 0], ["2024-04-09", 0, 0], ["2024-04-10", 0, 0], ["2024-04-11", 0, 0], ["2024-04-12", 0, 0], ["2024-04-13", 0, 0]], [["2024-04-14", 0, 0], ["2024-04-15", 0, 0], ["2024-04-16", 0, 0], ["2024-04-17", 0, 0], ["2024-04-18", 0, 0], ["2024-04-19", 0, 0], ["2024-04-20", 0, 0]], [["2024-04-21", 0, 0], ["2024-04-22", 0, 0], ["2024-04-23", 0, 0], ["2024-04-24", 0, 0], ["2024-04-25", 0, 0], ["2024-04-26", 0, 0], ["2024-04-27", 0, 0]], [["2024-04-28", 0, 0], ["2024-04-29", 0, 0], ["2024-04-30", 0, 0], ["2024-05-01", 0, 0], ["2024-05-02", 0, 0], ["2024-05-03", 0, 0], ["2024-05-04", 0, 0]], [["2024-05-05", 0, 0], ["2024-05-06", 0, 0], ["2024-05-07", 0, 0], ["2024-05-08", 0, 0], ["2024-05-09", 0, 0], ["2024-05-10", 0, 0], ["2024-05-11", 0, 0]], [["2024-05-12", 0, 0], ["2024-05-13", 0, 0], ["2024-05-14", 0, 0], ["2024-05-15", 0, 0], ["2024-05-16", 0, 0], ["2024-05-17", 0, 0], ["2024-05-18", 0, 0]], [["2024-05-19", 0, 0], ["2024-05-20", 0, 0], ["2024-05-21", 0, 0], ["2024-05-22", 0, 0], ["2024-05-23", 0, 0], ["2024-05-24", 0, 0], ["2024-05-25", 0, 0]], [["2024-05-26", 0, 0], ["2024-05-27", 0, 0], ["2024-05-28", 0, 0], ["2024-05-29", 0, 0], ["2024-05-30", 0, 0], ["2024-05-31", 0, 0], ["2024-06-01", 0, 0]], [["2024-06-02", 0, 0], ["2024-06-03", 0, 0], ["2024-06-04", 0, 0], ["2024-06-05", 0, 0], ["2024-06-06", 0, 0], ["2024-06-07", 0, 0], ["2024-06-08", 0, 0]], [["2024-06-09", 0, 0], ["2024-06-10", 0, 0], ["2024-06-11", 0, 0], ["2024-06-12", 0, 0], ["2024-06-13", 0, 0], ["2024-06-14", 0, 0], ["2024-06-15", 0, 0]], [["2024-06-16", 0, 0], ["2024-06-17", 0, 0], ["2024-06-18", 0, 0], ["2024-06-19", 0, 0], ["2024-06-20", 0, 0], ["2024-06-21", 0, 0], ["2024-06-22", 0, 0]], [["2024-06-23", 0, 0], ["2024-06-24", 0, 0], ["2024-06-25", 0, 0], ["2024-06-26", 0, 0], ["2024-06-27", 0, 0], ["2024-06-28", 0, 0], ["2024-06-29", 0, 0]], [["2024-06-30", 0, 0], ["2024-07-01", 0, 0], ["2024-07-02", 0, 0], ["2024-07-03", 0, 0], ["2024-07-04", 0, 0], ["2024-07-05", 0, 0], ["2024-07-06", 0, 0]], [["2024-07-07", 0, 0], ["2024-07-08", 0, 0], ["2024-07-09", 0, 0], ["2024-07-10", 0, 0], ["2024-07-11", 0, 0], ["2024-07-12", 0, 0], ["2024-07-13", 0, 0]], [["2024-07-14", 0, 0], ["2024-07-15", 0, 0], ["2024-07-16", 0, 0], ["2024-07-17", 0, 0], ["2024-07-18", 0, 0], ["2024-07-19", 0, 0], ["2024-07-20", 0, 0]], [["2024-07-21", 0, 0], ["2024-07-22", 0, 0], ["2024-07-23", 0, 0], ["2024-07-24", 0, 0], ["2024-07-25", 0, 0], ["2024-07-26", 0, 0], ["2024-07-27", 0, 0]], [["2024-07-28", 0, 0], ["2024-07-29", 0, 0], ["2024-07-30", 0, 0], ["2024-07-31", 0, 0], ["2024-08-01", 0, 0], ["2024-08-02", 0, 0], ["2024-08-03", 0, 0]], [["2024-08-04", 0, 0], ["2024-08-05", 0, 0], ["2024-08-06", 0, 0], ["2024-08-07", 0, 0], ["2024-08-08", 0, 0], ["2024-08-09", 0, 0], ["2024-08-10", 0, 0]], [["2024-08-11", 0, 0], ["2024-08-12", 0, 0], ["2024-08-13", 0, 0], ["2024-08-14", 0, 0], ["2024-08-15", 0, 0], ["2024-08-16", 0, 0], ["2024-08-17", 0, 0]], [["2024-08-18", 0, 0], ["2024-08-19", 0, 0], ["2024-08-20", 0, 0], ["2024-08-21", 0, 0], ["2024-08-22", 0, 0], ["2024-08-23", 0, 0], ["2024-08-24", 0, 0]], [["2024-08-25", 0, 0], ["2024-08-26", 0, 0], ["2024-08-27", 0, 0], ["2024-08-28", 0, 0], ["2024-08-29", 0, 0], ["2024-08-30", 0, 0], ["2024-08-31", 0, 0]], [["2024-09-01", 0, 0], ["2024-09-02", 0, 0], ["2024-09-03", 0, 0], ["2024-09-04", 0, 0], ["2024-09-05", 0, 0], ["2024-09-06", 0, 0], ["2024-09-07", 0, 0]], [["2024-09-08", 0, 0], ["2024-09-09", 0, 0], ["2024-09-10", 0, 0], ["2024-09-11", 0, 0], ["2024-09-12", 0, 0], ["2024-09-13", 0, 0], ["2024-09-14", 0, 0]], [["2024-09-15", 0, 0], ["2024-09-16", 0, 0], ["2024-09-17", 0, 0], ["2024-09-18", 0, 0], ["2024-09-19", 0, 0], ["2024-09-20", 0, 0], ["2024-09-21", 0, 0]], [["2024-09-22", 0, 0], ["2024-09-23", 0, 0], ["2024-09-24", 0, 0], ["2024-09-25", 0, 0], ["2024-09-26", 0, 0], ["2024-09-27", 0, 0], ["2024-09-28", 0, 0]], [["2024-09-29", 0, 0], ["2024-09-30", 0, 0], ["2024-10-01", 0, 0], ["2024-10-02", 0, 0], ["2024-10-03", 0, 0], ["2024-10-04", 0, 0], ["2024-10-05", 0, 0]], [["2024-10-06", 0, 0], ["2024-10-07", 0, 0], ["2024-10-08", 0, 0], ["2024-10-09", 0, 0], ["2024-10-10", 0, 0], ["2024-10-11", 0, 0], ["2024-10-12", 0, 0]], [["2024-10-13", 0, 0], ["2024-10-14", 0, 0], ["2024-10-15", 0, 0], ["2024-10-16", 0, 0], ["2024-10-17", 0, 0], ["2024-10-18", 0, 0], ["2024-10-19", 0, 0]], [["2024-10-20", 0, 0], ["2024-10-21", 0, 0], ["2024-10-22", 0, 0], ["2024-10-23", 0, 0], ["2024-10-24", 0, 0], ["2024-10-25", 0, 0], ["2024-10-26", 0, 0]], [["2024-10-27", 0, 0], ["2024-10-28", 0, 0], ["2024-10-29", 0, 0], ["2024-10-30", 0, 0], ["2024-10-31", 0, 0], ["2024-11-01", 0, 0], ["2024-11-02", 0, 0]], [["2024-11-03", 0, 0], ["2024-11-04", 0, 0], ["2024-11-05", 0, 0], ["2024-11-06", 0, 0], ["2024-11-07", 0, 0], ["2024-11-08", 0, 0], ["2024-11-09", 0, 0]], [["2024-11-10", 0, 0], ["2024-11-11", 0, 0], ["2024-11-12", 0, 0], ["2024-11-13", 0, 0], ["2024-11-14", 0, 0], ["2024-11-15", 0, 0], ["2024-11-16", 0, 0]], [["2024-11-17", 0, 0], ["2024-11-18", 0, 0], ["2024-11-19", 0, 0], ["2024-11-20", 0, 0], ["2024-11-21", 0, 0], ["2024-11-22", 0, 0], ["2024-11-23", 0, 0]], [["2024-11-24", 0, 0], ["2024-11-25", 0, 0], ["2024-11-26", 0, 0], ["2024-11-27", 0, 0], ["2024-11-28", 0, 0], ["2024-11-29", 0, 0], ["2024-11-30", 0, 0]], [["2024-12-01", 0, 0], ["2024-12-02", 0, 0], ["2024-12-03", 0, 0], ["2024-12-04", 0, 0], ["2024-12-05", 0, 0], ["2024-12-06", 0, 0], ["2024-12-07", 0, 0]], [["2024-12-08", 0, 0], ["2024-12-09", 0, 0], ["2024-12-10", 0, 0], ["2024-12-11", 0, 0], ["2024-12-12", 0, 0], ["2024-12-13", 0, 0], ["2024-12-14", 0, 0]], [["2024-12-15", 0, 0], ["2024-12-16", 0, 0], ["2024-12-17", 0, 0], ["2024-12-18", 0, 0], ["2024-12-19", 0, 0], ["2024-12-20", 0, 0], ["2024-12-21", 0, 0]], [["2024-12-22", 0, 0], ["2024-12-23", 0, 0], ["2024-12-24", 0, 0], ["2024-12-25", 0, 0], ["2024-12-26", 0, 0], ["2024-12-27", 0, 0], ["2024-12-28", 0, 0]], [["2024-12-29", 0, 0], ["2024-12-30", 0, 0], ["2024-12-31", 0, 0]]]}};

export const CONTRIBUTION_WEEKS: ContributionDay[][] = [[["2027-01-01", 3, 4], ["2027-01-02", 0, 0]], [["2027-01-03", 0, 0], ["2027-01-04", 0, 0], ["2027-01-05", 0, 0], ["2027-01-06", 0, 0], ["2027-01-07", 0, 0], ["2027-01-08", 0, 0], ["2027-01-09", 0, 0]], [["2027-01-10", 0, 0], ["2027-01-11", 0, 0], ["2027-01-12", 0, 0], ["2027-01-13", 0, 0], ["2027-01-14", 0, 0], ["2027-01-15", 0, 0], ["2027-01-16", 0, 0]], [["2027-01-17", 0, 0], ["2027-01-18", 0, 0], ["2027-01-19", 0, 0], ["2027-01-20", 0, 0], ["2027-01-21", 0, 0], ["2027-01-22", 0, 0], ["2027-01-23", 0, 0]], [["2027-01-24", 0, 0], ["2027-01-25", 0, 0], ["2027-01-26", 0, 0], ["2027-01-27", 0, 0], ["2027-01-28", 0, 0], ["2027-01-29", 0, 0], ["2027-01-30", 0, 0]], [["2027-01-31", 0, 0], ["2027-02-01", 0, 0], ["2027-02-02", 0, 0], ["2027-02-03", 0, 0], ["2027-02-04", 0, 0], ["2027-02-05", 0, 0], ["2027-02-06", 0, 0]], [["2027-02-07", 0, 0], ["2027-02-08", 0, 0], ["2027-02-09", 0, 0], ["2027-02-10", 0, 0], ["2027-02-11", 0, 0], ["2027-02-12", 0, 0], ["2027-02-13", 0, 0]], [["2027-02-14", 0, 0], ["2027-02-15", 0, 0], ["2027-02-16", 0, 0], ["2027-02-17", 0, 0], ["2027-02-18", 0, 0], ["2027-02-19", 0, 0], ["2027-02-20", 0, 0]], [["2027-02-21", 0, 0], ["2027-02-22", 0, 0], ["2027-02-23", 0, 0], ["2027-02-24", 0, 0], ["2027-02-25", 0, 0], ["2027-02-26", 0, 0], ["2027-02-27", 0, 0]], [["2027-02-28", 0, 0], ["2027-03-01", 0, 0], ["2027-03-02", 0, 0], ["2027-03-03", 0, 0], ["2027-03-04", 0, 0], ["2027-03-05", 0, 0], ["2027-03-06", 0, 0]], [["2027-03-07", 0, 0], ["2027-03-08", 0, 0], ["2027-03-09", 0, 0], ["2027-03-10", 0, 0], ["2027-03-11", 0, 0], ["2027-03-12", 0, 0], ["2027-03-13", 0, 0]], [["2027-03-14", 0, 0], ["2027-03-15", 0, 0], ["2027-03-16", 0, 0], ["2027-03-17", 0, 0], ["2027-03-18", 0, 0], ["2027-03-19", 0, 0], ["2027-03-20", 0, 0]], [["2027-03-21", 0, 0], ["2027-03-22", 0, 0], ["2027-03-23", 0, 0], ["2027-03-24", 0, 0], ["2027-03-25", 0, 0], ["2027-03-26", 0, 0], ["2027-03-27", 0, 0]], [["2027-03-28", 0, 0], ["2027-03-29", 0, 0], ["2027-03-30", 0, 0], ["2027-03-31", 0, 0], ["2027-04-01", 0, 0], ["2027-04-02", 0, 0], ["2027-04-03", 0, 0]], [["2027-04-04", 0, 0], ["2027-04-05", 0, 0], ["2027-04-06", 0, 0], ["2027-04-07", 0, 0], ["2027-04-08", 0, 0], ["2027-04-09", 0, 0], ["2027-04-10", 0, 0]], [["2027-04-11", 0, 0], ["2027-04-12", 0, 0], ["2027-04-13", 0, 0], ["2027-04-14", 0, 0], ["2027-04-15", 0, 0], ["2027-04-16", 0, 0], ["2027-04-17", 0, 0]], [["2027-04-18", 0, 0], ["2027-04-19", 0, 0], ["2027-04-20", 0, 0], ["2027-04-21", 0, 0], ["2027-04-22", 0, 0], ["2027-04-23", 0, 0], ["2027-04-24", 0, 0]], [["2027-04-25", 0, 0], ["2027-04-26", 0, 0], ["2027-04-27", 0, 0], ["2027-04-28", 0, 0], ["2027-04-29", 0, 0], ["2027-04-30", 0, 0], ["2027-05-01", 0, 0]], [["2027-05-02", 0, 0], ["2027-05-03", 0, 0], ["2027-05-04", 0, 0], ["2027-05-05", 0, 0], ["2027-05-06", 0, 0], ["2027-05-07", 0, 0], ["2027-05-08", 0, 0]], [["2027-05-09", 0, 0], ["2027-05-10", 0, 0], ["2027-05-11", 0, 0], ["2027-05-12", 0, 0], ["2027-05-13", 0, 0], ["2027-05-14", 0, 0], ["2027-05-15", 0, 0]], [["2027-05-16", 0, 0], ["2027-05-17", 0, 0], ["2027-05-18", 0, 0], ["2027-05-19", 0, 0], ["2027-05-20", 0, 0], ["2027-05-21", 0, 0], ["2027-05-22", 0, 0]], [["2027-05-23", 0, 0], ["2027-05-24", 0, 0], ["2027-05-25", 0, 0], ["2027-05-26", 0, 0], ["2027-05-27", 0, 0], ["2027-05-28", 0, 0], ["2027-05-29", 0, 0]], [["2027-05-30", 0, 0], ["2027-05-31", 0, 0], ["2027-06-01", 0, 0], ["2027-06-02", 0, 0], ["2027-06-03", 0, 0], ["2027-06-04", 0, 0], ["2027-06-05", 0, 0]], [["2027-06-06", 0, 0], ["2027-06-07", 0, 0], ["2027-06-08", 0, 0], ["2027-06-09", 0, 0], ["2027-06-10", 0, 0], ["2027-06-11", 0, 0], ["2027-06-12", 0, 0]], [["2027-06-13", 0, 0], ["2027-06-14", 0, 0], ["2027-06-15", 0, 0], ["2027-06-16", 0, 0], ["2027-06-17", 0, 0], ["2027-06-18", 0, 0], ["2027-06-19", 0, 0]], [["2027-06-20", 0, 0], ["2027-06-21", 0, 0], ["2027-06-22", 0, 0], ["2027-06-23", 0, 0], ["2027-06-24", 0, 0], ["2027-06-25", 0, 0], ["2027-06-26", 0, 0]], [["2027-06-27", 0, 0], ["2027-06-28", 0, 0], ["2027-06-29", 0, 0], ["2027-06-30", 0, 0], ["2027-07-01", 0, 0], ["2027-07-02", 0, 0], ["2027-07-03", 0, 0]], [["2027-07-04", 0, 0], ["2027-07-05", 0, 0], ["2027-07-06", 0, 0], ["2027-07-07", 0, 0], ["2027-07-08", 0, 0], ["2027-07-09", 0, 0], ["2027-07-10", 0, 0]], [["2027-07-11", 0, 0], ["2027-07-12", 0, 0], ["2027-07-13", 0, 0], ["2027-07-14", 0, 0], ["2027-07-15", 0, 0], ["2027-07-16", 0, 0], ["2027-07-17", 0, 0]], [["2027-07-18", 0, 0], ["2027-07-19", 0, 0], ["2027-07-20", 0, 0], ["2027-07-21", 0, 0], ["2027-07-22", 0, 0], ["2027-07-23", 0, 0], ["2027-07-24", 0, 0]], [["2027-07-25", 0, 0], ["2027-07-26", 0, 0], ["2027-07-27", 0, 0], ["2027-07-28", 0, 0], ["2027-07-29", 0, 0], ["2027-07-30", 0, 0], ["2027-07-31", 0, 0]], [["2027-08-01", 0, 0], ["2027-08-02", 0, 0], ["2027-08-03", 0, 0], ["2027-08-04", 0, 0], ["2027-08-05", 0, 0], ["2027-08-06", 0, 0], ["2027-08-07", 0, 0]], [["2027-08-08", 0, 0], ["2027-08-09", 0, 0], ["2027-08-10", 0, 0], ["2027-08-11", 0, 0], ["2027-08-12", 0, 0], ["2027-08-13", 0, 0], ["2027-08-14", 0, 0]], [["2027-08-15", 0, 0], ["2027-08-16", 0, 0], ["2027-08-17", 0, 0], ["2027-08-18", 0, 0], ["2027-08-19", 0, 0], ["2027-08-20", 0, 0], ["2027-08-21", 0, 0]], [["2027-08-22", 0, 0], ["2027-08-23", 0, 0], ["2027-08-24", 0, 0], ["2027-08-25", 0, 0], ["2027-08-26", 0, 0], ["2027-08-27", 0, 0], ["2027-08-28", 0, 0]], [["2027-08-29", 0, 0], ["2027-08-30", 0, 0], ["2027-08-31", 0, 0], ["2027-09-01", 0, 0], ["2027-09-02", 0, 0], ["2027-09-03", 0, 0], ["2027-09-04", 0, 0]], [["2027-09-05", 0, 0], ["2027-09-06", 0, 0], ["2027-09-07", 0, 0], ["2027-09-08", 0, 0], ["2027-09-09", 0, 0], ["2027-09-10", 0, 0], ["2027-09-11", 0, 0]], [["2027-09-12", 0, 0], ["2027-09-13", 0, 0], ["2027-09-14", 0, 0], ["2027-09-15", 0, 0], ["2027-09-16", 0, 0], ["2027-09-17", 0, 0], ["2027-09-18", 0, 0]], [["2027-09-19", 0, 0], ["2027-09-20", 0, 0], ["2027-09-21", 0, 0], ["2027-09-22", 0, 0], ["2027-09-23", 0, 0], ["2027-09-24", 0, 0], ["2027-09-25", 0, 0]], [["2027-09-26", 0, 0], ["2027-09-27", 0, 0], ["2027-09-28", 0, 0], ["2027-09-29", 0, 0], ["2027-09-30", 0, 0], ["2027-10-01", 0, 0], ["2027-10-02", 0, 0]], [["2027-10-03", 0, 0], ["2027-10-04", 0, 0], ["2027-10-05", 0, 0], ["2027-10-06", 0, 0], ["2027-10-07", 0, 0], ["2027-10-08", 0, 0], ["2027-10-09", 0, 0]], [["2027-10-10", 0, 0], ["2027-10-11", 0, 0], ["2027-10-12", 0, 0], ["2027-10-13", 0, 0], ["2027-10-14", 0, 0], ["2027-10-15", 0, 0], ["2027-10-16", 0, 0]], [["2027-10-17", 0, 0], ["2027-10-18", 0, 0], ["2027-10-19", 0, 0], ["2027-10-20", 0, 0], ["2027-10-21", 0, 0], ["2027-10-22", 0, 0], ["2027-10-23", 0, 0]], [["2027-10-24", 0, 0], ["2027-10-25", 0, 0], ["2027-10-26", 0, 0], ["2027-10-27", 0, 0], ["2027-10-28", 0, 0], ["2027-10-29", 0, 0], ["2027-10-30", 0, 0]], [["2027-10-31", 0, 0], ["2027-11-01", 0, 0], ["2027-11-02", 0, 0], ["2027-11-03", 0, 0], ["2027-11-04", 0, 0], ["2027-11-05", 0, 0], ["2027-11-06", 0, 0]], [["2027-11-07", 0, 0], ["2027-11-08", 0, 0], ["2027-11-09", 0, 0], ["2027-11-10", 0, 0], ["2027-11-11", 0, 0], ["2027-11-12", 0, 0], ["2027-11-13", 0, 0]], [["2027-11-14", 0, 0], ["2027-11-15", 0, 0], ["2027-11-16", 0, 0], ["2027-11-17", 0, 0], ["2027-11-18", 0, 0], ["2027-11-19", 0, 0], ["2027-11-20", 0, 0]], [["2027-11-21", 0, 0], ["2027-11-22", 0, 0], ["2027-11-23", 0, 0], ["2027-11-24", 0, 0], ["2027-11-25", 0, 0], ["2027-11-26", 0, 0], ["2027-11-27", 0, 0]], [["2027-11-28", 0, 0], ["2027-11-29", 0, 0], ["2027-11-30", 0, 0], ["2027-12-01", 0, 0], ["2027-12-02", 0, 0], ["2027-12-03", 0, 0], ["2027-12-04", 0, 0]], [["2027-12-05", 0, 0], ["2027-12-06", 0, 0], ["2027-12-07", 0, 0], ["2027-12-08", 0, 0], ["2027-12-09", 0, 0], ["2027-12-10", 0, 0], ["2027-12-11", 0, 0]], [["2027-12-12", 0, 0], ["2027-12-13", 0, 0], ["2027-12-14", 0, 0], ["2027-12-15", 0, 0], ["2027-12-16", 0, 0], ["2027-12-17", 0, 0], ["2027-12-18", 0, 0]], [["2027-12-19", 0, 0], ["2027-12-20", 0, 0], ["2027-12-21", 0, 0], ["2027-12-22", 0, 0], ["2027-12-23", 0, 0], ["2027-12-24", 0, 0], ["2027-12-25", 0, 0]], [["2027-12-26", 0, 0], ["2027-12-27", 0, 0], ["2027-12-28", 0, 0], ["2027-12-29", 0, 0], ["2027-12-30", 0, 0], ["2027-12-31", 0, 0]]];
