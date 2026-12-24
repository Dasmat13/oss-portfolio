export interface PullRequest {
  number: number;
  repo: string;
  title: string;
  url: string;
  state: 'merged' | 'open' | 'closed';
  draft?: boolean;
  created_at: string;
  updated_at: string;
  sig: string;
  tech: string;
  impact?: string;
  labels?: string[];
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
}

export interface CliTool {
  name: string;
  repo: string;
  installCmd: string;
  description: string;
  tech: string[];
  url: string;
  referenceUrl?: string;
  referenceLabel?: string;
  version: string;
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

export const KREW_PLUGINS: CliTool[] = [
  {
    name: 'kubecorrelate',
    repo: 'Dasmat13/kubecorrelate',
    installCmd: 'kubectl krew install kubecorrelate',
    description: 'CLI stream that correlates container logs, Kubernetes events, rollout updates, and node pressure signals in a single view.',
    tech: ['Go', 'client-go', 'Krew'],
    url: 'https://github.com/Dasmat13/kubecorrelate',
    referenceUrl: 'https://github.com/kubernetes-sigs/krew-index/pull/6078',
    referenceLabel: 'krew-index #6078',
    version: 'v0.1.6'
  },
  {
    name: 'kubectl-tripwire',
    repo: 'Dasmat13/kubectl-tripwire',
    installCmd: 'kubectl krew install tripwire',
    description: 'Admission webhook analyzer that probes webhook endpoints and flags timeout risks or fail-closed rules on control-plane namespaces.',
    tech: ['Go', 'AdmissionReview', 'Krew'],
    url: 'https://github.com/Dasmat13/kubectl-tripwire',
    referenceUrl: 'https://github.com/kubernetes-sigs/krew-index/pull/6107',
    referenceLabel: 'krew-index #6107',
    version: 'v0.1.0'
  },
  {
    name: 'whystuck',
    repo: 'Dasmat13/whystuck',
    installCmd: 'go install github.com/Dasmat13/whystuck/cmd/whystuck@latest',
    description: 'Zero-dependency Go CLI and kubectl plugin that traces Pending workloads across native scheduling, Kueue, Karpenter, PVCs, and crash loops.',
    tech: ['Go 1.24', 'kubectl plugin', 'Kueue', 'Karpenter'],
    url: 'https://github.com/Dasmat13/whystuck',
    version: 'v0.1.0'
  },
  {
    name: 'wiretrim',
    repo: 'Dasmat13/wiretrim',
    installCmd: 'go install github.com/Dasmat13/wiretrim/cmd/wiretrim@latest',
    description: 'Prefix-cache-safe local HTTP proxy that compacts noisy tool logs, redacts leaked keys and .env secrets pre-egress, and exposes a /_ui/ diff viewer.',
    tech: ['Go 1.24', 'HTTP Proxy', 'Secret Redaction'],
    url: 'https://github.com/Dasmat13/wiretrim',
    version: 'v0.1.0'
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
    stats: '11 merged PRs (incl. community-plugins)',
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
    title: 'I built kubectl-tripwire to find admission webhook problems before they break a cluster',
    date: '2026-07-29',
    url: 'https://dev.to/dasmat13/i-built-kubectl-tripwire-to-find-admission-webhook-problems-before-they-break-a-cluster-4bh2',
    topic: 'Kubernetes / Webhooks'
  },
  {
    title: 'Chronological K8s Debugging: Merging Logs, Events, and Node Alerts on the Fly',
    date: '2026-07-15',
    url: 'https://dev.to/dasmat13/chronological-k8s-debugging-merging-logs-events-and-node-alerts-on-the-fly-c62',
    topic: 'Go / Krew'
  },
  {
    title: 'Inside a Kubernetes Bug Fix: Investigating an Integer Overflow in Dynamic Resource Allocation (DRA)',
    date: '2026-07-13',
    url: 'https://dev.to/dasmat13/inside-a-kubernetes-bug-fix-investigating-an-integer-overflow-in-dynamic-resource-allocation-dra-2mn2',
    topic: 'Kubernetes / DRA'
  },
  {
    title: 'I Built GitWorld Engine: A GitHub Action That Turns Your Contributions into an Animated City',
    date: '2026-07-11',
    url: 'https://dev.to/dasmat13/i-built-gitworld-engine-a-github-action-that-turns-your-contributions-into-an-animated-city-302',
    topic: 'GitHub Actions / SVG'
  }
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Lovely Professional University, Punjab',
  period: '2022 – 2026'
};

export const ALL_PULL_REQUESTS: PullRequest[] = [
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
    ]
  },
  {
    "number": 21600,
    "repo": "kubernetes-sigs/kueue",
    "title": "MultiKueue: check owner UID before ResetLocalStatus",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21600",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/XXL"
    ]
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
    ]
  },
  {
    "number": 1492,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: guard nil SubGroupPolicy.SubGroupSize in controllers",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1492",
    "state": "open",
    "created_at": "2026-12-23",
    "updated_at": "2026-12-23",
    "sig": "SIG Multi-Cluster (LWS)",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note-none",
      "size/M"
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
    ]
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
    "tech": "Go"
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
    "tech": "Go"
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
    "tech": "Go"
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
    "tech": "Go"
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
    "tech": "Go"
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
    "tech": "Go"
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
    ]
  },
  {
    "number": 21096,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueueviz: add Topology, AdmissionCheck, and scheduling details views",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21096",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-22",
    "sig": "SIG Scheduling",
    "tech": "Go / React",
    "impact": "Adds Topology, AdmissionCheck, and scheduling detail views to the kueueviz dashboard.",
    "labels": [
      "kind/feature",
      "release-note",
      "size/XXL",
      "area/dashboard"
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
    "impact": "Fixes hunk header parsing and no-newline tracking in Minder full diff ingestion."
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
    "impact": "Normalizes nested numeric types inside the OpenSSF Minder JQ rule evaluator."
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
    "tech": "Go"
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
    "impact": "Resolves connection chip icons directly from Meshery connection definitions."
  },
  {
    "number": 20953,
    "repo": "kubernetes-sigs/kueue",
    "title": "MultiKueue: implement ResetLocalStatus for remaining batch/ML adapters",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20953",
    "state": "open",
    "created_at": "2026-12-10",
    "updated_at": "2026-12-23",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/XXL"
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
    ]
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
    ]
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
    ]
  },
  {
    "number": 19930,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: validate enum flags when creating ClusterQueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19930",
    "state": "open",
    "created_at": "2026-11-28",
    "updated_at": "2026-12-19",
    "sig": "SIG Scheduling",
    "tech": "Go",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "do-not-merge/hold"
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    "number": 36822,
    "repo": "backstage/backstage",
    "title": "docs(gitlab): move gitlab events module documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36822",
    "state": "open",
    "created_at": "2026-11-13",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:microsite",
      "area:events",
      "size:medium"
    ]
  },
  {
    "number": 36821,
    "repo": "backstage/backstage",
    "title": "docs(azure): move azure events module documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36821",
    "state": "open",
    "created_at": "2026-11-13",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:microsite",
      "area:events",
      "size:medium"
    ]
  },
  {
    "number": 36804,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move catalog graph documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36804",
    "state": "open",
    "created_at": "2026-11-12",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:catalog",
      "area:microsite",
      "size:medium"
    ]
  },
  {
    "number": 36803,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move org plugin documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36803",
    "state": "open",
    "created_at": "2026-11-12",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "labels": [
      "area:documentation",
      "area:microsite",
      "size:medium",
      "waiting-for:review"
    ]
  },
  {
    "number": 36801,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move catalog import documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36801",
    "state": "open",
    "created_at": "2026-11-12",
    "updated_at": "2026-12-10",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / Docs",
    "draft": true,
    "labels": [
      "area:documentation",
      "area:catalog",
      "area:microsite",
      "size:medium"
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    "number": 17715,
    "repo": "kubernetes-sigs/kueue",
    "title": "test, docs: add test and docs for shared license quotas across flavors",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17715",
    "state": "open",
    "created_at": "2026-10-25",
    "updated_at": "2026-12-21",
    "sig": "SIG Scheduling",
    "tech": "Docs",
    "labels": [
      "release-note",
      "lifecycle/stale",
      "size/L",
      "do-not-merge/hold"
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
    ]
  },
  {
    "number": 11701,
    "repo": "backstage/community-plugins",
    "title": "feat(adr): support document categories and grouped filtering",
    "url": "https://github.com/backstage/community-plugins/pull/11701",
    "state": "open",
    "created_at": "2026-10-24",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "draft": true,
    "labels": [
      "stale",
      "workspace/adr"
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    "number": 6108,
    "repo": "kubernetes-sigs/kubebuilder",
    "title": "\ud83c\udf31 test: add integration spec covering webhook update path under envtest",
    "url": "https://github.com/kubernetes-sigs/kubebuilder/pull/6108",
    "state": "open",
    "created_at": "2026-10-16",
    "updated_at": "2026-12-23",
    "sig": "API Machinery",
    "tech": "Go",
    "labels": [
      "size/L"
    ]
  },
  {
    "number": 49368,
    "repo": "cilium/cilium",
    "title": "loadbalancer/maps: report pressure metrics for LRU hash maps",
    "url": "https://github.com/cilium/cilium/pull/49368",
    "state": "open",
    "created_at": "2026-10-14",
    "updated_at": "2026-12-02",
    "sig": "Networking & CNI",
    "tech": "Go / eBPF",
    "impact": "Reports pressure metrics for Cilium loadbalancer LRU hash maps.",
    "labels": [
      "release-note/minor",
      "kind/community-contribution",
      "ail:3"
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    "number": 10968,
    "repo": "backstage/community-plugins",
    "title": "chore(puppetdb): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/10968",
    "state": "open",
    "created_at": "2026-09-14",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/puppetdb"
    ]
  },
  {
    "number": 10967,
    "repo": "backstage/community-plugins",
    "title": "chore(ilert): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/10967",
    "state": "open",
    "created_at": "2026-09-14",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/ilert"
    ]
  },
  {
    "number": 10966,
    "repo": "backstage/community-plugins",
    "title": "chore(graphiql): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/10966",
    "state": "open",
    "created_at": "2026-09-14",
    "updated_at": "2026-12-23",
    "sig": "CNCF & OpenSSF",
    "tech": "TypeScript / React",
    "labels": [
      "owner/area-maintainers",
      "workspace/graphiql"
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    "number": 3201,
    "repo": "kubernetes-sigs/karpenter",
    "title": "feat: support LeastAllocated placement strategy for scheduling simulation",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/3201",
    "state": "open",
    "created_at": "2026-08-02",
    "updated_at": "2026-12-02",
    "sig": "SIG Autoscaling",
    "tech": "Go",
    "labels": [
      "lifecycle/stale",
      "size/L",
      "needs-rebase"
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
    ]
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
    ]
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
    "tech": "Go / CI"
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
    "impact": "Prevents a deadlock in EnsureSynced during cluster cache watch retries."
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    "impact": "Adds unit test coverage for Argo CD util/hash helpers."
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
    ]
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
    "tech": "Go"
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
    "tech": "Go"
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    "tech": "TypeScript / Go"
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
    ]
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
    "tech": "TypeScript / Go"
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
    "tech": "TypeScript / Go"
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
    ]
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
    "tech": "TypeScript"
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
    "tech": "TypeScript"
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
    "tech": "TypeScript / Node.js"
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
    ]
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
    "tech": "TypeScript"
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
    ]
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
    ]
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
    ]
  },
  {
    "number": 21094,
    "repo": "kubernetes-sigs/kueue",
    "title": "\ud83e\uddf9 cleanup: remove deprecated visibility emptyDir volume and LWS QueueLabel backfill",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/21094",
    "state": "open",
    "created_at": "2026-12-13",
    "updated_at": "2026-12-21",
    "sig": "SIG Scheduling",
    "comments": 1,
    "labels": [
      "kind/cleanup"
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
    ]
  },
  {
    "number": 36231,
    "repo": "backstage/backstage",
    "title": "[DevTools] Expose ExternalDependencies subpage in New Frontend System plugin",
    "url": "https://github.com/backstage/backstage/issues/36231",
    "state": "open",
    "created_at": "2026-10-17",
    "updated_at": "2026-10-27",
    "sig": "CNCF & OpenSSF",
    "comments": 3,
    "labels": [
      "type:suggestion",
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
    ]
  },
  {
    "number": 16536,
    "repo": "kubernetes-sigs/kueue",
    "title": "\u2602\ufe0f DRA node-allocatable resource quota accounting for v0.21",
    "url": "https://github.com/kubernetes-sigs/kueue/issues/16536",
    "state": "open",
    "created_at": "2026-10-02",
    "updated_at": "2026-10-02",
    "sig": "SIG Scheduling",
    "comments": 1,
    "labels": [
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
    "comments": 0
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
    "comments": 0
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
    "comments": 2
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

export const METRICS = {
  totalPrs: ALL_PULL_REQUESTS.length,
  mergedPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'merged').length,
  openPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'open').length,
  closedPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'closed').length,
  totalIssues: ALL_ISSUES.length,
  openIssues: ALL_ISSUES.filter(i => i.state === 'open').length,
  closedIssues: ALL_ISSUES.filter(i => i.state === 'closed').length,
  totalContributions: 1252,
  commitContributions: 341,
  issueContributions: 156,
  reviewContributions: 6,
  calendarYear: 2026,
  cncfRepos: new Set(ALL_PULL_REQUESTS.map(p => p.repo)).size,
  krewPlugins: 2,
  azureCerts: 2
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
    "count": 11,
    "color": "backstage"
  },
  {
    "label": "Kubespray & K8s Core",
    "count": 17,
    "color": "k8s"
  },
  {
    "label": "Cilium, Minder & OSS",
    "count": 22,
    "color": "other"
  }
];

export const SIG_CATEGORIES = [
  {
    "id": "all",
    "label": "All Subprojects",
    "count": 262
  },
  {
    "id": "sig-scheduling",
    "label": "SIG Scheduling",
    "count": 98
  },
  {
    "id": "sig-multi-cluster-lws",
    "label": "SIG Multi-Cluster (LWS)",
    "count": 42
  },
  {
    "id": "cncf-openssf",
    "label": "CNCF & OpenSSF",
    "count": 39
  },
  {
    "id": "ecosystem-web",
    "label": "Ecosystem & Web",
    "count": 21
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

export type ContributionDay = [string, number, number];
export const CONTRIBUTION_WEEKS: ContributionDay[][] = [[["2026-01-01", 0, 0], ["2026-01-02", 0, 0], ["2026-01-03", 0, 0]], [["2026-01-04", 0, 0], ["2026-01-05", 0, 0], ["2026-01-06", 0, 0], ["2026-01-07", 0, 0], ["2026-01-08", 0, 0], ["2026-01-09", 0, 0], ["2026-01-10", 0, 0]], [["2026-01-11", 0, 0], ["2026-01-12", 0, 0], ["2026-01-13", 0, 0], ["2026-01-14", 0, 0], ["2026-01-15", 0, 0], ["2026-01-16", 0, 0], ["2026-01-17", 1, 1]], [["2026-01-18", 2, 1], ["2026-01-19", 0, 0], ["2026-01-20", 0, 0], ["2026-01-21", 0, 0], ["2026-01-22", 0, 0], ["2026-01-23", 0, 0], ["2026-01-24", 0, 0]], [["2026-01-25", 0, 0], ["2026-01-26", 0, 0], ["2026-01-27", 0, 0], ["2026-01-28", 0, 0], ["2026-01-29", 0, 0], ["2026-01-30", 0, 0], ["2026-01-31", 0, 0]], [["2026-02-01", 0, 0], ["2026-02-02", 0, 0], ["2026-02-03", 0, 0], ["2026-02-04", 0, 0], ["2026-02-05", 0, 0], ["2026-02-06", 0, 0], ["2026-02-07", 0, 0]], [["2026-02-08", 0, 0], ["2026-02-09", 0, 0], ["2026-02-10", 0, 0], ["2026-02-11", 0, 0], ["2026-02-12", 0, 0], ["2026-02-13", 0, 0], ["2026-02-14", 0, 0]], [["2026-02-15", 0, 0], ["2026-02-16", 0, 0], ["2026-02-17", 0, 0], ["2026-02-18", 0, 0], ["2026-02-19", 0, 0], ["2026-02-20", 0, 0], ["2026-02-21", 0, 0]], [["2026-02-22", 0, 0], ["2026-02-23", 0, 0], ["2026-02-24", 0, 0], ["2026-02-25", 0, 0], ["2026-02-26", 0, 0], ["2026-02-27", 0, 0], ["2026-02-28", 0, 0]], [["2026-03-01", 0, 0], ["2026-03-02", 0, 0], ["2026-03-03", 0, 0], ["2026-03-04", 0, 0], ["2026-03-05", 0, 0], ["2026-03-06", 0, 0], ["2026-03-07", 0, 0]], [["2026-03-08", 0, 0], ["2026-03-09", 0, 0], ["2026-03-10", 0, 0], ["2026-03-11", 0, 0], ["2026-03-12", 0, 0], ["2026-03-13", 0, 0], ["2026-03-14", 0, 0]], [["2026-03-15", 0, 0], ["2026-03-16", 0, 0], ["2026-03-17", 0, 0], ["2026-03-18", 0, 0], ["2026-03-19", 0, 0], ["2026-03-20", 0, 0], ["2026-03-21", 0, 0]], [["2026-03-22", 0, 0], ["2026-03-23", 0, 0], ["2026-03-24", 0, 0], ["2026-03-25", 0, 0], ["2026-03-26", 0, 0], ["2026-03-27", 3, 1], ["2026-03-28", 1, 1]], [["2026-03-29", 0, 0], ["2026-03-30", 0, 0], ["2026-03-31", 0, 0], ["2026-04-01", 5, 1], ["2026-04-02", 4, 1], ["2026-04-03", 0, 0], ["2026-04-04", 0, 0]], [["2026-04-05", 0, 0], ["2026-04-06", 0, 0], ["2026-04-07", 0, 0], ["2026-04-08", 0, 0], ["2026-04-09", 1, 1], ["2026-04-10", 0, 0], ["2026-04-11", 0, 0]], [["2026-04-12", 14, 2], ["2026-04-13", 0, 0], ["2026-04-14", 3, 1], ["2026-04-15", 2, 1], ["2026-04-16", 1, 1], ["2026-04-17", 2, 1], ["2026-04-18", 2, 1]], [["2026-04-19", 1, 1], ["2026-04-20", 0, 0], ["2026-04-21", 2, 1], ["2026-04-22", 1, 1], ["2026-04-23", 12, 2], ["2026-04-24", 1, 1], ["2026-04-25", 1, 1]], [["2026-04-26", 2, 1], ["2026-04-27", 2, 1], ["2026-04-28", 0, 0], ["2026-04-29", 0, 0], ["2026-04-30", 3, 1], ["2026-05-01", 0, 0], ["2026-05-02", 1, 1]], [["2026-05-03", 0, 0], ["2026-05-04", 2, 1], ["2026-05-05", 0, 0], ["2026-05-06", 3, 1], ["2026-05-07", 0, 0], ["2026-05-08", 0, 0], ["2026-05-09", 1, 1]], [["2026-05-10", 2, 1], ["2026-05-11", 3, 1], ["2026-05-12", 0, 0], ["2026-05-13", 0, 0], ["2026-05-14", 0, 0], ["2026-05-15", 1, 1], ["2026-05-16", 2, 1]], [["2026-05-17", 0, 0], ["2026-05-18", 0, 0], ["2026-05-19", 0, 0], ["2026-05-20", 0, 0], ["2026-05-21", 0, 0], ["2026-05-22", 0, 0], ["2026-05-23", 0, 0]], [["2026-05-24", 0, 0], ["2026-05-25", 4, 1], ["2026-05-26", 3, 1], ["2026-05-27", 0, 0], ["2026-05-28", 0, 0], ["2026-05-29", 0, 0], ["2026-05-30", 0, 0]], [["2026-05-31", 0, 0], ["2026-06-01", 0, 0], ["2026-06-02", 0, 0], ["2026-06-03", 4, 1], ["2026-06-04", 1, 1], ["2026-06-05", 1, 1], ["2026-06-06", 3, 1]], [["2026-06-07", 0, 0], ["2026-06-08", 0, 0], ["2026-06-09", 2, 1], ["2026-06-10", 11, 2], ["2026-06-11", 0, 0], ["2026-06-12", 2, 1], ["2026-06-13", 0, 0]], [["2026-06-14", 0, 0], ["2026-06-15", 0, 0], ["2026-06-16", 0, 0], ["2026-06-17", 0, 0], ["2026-06-18", 0, 0], ["2026-06-19", 0, 0], ["2026-06-20", 1, 1]], [["2026-06-21", 2, 1], ["2026-06-22", 0, 0], ["2026-06-23", 0, 0], ["2026-06-24", 1, 1], ["2026-06-25", 2, 1], ["2026-06-26", 6, 1], ["2026-06-27", 1, 1]], [["2026-06-28", 6, 1], ["2026-06-29", 0, 0], ["2026-06-30", 0, 0], ["2026-07-01", 8, 1], ["2026-07-02", 1, 1], ["2026-07-03", 0, 0], ["2026-07-04", 12, 2]], [["2026-07-05", 4, 1], ["2026-07-06", 7, 1], ["2026-07-07", 2, 1], ["2026-07-08", 12, 2], ["2026-07-09", 86, 4], ["2026-07-10", 5, 1], ["2026-07-11", 36, 4]], [["2026-07-12", 6, 1], ["2026-07-13", 49, 4], ["2026-07-14", 24, 3], ["2026-07-15", 20, 3], ["2026-07-16", 37, 4], ["2026-07-17", 21, 3], ["2026-07-18", 2, 1]], [["2026-07-19", 4, 1], ["2026-07-20", 6, 1], ["2026-07-21", 15, 2], ["2026-07-22", 16, 2], ["2026-07-23", 19, 3], ["2026-07-24", 1, 1], ["2026-07-25", 30, 4]], [["2026-07-26", 10, 2], ["2026-07-27", 3, 1], ["2026-07-28", 2, 1], ["2026-07-29", 14, 2], ["2026-07-30", 9, 1], ["2026-07-31", 2, 1], ["2026-08-01", 3, 1]], [["2026-08-02", 15, 2], ["2026-08-03", 11, 2], ["2026-08-04", 4, 1], ["2026-08-05", 1, 1], ["2026-08-06", 9, 1], ["2026-08-07", 1, 1], ["2026-08-08", 11, 2]], [["2026-08-09", 5, 1], ["2026-08-10", 19, 3], ["2026-08-11", 33, 4], ["2026-08-12", 26, 3], ["2026-08-13", 24, 3], ["2026-08-14", 14, 2], ["2026-08-15", 18, 2]], [["2026-08-16", 8, 1], ["2026-08-17", 11, 2], ["2026-08-18", 10, 2], ["2026-08-19", 21, 3], ["2026-08-20", 17, 2], ["2026-08-21", 3, 1], ["2026-08-22", 1, 1]], [["2026-08-23", 0, 0], ["2026-08-24", 4, 1], ["2026-08-25", 6, 1], ["2026-08-26", 10, 2], ["2026-08-27", 12, 2], ["2026-08-28", 0, 0], ["2026-08-29", 1, 1]], [["2026-08-30", 0, 0], ["2026-08-31", 1, 1], ["2026-09-01", 1, 1], ["2026-09-02", 1, 1], ["2026-09-03", 0, 0], ["2026-09-04", 0, 0], ["2026-09-05", 1, 1]], [["2026-09-06", 0, 0], ["2026-09-07", 1, 1], ["2026-09-08", 0, 0], ["2026-09-09", 0, 0], ["2026-09-10", 0, 0], ["2026-09-11", 7, 1], ["2026-09-12", 1, 1]], [["2026-09-13", 1, 1], ["2026-09-14", 4, 1], ["2026-09-15", 2, 1], ["2026-09-16", 0, 0], ["2026-09-17", 1, 1], ["2026-09-18", 0, 0], ["2026-09-19", 3, 1]], [["2026-09-20", 0, 0], ["2026-09-21", 1, 1], ["2026-09-22", 1, 1], ["2026-09-23", 6, 1], ["2026-09-24", 0, 0], ["2026-09-25", 1, 1], ["2026-09-26", 1, 1]], [["2026-09-27", 4, 1], ["2026-09-28", 4, 1], ["2026-09-29", 0, 0], ["2026-09-30", 7, 1], ["2026-10-01", 4, 1], ["2026-10-02", 4, 1], ["2026-10-03", 3, 1]], [["2026-10-04", 0, 0], ["2026-10-05", 2, 1], ["2026-10-06", 0, 0], ["2026-10-07", 1, 1], ["2026-10-08", 12, 2], ["2026-10-09", 6, 1], ["2026-10-10", 2, 1]], [["2026-10-11", 2, 1], ["2026-10-12", 5, 1], ["2026-10-13", 3, 1], ["2026-10-14", 1, 1], ["2026-10-15", 1, 1], ["2026-10-16", 2, 1], ["2026-10-17", 1, 1]], [["2026-10-18", 1, 1], ["2026-10-19", 6, 1], ["2026-10-20", 2, 1], ["2026-10-21", 5, 1], ["2026-10-22", 8, 1], ["2026-10-23", 0, 0], ["2026-10-24", 3, 1]], [["2026-10-25", 4, 1], ["2026-10-26", 1, 1], ["2026-10-27", 5, 1], ["2026-10-28", 10, 2], ["2026-10-29", 2, 1], ["2026-10-30", 11, 2], ["2026-10-31", 2, 1]], [["2026-11-01", 5, 1], ["2026-11-02", 0, 0], ["2026-11-03", 1, 1], ["2026-11-04", 6, 1], ["2026-11-05", 13, 2], ["2026-11-06", 4, 1], ["2026-11-07", 4, 1]], [["2026-11-08", 2, 1], ["2026-11-09", 1, 1], ["2026-11-10", 4, 1], ["2026-11-11", 1, 1], ["2026-11-12", 6, 1], ["2026-11-13", 2, 1], ["2026-11-14", 0, 0]], [["2026-11-15", 1, 1], ["2026-11-16", 1, 1], ["2026-11-17", 0, 0], ["2026-11-18", 0, 0], ["2026-11-19", 0, 0], ["2026-11-20", 1, 1], ["2026-11-21", 0, 0]], [["2026-11-22", 5, 1], ["2026-11-23", 6, 1], ["2026-11-24", 1, 1], ["2026-11-25", 0, 0], ["2026-11-26", 0, 0], ["2026-11-27", 16, 2], ["2026-11-28", 7, 1]], [["2026-11-29", 6, 1], ["2026-11-30", 1, 1], ["2026-12-01", 9, 1], ["2026-12-02", 2, 1], ["2026-12-03", 0, 0], ["2026-12-04", 0, 0], ["2026-12-05", 0, 0]], [["2026-12-06", 0, 0], ["2026-12-07", 8, 1], ["2026-12-08", 6, 1], ["2026-12-09", 8, 1], ["2026-12-10", 5, 1], ["2026-12-11", 1, 1], ["2026-12-12", 11, 2]], [["2026-12-13", 3, 1], ["2026-12-14", 16, 2], ["2026-12-15", 1, 1], ["2026-12-16", 1, 1], ["2026-12-17", 1, 1], ["2026-12-18", 0, 0], ["2026-12-19", 2, 1]], [["2026-12-20", 2, 1], ["2026-12-21", 0, 0], ["2026-12-22", 9, 1], ["2026-12-23", 21, 3], ["2026-12-24", 2, 1], ["2026-12-25", 0, 0], ["2026-12-26", 0, 0]], [["2026-12-27", 0, 0], ["2026-12-28", 0, 0], ["2026-12-29", 0, 0], ["2026-12-30", 0, 0], ["2026-12-31", 0, 0]]];
