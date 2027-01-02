export type AccountPrState = 'merged' | 'open' | 'closed';

export interface AccountPullRequest {
  number: number;
  repo: string;
  title: string;
  url: string;
  state: AccountPrState;
  draft: boolean;
  created_at: string;
  closed_at: string | null;
  labels: string[];
}

export const ALL_ACCOUNT_PRS_SYNCED_AT = '2027-01-02';

export const ALL_ACCOUNT_PRS: AccountPullRequest[] = [
  {
    "number": 74,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Add interactive shower, tap, mirror, bathroom door and saved lighting presets",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/74",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-30",
    "closed_at": "2026-12-30",
    "labels": []
  },
  {
    "number": 73,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Give Studio 13 a panoramic window and illuminated compass ceiling",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/73",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-30",
    "closed_at": "2026-12-30",
    "labels": []
  },
  {
    "number": 72,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Carry the coastal lighting and materials into Studio 13",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/72",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-30",
    "closed_at": "2026-12-30",
    "labels": []
  },
  {
    "number": 71,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Add depth and weathering to the ship, live ports and pier",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/71",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-30",
    "closed_at": "2026-12-30",
    "labels": []
  },
  {
    "number": 70,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Replace static port backgrounds with live 3D seas and walkable islands",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/70",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-30",
    "closed_at": "2026-12-30",
    "labels": []
  },
  {
    "number": 69,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Open Source Odyssey \u2014 playable portfolio, GitHub star chart and recruiter view",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/69",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-30",
    "closed_at": "2026-12-30",
    "labels": []
  },
  {
    "number": 68,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Fix the empty sky when looking up from the ship",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/68",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-30",
    "closed_at": "2026-12-30",
    "labels": []
  },
  {
    "number": 67,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Trade Winds \u2014 sail between four open source stories",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/67",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-30",
    "closed_at": "2026-12-30",
    "labels": []
  },
  {
    "number": 66,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Launch Expedition \u2014 interactive sailing portfolio and 3D studio",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/66",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-29",
    "closed_at": "2026-12-29",
    "labels": []
  },
  {
    "number": 65,
    "repo": "Dasmat13/oss-portfolio",
    "title": "DasmatOS \u2014 cinematic room, interactive desktop and Kubernetes playground",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/65",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-29",
    "closed_at": "2026-12-29",
    "labels": []
  },
  {
    "number": 64,
    "repo": "Dasmat13/oss-portfolio",
    "title": "After Hours \u2014 interactive desk companion, project art and home lab",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/64",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-29",
    "closed_at": "2026-12-29",
    "labels": []
  },
  {
    "number": 63,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Night Shift \u2014 explore a developer\u2019s room and a live 3D homepage",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/63",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-29",
    "closed_at": "2026-12-29",
    "labels": []
  },
  {
    "number": 62,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Control Plane \u00b7 From Go tools to Kubernetes review",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/62",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-28",
    "closed_at": "2026-12-28",
    "labels": []
  },
  {
    "number": 61,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Orbital Odyssey \u00b7 Explore the lab and pilot two flight routes",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/61",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-28",
    "closed_at": "2026-12-28",
    "labels": []
  },
  {
    "number": 60,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Explore the portfolio in a first-person 3D orbital lab",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/60",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-28",
    "closed_at": "2026-12-28",
    "labels": []
  },
  {
    "number": 59,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Turn the portfolio homepage into a looping, animated OSS story",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/59",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-28",
    "closed_at": "2026-12-28",
    "labels": []
  },
  {
    "number": 58,
    "repo": "Dasmat13/oss-portfolio",
    "title": "Redesign the OSS portfolio around Kubernetes and Go contributions",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/58",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-28",
    "closed_at": "2026-12-28",
    "labels": []
  },
  {
    "number": 6109,
    "repo": "llm-d/llm-d-router",
    "title": "fix(epp): reject unsupported file-discovery flags in --validate-config",
    "url": "https://github.com/llm-d/llm-d-router/pull/6109",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-25",
    "closed_at": null,
    "labels": [
      "size/M",
      "area/epp"
    ]
  },
  {
    "number": 7719,
    "repo": "mindersec/minder",
    "title": "Retry GitHub hooks and check runs after rate-limit reset",
    "url": "https://github.com/mindersec/minder/pull/7719",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-24",
    "closed_at": "2026-12-24",
    "labels": []
  },
  {
    "number": 13143,
    "repo": "backstage/community-plugins",
    "title": "chore(gitops-profiles): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/13143",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-24",
    "closed_at": "2026-12-28",
    "labels": [
      "owner/area-maintainers",
      "workspace/gitops-profiles"
    ]
  },
  {
    "number": 13142,
    "repo": "backstage/community-plugins",
    "title": "chore(nomad): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/13142",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-24",
    "closed_at": null,
    "labels": [
      "owner/area-maintainers",
      "workspace/nomad"
    ]
  },
  {
    "number": 1494,
    "repo": "kubernetes-sigs/lws",
    "title": "KEP-1493: add spec.suspend for LeaderWorkerSet and DisaggregatedSet",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1494",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": "2026-12-23",
    "labels": [
      "kind/bug",
      "release-note-none",
      "lgtm",
      "size/S",
      "approved"
    ]
  },
  {
    "number": 1485,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: guard nil Spec.Replicas in StatefulsetReady",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1485",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": "2026-12-23",
    "labels": [
      "kind/bug",
      "release-note-none",
      "lgtm",
      "size/S",
      "approved"
    ]
  },
  {
    "number": 1483,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: refresh LeaderWorkerSet after pruning restart count annotations",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1483",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": null,
    "labels": [
      "kind/bug",
      "release-note-none",
      "size/L"
    ]
  },
  {
    "number": 21600,
    "repo": "kubernetes-sigs/kueue",
    "title": "MultiKueue: check owner UID before ResetLocalStatus",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21600",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": null,
    "labels": [
      "kind/bug",
      "release-note",
      "size/XXL",
      "do-not-merge/hold"
    ]
  },
  {
    "number": 145983,
    "repo": "ClickHouse/ClickHouse",
    "title": "Stop replaying stale client settings after SET profile",
    "url": "https://github.com/ClickHouse/ClickHouse/pull/145983",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-12-23",
    "closed_at": null,
    "labels": [
      "comp-materialized-view",
      "external"
    ]
  },
  {
    "number": 7669,
    "repo": "mindersec/minder",
    "title": "Return close error for mindev test junit file",
    "url": "https://github.com/mindersec/minder/pull/7669",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-22",
    "closed_at": "2026-12-23",
    "labels": []
  },
  {
    "number": 7668,
    "repo": "mindersec/minder",
    "title": "Match rule and test extensions case-insensitively",
    "url": "https://github.com/mindersec/minder/pull/7668",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-22",
    "closed_at": "2026-12-23",
    "labels": []
  },
  {
    "number": 7665,
    "repo": "mindersec/minder",
    "title": "Close opened file in structured datasource",
    "url": "https://github.com/mindersec/minder/pull/7665",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-22",
    "closed_at": "2026-12-22",
    "labels": []
  },
  {
    "number": 7664,
    "repo": "mindersec/minder",
    "title": "Return close error in profile export",
    "url": "https://github.com/mindersec/minder/pull/7664",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-22",
    "closed_at": "2026-12-22",
    "labels": []
  },
  {
    "number": 13904,
    "repo": "kubernetes-sigs/kubespray",
    "title": "docs: remove obsolete sponsor, OpenStack clouds, and GlusterFS section",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13904",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-22",
    "closed_at": "2026-12-23",
    "labels": [
      "size/S",
      "lgtm",
      "ok-to-test",
      "approved",
      "kind/documentation",
      "kind/cleanup",
      "release-note-none",
      "ci-short"
    ]
  },
  {
    "number": 7625,
    "repo": "mindersec/minder",
    "title": "Return DB errors in getProviderCredentials",
    "url": "https://github.com/mindersec/minder/pull/7625",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-19",
    "closed_at": "2026-12-22",
    "labels": []
  },
  {
    "number": 7623,
    "repo": "mindersec/minder",
    "title": "Return publish errors from handleProfileInitEvent",
    "url": "https://github.com/mindersec/minder/pull/7623",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-19",
    "closed_at": "2026-12-22",
    "labels": []
  },
  {
    "number": 26112,
    "repo": "meshery/meshery",
    "title": "fix(server): emit design download event after response write",
    "url": "https://github.com/meshery/meshery/pull/26112",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-19",
    "closed_at": null,
    "labels": [
      "component/server"
    ]
  },
  {
    "number": 25640,
    "repo": "meshery/meshery",
    "title": "fix(server): enforce per-selector-set deny rules and registrant matching",
    "url": "https://github.com/meshery/meshery/pull/25640",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-14",
    "closed_at": "2026-12-19",
    "labels": [
      "component/server"
    ]
  },
  {
    "number": 7479,
    "repo": "mindersec/minder",
    "title": "fix(ingester): fix hunk header and no-newline tracking in full diff",
    "url": "https://github.com/mindersec/minder/pull/7479",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-13",
    "closed_at": "2026-12-16",
    "labels": []
  },
  {
    "number": 21098,
    "repo": "kubernetes-sigs/kueue",
    "title": "dra: reject MultiKueue workloads using counter or capacity quota",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21098",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-13",
    "closed_at": null,
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "size/XL",
      "area/multikueue"
    ]
  },
  {
    "number": 21097,
    "repo": "kubernetes-sigs/kueue",
    "title": "ray: inject and validate ElasticJobSchedulingGate in RayJob and RayService webhooks",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/21097",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-13",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-12-13",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-12-13",
    "closed_at": null,
    "labels": [
      "release-note",
      "size/L",
      "needs-rebase",
      "kind/cleanup",
      "area/integrations"
    ]
  },
  {
    "number": 7465,
    "repo": "mindersec/minder",
    "title": "fix(eval): normalize nested numbers in JQ evaluator",
    "url": "https://github.com/mindersec/minder/pull/7465",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-12",
    "closed_at": "2026-12-12",
    "labels": []
  },
  {
    "number": 7456,
    "repo": "mindersec/minder",
    "title": "Fix structured file extension matching and order",
    "url": "https://github.com/mindersec/minder/pull/7456",
    "state": "closed",
    "draft": false,
    "created_at": "2026-12-12",
    "closed_at": "2026-12-12",
    "labels": []
  },
  {
    "number": 13868,
    "repo": "kubernetes-sigs/kubespray",
    "title": "Ci/link checker",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13868",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-12",
    "closed_at": null,
    "labels": [
      "size/L",
      "kind/feature",
      "kind/documentation",
      "release-note-none"
    ]
  },
  {
    "number": 25491,
    "repo": "meshery/meshery",
    "title": "fix(ui): resolve connection chip icons from connection definitions",
    "url": "https://github.com/meshery/meshery/pull/25491",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-11",
    "closed_at": "2026-12-12",
    "labels": []
  },
  {
    "number": 20953,
    "repo": "kubernetes-sigs/kueue",
    "title": "MultiKueue: implement ResetLocalStatus for remaining batch/ML adapters",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20953",
    "state": "open",
    "draft": false,
    "created_at": "2026-12-10",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-12-09",
    "closed_at": "2026-12-10",
    "labels": [
      "release-note-none",
      "size/M",
      "do-not-merge/hold",
      "kind/documentation"
    ]
  },
  {
    "number": 1437,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: guard nil LeaderWorkerTemplate.Size dereferences in controllers",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1437",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-08",
    "closed_at": "2026-12-22",
    "labels": [
      "kind/bug",
      "release-note-none",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 1435,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: guard nil rollingUpdateConfiguration and partition in controllers and webhook",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1435",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-08",
    "closed_at": "2026-12-22",
    "labels": [
      "kind/bug",
      "release-note-none",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 20753,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add shell completion for --output flag",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20753",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-08",
    "closed_at": "2026-12-10",
    "labels": [
      "kind/feature",
      "release-note",
      "lgtm",
      "approved",
      "size/M"
    ]
  },
  {
    "number": 20752,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: remove redundant SetFeatureGateDuringTest calls for default-true gates",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20752",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-08",
    "closed_at": "2026-12-10",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/cleanup"
    ]
  },
  {
    "number": 20629,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: reject empty-key tolerations with '=' or missing effect",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20629",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-07",
    "closed_at": "2026-12-08",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved",
      "size/S"
    ]
  },
  {
    "number": 20624,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: fix filterList capacity and --for type error handling in list workload",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20624",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-07",
    "closed_at": "2026-12-08",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/S"
    ]
  },
  {
    "number": 20618,
    "repo": "kubernetes-sigs/kueue",
    "title": "[website] docs: bump genref and regenerate API reference field names",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20618",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-07",
    "closed_at": "2026-12-07",
    "labels": [
      "kind/bug",
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/documentation",
      "area/website"
    ]
  },
  {
    "number": 20549,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: bump genref and regenerate API reference field names",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20549",
    "state": "merged",
    "draft": false,
    "created_at": "2026-12-07",
    "closed_at": "2026-12-07",
    "labels": [
      "kind/bug",
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/documentation",
      "area/website"
    ]
  },
  {
    "number": 20048,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add --cohort filter flag for list clusterqueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20048",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-30",
    "closed_at": "2026-12-02",
    "labels": [
      "kind/feature",
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 20047,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl, pkg/workload: clean up completion loop variables and truncated comment",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20047",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-30",
    "closed_at": "2026-11-30",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/S"
    ]
  },
  {
    "number": 20043,
    "repo": "kubernetes-sigs/kueue",
    "title": "site: add missing partial-preemption and scheduling-assignment-planner annotations",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/20043",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-30",
    "closed_at": "2026-12-02",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/documentation"
    ]
  },
  {
    "number": 19943,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: validate resource/name format in decodeResourceTypeName and align --for error message",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19943",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-28",
    "closed_at": "2026-11-30",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 19930,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: validate enum flags when creating ClusterQueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19930",
    "state": "closed",
    "draft": false,
    "created_at": "2026-11-28",
    "closed_at": "2026-12-29",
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
    "draft": false,
    "created_at": "2026-11-28",
    "closed_at": "2026-11-30",
    "labels": [
      "size/XS",
      "lgtm",
      "approved",
      "kind/cleanup",
      "release-note-none"
    ]
  },
  {
    "number": 19906,
    "repo": "kubernetes-sigs/kueue",
    "title": "Self-nominate Dasmat13 as kueuectl reviewer",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19906",
    "state": "open",
    "draft": false,
    "created_at": "2026-11-27",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-11-27",
    "closed_at": "2026-12-07",
    "labels": [
      "release-note",
      "lgtm",
      "size/XXL",
      "approved",
      "kind/cleanup"
    ]
  },
  {
    "number": 19885,
    "repo": "kubernetes-sigs/kueue",
    "title": "kubeflowjob: guard against nil JobStatus in IsActive and PodsReady",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19885",
    "state": "closed",
    "draft": false,
    "created_at": "2026-11-27",
    "closed_at": "2026-12-09",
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
    "draft": false,
    "created_at": "2026-11-27",
    "closed_at": "2026-11-27",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/XS"
    ]
  },
  {
    "number": 19848,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: keep input order in delete workload confirmation and remove extra blank lines",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19848",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-27",
    "closed_at": "2026-11-28",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved",
      "size/M"
    ]
  },
  {
    "number": 478,
    "repo": "kubernetes-sigs/reference-docs",
    "title": "genref: strip all JSON tag options from field names",
    "url": "https://github.com/kubernetes-sigs/reference-docs/pull/478",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-23",
    "closed_at": "2026-12-06",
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
    "draft": false,
    "created_at": "2026-11-22",
    "closed_at": "2026-11-27",
    "labels": [
      "kind/feature",
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 19278,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: document missing annotations in labels_and_annotations.yaml reference",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19278",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-21",
    "closed_at": "2026-11-23",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved",
      "kind/documentation"
    ]
  },
  {
    "number": 19276,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add remaining core Kueue CRDs to pass-through commands",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/19276",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-21",
    "closed_at": "2026-11-27",
    "labels": [
      "kind/feature",
      "release-note",
      "lgtm",
      "size/XXL",
      "approved"
    ]
  },
  {
    "number": 36822,
    "repo": "backstage/backstage",
    "title": "docs(gitlab): move gitlab events module documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36822",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-13",
    "closed_at": "2026-12-31",
    "labels": [
      "area:documentation",
      "area:microsite",
      "area:events",
      "size:medium",
      "waiting-for:merge"
    ]
  },
  {
    "number": 36821,
    "repo": "backstage/backstage",
    "title": "docs(azure): move azure events module documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36821",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-13",
    "closed_at": "2026-12-31",
    "labels": [
      "area:documentation",
      "area:microsite",
      "area:events",
      "size:medium",
      "waiting-for:merge"
    ]
  },
  {
    "number": 18703,
    "repo": "kubernetes-sigs/kueue",
    "title": "CodeRabbit: do not assign anyone to newly opened issues unless requested",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18703",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-12",
    "closed_at": "2026-11-15",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/XS"
    ]
  },
  {
    "number": 36804,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move catalog graph documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36804",
    "state": "open",
    "draft": false,
    "created_at": "2026-11-12",
    "closed_at": null,
    "labels": [
      "area:documentation",
      "area:catalog",
      "area:microsite",
      "size:medium",
      "waiting-for:review"
    ]
  },
  {
    "number": 36803,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move org plugin documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36803",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-12",
    "closed_at": "2026-12-31",
    "labels": [
      "area:documentation",
      "area:microsite",
      "size:medium",
      "waiting-for:merge"
    ]
  },
  {
    "number": 36801,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move catalog import documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36801",
    "state": "open",
    "draft": false,
    "created_at": "2026-11-12",
    "closed_at": null,
    "labels": [
      "area:documentation",
      "area:catalog",
      "area:microsite",
      "size:medium",
      "waiting-for:review"
    ]
  },
  {
    "number": 36800,
    "repo": "backstage/backstage",
    "title": "docs(catalog): move unprocessed entities documentation to backstage.io",
    "url": "https://github.com/backstage/backstage/pull/36800",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-12",
    "closed_at": "2026-11-20",
    "labels": [
      "area:documentation",
      "area:catalog",
      "area:microsite",
      "size:medium",
      "waiting-for:merge"
    ]
  },
  {
    "number": 18589,
    "repo": "kubernetes-sigs/kueue",
    "title": "Check template label commands before opening an issue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18589",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-10",
    "closed_at": "2026-11-12",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/XS"
    ]
  },
  {
    "number": 1318,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: prevent nil pointer and nil map panics across controllers and providers",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1318",
    "state": "closed",
    "draft": false,
    "created_at": "2026-11-07",
    "closed_at": "2026-11-23",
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
    "draft": false,
    "created_at": "2026-11-06",
    "closed_at": "2026-11-28",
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
    "draft": false,
    "created_at": "2026-11-06",
    "closed_at": "2026-11-08",
    "labels": [
      "kind/bug",
      "size/L",
      "release-note-none",
      "do-not-merge/hold"
    ]
  },
  {
    "number": 1303,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: prevent nil pointer panic when subGroupPolicyType is omitted",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1303",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-05",
    "closed_at": "2026-11-09",
    "labels": [
      "size/XS",
      "kind/cleanup",
      "lgtm",
      "release-note",
      "approved"
    ]
  },
  {
    "number": 18386,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: move user specified resources regex to package level",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18386",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-05",
    "closed_at": "2026-11-05",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/XS"
    ]
  },
  {
    "number": 18345,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test: add GinkgoHelper to SparkApplication and Kubeflow test helpers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18345",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-05",
    "closed_at": "2026-11-05",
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
    "draft": false,
    "created_at": "2026-11-04",
    "closed_at": "2026-11-05",
    "labels": [
      "kind/bug",
      "release-note-none",
      "lgtm",
      "size/M",
      "approved"
    ]
  },
  {
    "number": 18318,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: add GinkgoHelper to SparkApplication and Kubeflow test helpers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18318",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-04",
    "closed_at": "2026-11-04",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/cleanup"
    ]
  },
  {
    "number": 18313,
    "repo": "kubernetes-sigs/kueue",
    "title": "doc: add missing annotations and labels to reference table",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18313",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-04",
    "closed_at": "2026-11-07",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/documentation",
      "area/website"
    ]
  },
  {
    "number": 18285,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.20] cleanup: use workload.Reference in WAS preemption and pod tracking",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18285",
    "state": "merged",
    "draft": false,
    "created_at": "2026-11-03",
    "closed_at": "2026-11-03",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "area/was"
    ]
  },
  {
    "number": 13717,
    "repo": "kubernetes-sigs/kubespray",
    "title": "refactor(node): standardize on nginx-proxy for node-local loadbalancer",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13717",
    "state": "open",
    "draft": false,
    "created_at": "2026-11-03",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-11-03",
    "closed_at": "2026-11-04",
    "labels": [
      "kind/bug",
      "size/M",
      "lgtm",
      "ok-to-test",
      "approved",
      "release-note"
    ]
  },
  {
    "number": 1271,
    "repo": "kubernetes-sigs/lws",
    "title": "chore: add emojis to issue templates",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1271",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-31",
    "closed_at": "2026-11-01",
    "labels": [
      "kind/cleanup",
      "release-note-none",
      "lgtm",
      "size/S",
      "approved"
    ]
  },
  {
    "number": 1269,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: skip reconciling deleting DisaggregatedSets and terminating child resources",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1269",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-31",
    "closed_at": "2026-11-03",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "release-note",
      "approved"
    ]
  },
  {
    "number": 18130,
    "repo": "kubernetes-sigs/kueue",
    "title": "Instruct issue workflow skill to add template label commands to issue body",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18130",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-31",
    "closed_at": "2026-11-05",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/XS"
    ]
  },
  {
    "number": 18103,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test: cover edit and describe pass-through commands (#17930)",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18103",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-30",
    "closed_at": "2026-10-31",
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
    "draft": false,
    "created_at": "2026-10-30",
    "closed_at": "2026-10-30",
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
    "draft": false,
    "created_at": "2026-10-30",
    "closed_at": "2026-11-03",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "area/was"
    ]
  },
  {
    "number": 18024,
    "repo": "kubernetes-sigs/kueue",
    "title": "metrics: expose cluster_queue_dra_devices_reserved and pending metrics",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/18024",
    "state": "closed",
    "draft": false,
    "created_at": "2026-10-30",
    "closed_at": "2026-11-28",
    "labels": [
      "kind/feature",
      "release-note",
      "size/XXL"
    ]
  },
  {
    "number": 36533,
    "repo": "backstage/backstage",
    "title": "fix(devtools): preserve backend error and show progress in ScheduledTasksContent",
    "url": "https://github.com/backstage/backstage/pull/36533",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-30",
    "closed_at": "2026-11-10",
    "labels": [
      "size:medium",
      "waiting-for:merge"
    ]
  },
  {
    "number": 17992,
    "repo": "kubernetes-sigs/kueue",
    "title": "Instruct CodeRabbit to apply template labels to opened issues",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17992",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-29",
    "closed_at": "2026-10-29",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/S"
    ]
  },
  {
    "number": 36527,
    "repo": "backstage/backstage",
    "title": "fix(catalog-backend): return 400 response on invalid entity validation",
    "url": "https://github.com/backstage/backstage/pull/36527",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-29",
    "closed_at": "2026-10-30",
    "labels": [
      "area:catalog",
      "size:small",
      "waiting-for:merge"
    ]
  },
  {
    "number": 17937,
    "repo": "kubernetes-sigs/kueue",
    "title": "feat(job/statefulset): introduce DisableStatefulSetWorkloadNameFallback feature gate",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17937",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-28",
    "closed_at": "2026-11-04",
    "labels": [
      "release-note",
      "size/L",
      "lgtm",
      "approved",
      "kind/cleanup"
    ]
  },
  {
    "number": 17932,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.20] test: replace kueuectl pass-through test table with independent scenarios (#17788)",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17932",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-28",
    "closed_at": "2026-10-28",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ]
  },
  {
    "number": 17931,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test: replace kueuectl pass-through test table with independent scenarios (#17788)",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17931",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-28",
    "closed_at": "2026-10-28",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ]
  },
  {
    "number": 17930,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: cover edit and describe pass-through commands",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17930",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-28",
    "closed_at": "2026-10-30",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/cleanup"
    ]
  },
  {
    "number": 17893,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test(e2e): remove SetLocalQueueStopPolicyWithTimeout and wait for webhooks explicitly",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17893",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-28",
    "closed_at": "2026-10-28",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/cleanup"
    ]
  },
  {
    "number": 17847,
    "repo": "kubernetes-sigs/kueue",
    "title": "test(e2e): remove SetLocalQueueStopPolicyWithTimeout and wait for webhooks explicitly",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17847",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-27",
    "closed_at": "2026-10-28",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/cleanup"
    ]
  },
  {
    "number": 17842,
    "repo": "kubernetes-sigs/kueue",
    "title": "build: link release-branch README to version-specific documentation",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17842",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-27",
    "closed_at": "2026-10-27",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/XS",
      "area/release"
    ]
  },
  {
    "number": 17818,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: ensure failure-safe cleanup in kueuectl pass-through tests",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17818",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-27",
    "closed_at": "2026-10-27",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "size/XS"
    ]
  },
  {
    "number": 17788,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: replace kueuectl pass-through test table with independent scenarios",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17788",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-27",
    "closed_at": "2026-10-28",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup"
    ]
  },
  {
    "number": 17715,
    "repo": "kubernetes-sigs/kueue",
    "title": "test, docs: add test and docs for shared license quotas across flavors",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17715",
    "state": "open",
    "draft": false,
    "created_at": "2026-10-25",
    "closed_at": null,
    "labels": [
      "release-note",
      "lifecycle/stale",
      "size/L",
      "do-not-merge/hold",
      "kind/documentation",
      "kind/test"
    ]
  },
  {
    "number": 36462,
    "repo": "backstage/backstage",
    "title": "Fix(scaffolder): allow clearing selection in RepoOwnerPicker and RepoBranchPicker",
    "url": "https://github.com/backstage/backstage/pull/36462",
    "state": "closed",
    "draft": false,
    "created_at": "2026-10-25",
    "closed_at": "2026-11-05",
    "labels": [
      "area:scaffolder",
      "size:large",
      "waiting-for:review"
    ]
  },
  {
    "number": 17708,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: add cohort and topology to pass-through commands",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17708",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-24",
    "closed_at": "2026-10-27",
    "labels": [
      "kind/feature",
      "release-note",
      "lgtm",
      "size/XXL",
      "approved"
    ]
  },
  {
    "number": 11701,
    "repo": "backstage/community-plugins",
    "title": "feat(adr): support document categories and grouped filtering",
    "url": "https://github.com/backstage/community-plugins/pull/11701",
    "state": "open",
    "draft": false,
    "created_at": "2026-10-24",
    "closed_at": null,
    "labels": [
      "stale",
      "workspace/adr"
    ]
  },
  {
    "number": 17611,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] test: Deflake provisioning integration test by polling admission check state instead of sleeping",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17611",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-22",
    "closed_at": "2026-10-22",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M"
    ]
  },
  {
    "number": 36423,
    "repo": "backstage/backstage",
    "title": "fix(scaffolder): address accessibility gaps in BUI form templates",
    "url": "https://github.com/backstage/backstage/pull/36423",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-22",
    "closed_at": "2026-11-08",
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
    "draft": false,
    "created_at": "2026-10-22",
    "closed_at": "2026-11-10",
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
    "draft": false,
    "created_at": "2026-10-22",
    "closed_at": "2026-10-22",
    "labels": [
      "area:scaffolder",
      "size:medium",
      "waiting-for:review"
    ]
  },
  {
    "number": 1244,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: validate DisaggregatedSet placementPolicy topology key format",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1244",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-21",
    "closed_at": "2026-10-26",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "release-note",
      "approved"
    ]
  },
  {
    "number": 17575,
    "repo": "kubernetes-sigs/kueue",
    "title": "deployment: allow mutating queue-name on active Deployments",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17575",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-21",
    "closed_at": "2026-11-12",
    "labels": [
      "kind/feature",
      "release-note",
      "size/L",
      "lgtm",
      "approved",
      "area/integrations"
    ]
  },
  {
    "number": 126999,
    "repo": "ClickHouse/ClickHouse",
    "title": "Fix missing rows in text index with case-insensitive regex alternations",
    "url": "https://github.com/ClickHouse/ClickHouse/pull/126999",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-20",
    "closed_at": "2026-12-22",
    "labels": [
      "pr-bugfix",
      "can be tested",
      "pr-synced-to-cloud",
      "comp-text-index",
      "external"
    ]
  },
  {
    "number": 17399,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] doc: add missing annotations to labels_and_annotations reference",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17399",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-19",
    "closed_at": "2026-10-19",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/documentation",
      "size/S",
      "area/website"
    ]
  },
  {
    "number": 126664,
    "repo": "ClickHouse/ClickHouse",
    "title": "Fix JSON array subscript optimization to subcolumn when table has index",
    "url": "https://github.com/ClickHouse/ClickHouse/pull/126664",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-19",
    "closed_at": "2026-12-20",
    "labels": [
      "comp-query-analyzer",
      "can be tested",
      "pr-synced-to-cloud",
      "external"
    ]
  },
  {
    "number": 17387,
    "repo": "kubernetes-sigs/kueue",
    "title": "kep(17297): plain pod fail-fast policy",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17387",
    "state": "closed",
    "draft": false,
    "created_at": "2026-10-18",
    "closed_at": "2026-11-28",
    "labels": [
      "size/L",
      "release-note-none",
      "area/multikueue",
      "kind/kep",
      "area/integrations"
    ]
  },
  {
    "number": 6108,
    "repo": "kubernetes-sigs/kubebuilder",
    "title": "\ud83c\udf31 test: add integration spec covering webhook update path under envtest",
    "url": "https://github.com/kubernetes-sigs/kubebuilder/pull/6108",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-16",
    "closed_at": "2026-12-29",
    "labels": [
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 49368,
    "repo": "cilium/cilium",
    "title": "loadbalancer/maps: report pressure metrics for LRU hash maps",
    "url": "https://github.com/cilium/cilium/pull/49368",
    "state": "open",
    "draft": false,
    "created_at": "2026-10-14",
    "closed_at": null,
    "labels": [
      "release-note/minor",
      "stale",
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
    "draft": false,
    "created_at": "2026-10-13",
    "closed_at": "2026-10-15",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "size/M",
      "kind/documentation",
      "area/website"
    ]
  },
  {
    "number": 17067,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: Add GinkgoHelper to queue assertion helpers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17067",
    "state": "closed",
    "draft": false,
    "created_at": "2026-10-12",
    "closed_at": "2026-10-13",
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
    "draft": false,
    "created_at": "2026-10-11",
    "closed_at": "2026-10-22",
    "labels": [
      "lgtm",
      "kind/flake",
      "release-note-none",
      "approved",
      "size/M",
      "area/testing"
    ]
  },
  {
    "number": 17055,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: Skip remote ClusterQueue check on create localqueue client \u2026",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17055",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-10",
    "closed_at": "2026-10-13",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 17012,
    "repo": "kubernetes-sigs/kueue",
    "title": "Default ConcurrentAdmissionPolicy migration mode to TryPreferredFlavors",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/17012",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-09",
    "closed_at": "2026-11-06",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "release-note-action-required",
      "approved"
    ]
  },
  {
    "number": 36096,
    "repo": "backstage/backstage",
    "title": "feat(scaffolder): add viewer-aware template filtering",
    "url": "https://github.com/backstage/backstage/pull/36096",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-09",
    "closed_at": "2026-10-27",
    "labels": [
      "area:documentation",
      "area:scaffolder",
      "size:medium",
      "waiting-for:merge"
    ]
  },
  {
    "number": 1141,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: configure Helm webhook port consistently",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1141",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-08",
    "closed_at": "2026-10-09",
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
    "draft": false,
    "created_at": "2026-10-08",
    "closed_at": "2026-10-08",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 16981,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueuectl: Accept hyphenated resource names in create clusterqueue",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16981",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-08",
    "closed_at": "2026-10-08",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved",
      "size/S"
    ]
  },
  {
    "number": 36080,
    "repo": "backstage/backstage",
    "title": "chore(deps): update webpack-dev-middleware to 7.4.6",
    "url": "https://github.com/backstage/backstage/pull/36080",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-08",
    "closed_at": "2026-10-08",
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
    "draft": false,
    "created_at": "2026-10-08",
    "closed_at": "2026-10-09",
    "labels": [
      "size:small",
      "waiting-for:author"
    ]
  },
  {
    "number": 16868,
    "repo": "kubernetes-sigs/kueue",
    "title": "metrics: expose cluster_queue_dra_devices_reserved and pending metrics",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16868",
    "state": "closed",
    "draft": false,
    "created_at": "2026-10-07",
    "closed_at": "2026-10-30",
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
    "draft": false,
    "created_at": "2026-10-07",
    "closed_at": "2026-10-21",
    "labels": [
      "kind/feature",
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 16637,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] verify: validate generated RBAC subject and roleRef relationships in CI",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16637",
    "state": "merged",
    "draft": false,
    "created_at": "2026-10-03",
    "closed_at": "2026-10-04",
    "labels": [
      "kind/feature",
      "lgtm",
      "release-note-none",
      "size/XL",
      "approved"
    ]
  },
  {
    "number": 16636,
    "repo": "kubernetes-sigs/kueue",
    "title": "test(dra): verify node-allocatable devices are charged by mapping only",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16636",
    "state": "open",
    "draft": false,
    "created_at": "2026-10-03",
    "closed_at": null,
    "labels": [
      "release-note-none",
      "size/M",
      "needs-rebase",
      "do-not-merge/hold",
      "kind/test",
      "area/dra"
    ]
  },
  {
    "number": 16631,
    "repo": "kubernetes-sigs/kueue",
    "title": "kep(2941): define node-allocatable resource quota accounting",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16631",
    "state": "open",
    "draft": false,
    "created_at": "2026-10-03",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-10-02",
    "closed_at": "2026-10-30",
    "labels": [
      "size/XL",
      "lgtm",
      "ok-to-test",
      "approved",
      "kind/cleanup",
      "release-note-none"
    ]
  },
  {
    "number": 16441,
    "repo": "kubernetes-sigs/kueue",
    "title": "dra: support node-allocatable resource quota accounting",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16441",
    "state": "closed",
    "draft": false,
    "created_at": "2026-09-30",
    "closed_at": "2026-12-07",
    "labels": [
      "kind/feature",
      "release-note",
      "lifecycle/stale",
      "size/L",
      "lgtm",
      "area/dra"
    ]
  },
  {
    "number": 16394,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueueviz: add missing Alert import in Workloads page",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16394",
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-30",
    "closed_at": "2026-09-30",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved",
      "size/XS",
      "area/dashboard"
    ]
  },
  {
    "number": 16392,
    "repo": "kubernetes-sigs/kueue",
    "title": "kueueviz: fix missing Status cell and nil-slice response on LocalQueue detail",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16392",
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-30",
    "closed_at": "2026-10-05",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved",
      "size/XS",
      "area/dashboard"
    ]
  },
  {
    "number": 13597,
    "repo": "kubernetes-sigs/kubespray",
    "title": "ci: add OKE Resource Manager stack for CI migration",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13597",
    "state": "open",
    "draft": false,
    "created_at": "2026-09-29",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-09-28",
    "closed_at": "2026-09-30",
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
    "draft": false,
    "created_at": "2026-09-28",
    "closed_at": "2026-09-28",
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
    "draft": false,
    "created_at": "2026-09-27",
    "closed_at": "2026-10-02",
    "labels": [
      "kind/feature",
      "lgtm",
      "release-note-none",
      "size/XL",
      "approved"
    ]
  },
  {
    "number": 1094,
    "repo": "kubernetes-sigs/lws",
    "title": "feat: graduate LeaderWorkerSet configuration API to v1",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1094",
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-24",
    "closed_at": "2026-09-26",
    "labels": [
      "kind/feature",
      "lgtm",
      "size/XXL",
      "approved",
      "kind/api-change"
    ]
  },
  {
    "number": 1086,
    "repo": "kubernetes-sigs/lws",
    "title": "test: add a Helm upgrade e2e for the v0.7.0 CRD migration path",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1086",
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-23",
    "closed_at": "2026-09-26",
    "labels": [
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 16051,
    "repo": "kubernetes-sigs/kueue",
    "title": "Cherry pick 16047 to release 0.18",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16051",
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-23",
    "closed_at": "2026-09-23",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 16050,
    "repo": "kubernetes-sigs/kueue",
    "title": "Cherry pick 16047 to release 0.19",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16050",
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-23",
    "closed_at": "2026-09-23",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 16047,
    "repo": "kubernetes-sigs/kueue",
    "title": "Prevent pod-level requests from undercounting containers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16047",
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-23",
    "closed_at": "2026-09-23",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm",
      "approved"
    ]
  },
  {
    "number": 16046,
    "repo": "kubernetes-sigs/kueue",
    "title": "Prevent pod-level requests from undercounting containers",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/16046",
    "state": "closed",
    "draft": true,
    "created_at": "2026-09-23",
    "closed_at": "2026-09-23",
    "labels": [
      "kind/bug",
      "size/L",
      "do-not-merge/work-in-progress",
      "do-not-merge/release-note-label-needed"
    ]
  },
  {
    "number": 1060,
    "repo": "kubernetes-sigs/lws",
    "title": "docs: document supported Kubernetes versions and TestGrid links",
    "url": "https://github.com/kubernetes-sigs/lws/pull/1060",
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-19",
    "closed_at": "2026-09-22",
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
    "draft": false,
    "created_at": "2026-09-18",
    "closed_at": "2026-11-06",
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
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-14",
    "closed_at": "2026-12-24",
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
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-14",
    "closed_at": "2026-12-24",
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
    "state": "merged",
    "draft": false,
    "created_at": "2026-09-14",
    "closed_at": "2026-12-24",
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
    "draft": false,
    "created_at": "2026-09-14",
    "closed_at": "2026-09-17",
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
    "draft": false,
    "created_at": "2026-08-20",
    "closed_at": "2026-08-24",
    "labels": [
      "kind/bug",
      "lgtm",
      "size/M",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 14559,
    "repo": "kubernetes-sigs/kueue",
    "title": "Cherry pick 14020 to release 0.18",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14559",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-17",
    "closed_at": "2026-08-17",
    "labels": [
      "release-note",
      "size/L",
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
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-18",
    "labels": [
      "size/M",
      "ok-to-test"
    ]
  },
  {
    "number": 14020,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(multikueue): prevent establishWatch from blocking on timeout",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14020",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-17",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 14019,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(kueuectl): fix grammar and formatting in list pods help text",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14019",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-08",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "ok-to-test",
      "size/XS"
    ]
  },
  {
    "number": 14018,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(webhook): correct typos and grammar in webhook error messages",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14018",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-08",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "ok-to-test",
      "size/XS"
    ]
  },
  {
    "number": 14011,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(debugger): prevent signal handler leak on context cancellation",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/14011",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-08",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "ok-to-test",
      "size/XS"
    ]
  },
  {
    "number": 13984,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(kueueviz): safely render error details and handle circular error \u2026",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13984",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-09",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved",
      "ok-to-test",
      "size/S",
      "area/dashboard"
    ]
  },
  {
    "number": 13983,
    "repo": "kubernetes-sigs/kueue",
    "title": "cleanup(kueueviz): remove noisy console.log and error output from fro\u2026",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13983",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-11",
    "labels": [
      "release-note",
      "lgtm",
      "approved",
      "kind/cleanup",
      "ok-to-test",
      "size/XS",
      "area/dashboard"
    ]
  },
  {
    "number": 13981,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: fix issue number for tainted-node eviction in README roadmap",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13981",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-08",
    "labels": [
      "lgtm",
      "release-note-none",
      "approved",
      "ok-to-test",
      "size/XS",
      "kind/documentation"
    ]
  },
  {
    "number": 13980,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: fix ProvisioningClassDetails typo in ProvisioningRequest doc",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13980",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-08",
    "closed_at": "2026-08-08",
    "labels": [
      "release-note",
      "lgtm",
      "approved",
      "ok-to-test",
      "size/XS",
      "kind/documentation"
    ]
  },
  {
    "number": 364,
    "repo": "kubernetes-sigs/node-readiness-controller",
    "title": "docs: add Cilium CNI integration example and documentation (#121)",
    "url": "https://github.com/kubernetes-sigs/node-readiness-controller/pull/364",
    "state": "closed",
    "draft": false,
    "created_at": "2026-08-06",
    "closed_at": "2026-11-07",
    "labels": [
      "lifecycle/stale",
      "needs-rebase",
      "needs-ok-to-test",
      "size/M"
    ]
  },
  {
    "number": 966,
    "repo": "kubernetes-sigs/lws",
    "title": "Validate generated LWS/Service name lengths at DisaggregatedSet admission",
    "url": "https://github.com/kubernetes-sigs/lws/pull/966",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-06",
    "closed_at": "2026-08-18",
    "labels": [
      "kind/bug",
      "size/L",
      "lgtm",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 13912,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(workload): cache RuntimeClasses in queue manager for workload resource adjustments",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13912",
    "state": "closed",
    "draft": false,
    "created_at": "2026-08-06",
    "closed_at": "2026-09-23",
    "labels": [
      "release-note",
      "size/M",
      "kind/cleanup",
      "ok-to-test"
    ]
  },
  {
    "number": 284,
    "repo": "kubernetes-sigs/dra-driver-cpu",
    "title": "cleanup: simplify CPUInfoProvider interface by removing GetCPUInfos",
    "url": "https://github.com/kubernetes-sigs/dra-driver-cpu/pull/284",
    "state": "closed",
    "draft": false,
    "created_at": "2026-08-06",
    "closed_at": "2026-08-06",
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
    "draft": false,
    "created_at": "2026-08-03",
    "closed_at": "2026-08-04",
    "labels": [
      "release-note",
      "size/L",
      "lgtm",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 13776,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.19] fix(webhook): validate labels and annotations in Workload PodSets template metadata",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13776",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-03",
    "closed_at": "2026-08-04",
    "labels": [
      "release-note",
      "size/L",
      "lgtm",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 13774,
    "repo": "kubernetes-sigs/kueue",
    "title": "Deactive ClusterQueue when there is a cycle in the hierarchy",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13774",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-03",
    "closed_at": "2026-09-14",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 56764,
    "repo": "kubernetes/website",
    "title": "Add Kubernetes metrics monitoring tutorial",
    "url": "https://github.com/kubernetes/website/pull/56764",
    "state": "closed",
    "draft": false,
    "created_at": "2026-08-02",
    "closed_at": "2026-11-23",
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
    "draft": false,
    "created_at": "2026-08-02",
    "closed_at": "2026-11-23",
    "labels": [
      "size/S",
      "needs-rebase",
      "sig/network",
      "lifecycle/stale",
      "language/en"
    ]
  },
  {
    "number": 56762,
    "repo": "kubernetes/website",
    "title": "Document PodResources API reporting semantics",
    "url": "https://github.com/kubernetes/website/pull/56762",
    "state": "closed",
    "draft": false,
    "created_at": "2026-08-02",
    "closed_at": "2026-11-23",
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
    "draft": false,
    "created_at": "2026-08-02",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-08-02",
    "closed_at": "2026-08-30",
    "labels": [
      "size/M",
      "sig/api-machinery",
      "language/en"
    ]
  },
  {
    "number": 3201,
    "repo": "kubernetes-sigs/karpenter",
    "title": "feat: support LeastAllocated placement strategy for scheduling simulation",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/3201",
    "state": "open",
    "draft": false,
    "created_at": "2026-08-02",
    "closed_at": null,
    "labels": [
      "lifecycle/rotten",
      "size/L",
      "needs-rebase"
    ]
  },
  {
    "number": 47683,
    "repo": "cilium/cilium",
    "title": "ipcache/fake: use netip.Addr for node events",
    "url": "https://github.com/cilium/cilium/pull/47683",
    "state": "merged",
    "draft": false,
    "created_at": "2026-08-02",
    "closed_at": "2026-09-18",
    "labels": [
      "release-note/misc",
      "kind/community-contribution"
    ]
  },
  {
    "number": 3200,
    "repo": "kubernetes-sigs/karpenter",
    "title": "fix: resolve DRA ResourceClaimTemplates for CapacityBuffer virtual pods",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/3200",
    "state": "open",
    "draft": false,
    "created_at": "2026-08-01",
    "closed_at": null,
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
    "draft": false,
    "created_at": "2026-07-31",
    "closed_at": "2026-08-03",
    "labels": [
      "lgtm",
      "size/M",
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
    "draft": false,
    "created_at": "2026-07-30",
    "closed_at": "2026-09-02",
    "labels": [
      "size/XL",
      "lgtm",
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
    "draft": false,
    "created_at": "2026-07-30",
    "closed_at": "2026-09-18",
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
    "draft": false,
    "created_at": "2026-07-30",
    "closed_at": "2026-08-03",
    "labels": [
      "kind/bug",
      "release-note",
      "size/L",
      "lgtm",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 13661,
    "repo": "kubernetes-sigs/kueue",
    "title": "[release-0.18] fix(jobframework): fallback to annotation for prebuilt workload names exceeding 63 chars",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13661",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-30",
    "closed_at": "2026-07-30",
    "labels": [
      "release-note",
      "lgtm",
      "approved",
      "ok-to-test",
      "size/S"
    ]
  },
  {
    "number": 947,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: skip creating SubdomainUniquePerReplica headless service for deleting leader pod",
    "url": "https://github.com/kubernetes-sigs/lws/pull/947",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-29",
    "closed_at": "2026-08-18",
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
    "draft": false,
    "created_at": "2026-07-29",
    "closed_at": "2026-08-03",
    "labels": [
      "kind/bug",
      "size/XS",
      "lgtm",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 13637,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(logging): use structured fields for V(3)+ logging and event messages",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13637",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-29",
    "closed_at": "2026-07-30",
    "labels": [
      "release-note",
      "lgtm",
      "approved",
      "kind/cleanup",
      "ok-to-test",
      "size/S"
    ]
  },
  {
    "number": 13636,
    "repo": "kubernetes-sigs/kueue",
    "title": "fix(jobframework): fallback to annotation for prebuilt workload names exceeding 63 chars",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13636",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-29",
    "closed_at": "2026-07-30",
    "labels": [
      "kind/bug",
      "release-note",
      "lgtm",
      "approved",
      "ok-to-test",
      "size/S"
    ]
  },
  {
    "number": 319,
    "repo": "kubernetes-sigs/kube-agentic-networking",
    "title": "feat: add Programmed status condition to XAccessPolicy (#314)",
    "url": "https://github.com/kubernetes-sigs/kube-agentic-networking/pull/319",
    "state": "open",
    "draft": false,
    "created_at": "2026-07-29",
    "closed_at": null,
    "labels": [
      "ok-to-test",
      "size/XL"
    ]
  },
  {
    "number": 28965,
    "repo": "argoproj/argo-cd",
    "title": "fix(controller): update ReconciledAt timestamp on all status reconciliations (#28934)",
    "url": "https://github.com/argoproj/argo-cd/pull/28965",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-29",
    "closed_at": "2026-08-28",
    "labels": []
  },
  {
    "number": 28964,
    "repo": "argoproj/argo-cd",
    "title": "fix(cache): prevent deadlock in EnsureSynced during watch retries (#28928)",
    "url": "https://github.com/argoproj/argo-cd/pull/28964",
    "state": "open",
    "draft": false,
    "created_at": "2026-07-29",
    "closed_at": null,
    "labels": []
  },
  {
    "number": 140999,
    "repo": "kubernetes/kubernetes",
    "title": "Make MoreImportantVictim deterministic for equal start times",
    "url": "https://github.com/kubernetes/kubernetes/pull/140999",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-28",
    "closed_at": "2026-08-27",
    "labels": [
      "kind/cleanup",
      "sig/scheduling",
      "lgtm",
      "size/L",
      "kind/flake",
      "release-note-none",
      "approved",
      "ok-to-test",
      "needs-priority",
      "needs-triage"
    ]
  },
  {
    "number": 13604,
    "repo": "kubernetes-sigs/kueue",
    "title": "docs: reorganize community tabs into Join Us and User Showcase",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13604",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-28",
    "closed_at": "2026-07-29",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved",
      "ok-to-test",
      "kind/documentation"
    ]
  },
  {
    "number": 13603,
    "repo": "kubernetes-sigs/kueue",
    "title": "test: standardize and consolidate nodeEventsPredicate tests",
    "url": "https://github.com/kubernetes-sigs/kueue/pull/13603",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-28",
    "closed_at": "2026-07-29",
    "labels": [
      "size/L",
      "lgtm",
      "release-note-none",
      "approved",
      "kind/cleanup",
      "ok-to-test"
    ]
  },
  {
    "number": 936,
    "repo": "kubernetes-sigs/lws",
    "title": "feat: implement KEP-715 In-Place Group Restart",
    "url": "https://github.com/kubernetes-sigs/lws/pull/936",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-23",
    "closed_at": "2026-08-18",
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
    "draft": false,
    "created_at": "2026-07-23",
    "closed_at": "2026-09-22",
    "labels": [
      "size/L",
      "ok-to-test"
    ]
  },
  {
    "number": 13392,
    "repo": "kubernetes-sigs/kubespray",
    "title": "refactor: unify inconsistent variables in apiserver endpoint",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13392",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-23",
    "closed_at": "2026-10-12",
    "labels": [
      "size/L",
      "lgtm",
      "ok-to-test",
      "approved",
      "release-note-action-required"
    ]
  },
  {
    "number": 256,
    "repo": "kubernetes-sigs/kube-api-linter",
    "title": "fix: ignore well-known Kubernetes types in zero value validation",
    "url": "https://github.com/kubernetes-sigs/kube-api-linter/pull/256",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-23",
    "closed_at": "2026-08-06",
    "labels": [
      "size/M"
    ]
  },
  {
    "number": 345,
    "repo": "kubernetes-sigs/container-object-storage-interface",
    "title": "fix: set correct api-approved annotation for CRDs",
    "url": "https://github.com/kubernetes-sigs/container-object-storage-interface/pull/345",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-23",
    "closed_at": "2026-07-30",
    "labels": [
      "needs-ok-to-test",
      "size/S"
    ]
  },
  {
    "number": 4109,
    "repo": "kubernetes-sigs/cluster-api-provider-vsphere",
    "title": "\ud83c\udf31 e2e: stream logs for CPI and CSI to artifacts",
    "url": "https://github.com/kubernetes-sigs/cluster-api-provider-vsphere/pull/4109",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-23",
    "closed_at": "2026-10-02",
    "labels": [
      "size/L",
      "lgtm",
      "approved",
      "tide/merge-method-squash",
      "ok-to-test"
    ]
  },
  {
    "number": 6574,
    "repo": "kubernetes-sigs/external-dns",
    "title": "feat: support multiple namespaces and namespace label selector filtering",
    "url": "https://github.com/kubernetes-sigs/external-dns/pull/6574",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-22",
    "closed_at": "2026-07-26",
    "labels": [
      "source",
      "size/L",
      "needs-ok-to-test",
      "apis"
    ]
  },
  {
    "number": 32453,
    "repo": "helm/helm",
    "title": "test: add missing tests for CacheIndexFile and CacheChartsFile",
    "url": "https://github.com/helm/helm/pull/32453",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-22",
    "closed_at": "2026-10-21",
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
    "draft": false,
    "created_at": "2026-07-22",
    "closed_at": "2026-07-28",
    "labels": []
  },
  {
    "number": 1128,
    "repo": "ramitsurana/awesome-kubernetes",
    "title": "Add kubectl-tripwire to CLI projects list",
    "url": "https://github.com/ramitsurana/awesome-kubernetes/pull/1128",
    "state": "open",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": null,
    "labels": []
  },
  {
    "number": 1,
    "repo": "morningspace/awesome-kubectl-plugins",
    "title": "Add kubectl-tripwire to plugins list",
    "url": "https://github.com/morningspace/awesome-kubectl-plugins/pull/1",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": "2026-07-21",
    "labels": []
  },
  {
    "number": 317,
    "repo": "kubernetes-sigs/node-readiness-controller",
    "title": "docs: add Problem-gate (NPD) example using defaultStatus",
    "url": "https://github.com/kubernetes-sigs/node-readiness-controller/pull/317",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": "2026-08-05",
    "labels": [
      "approved",
      "lgtm",
      "needs-ok-to-test",
      "size/L"
    ]
  },
  {
    "number": 5892,
    "repo": "kubernetes-sigs/kubebuilder",
    "title": "\ud83d\udcd6 docs: add guide for webhook self-signed certs without cert-manager",
    "url": "https://github.com/kubernetes-sigs/kubebuilder/pull/5892",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": "2026-10-14",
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
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": "2026-11-15",
    "labels": [
      "size/M",
      "lgtm",
      "needs-ok-to-test",
      "approved"
    ]
  },
  {
    "number": 318,
    "repo": "kubernetes-sigs/kube-agentic-networking",
    "title": "docs: enhance conformance page with feature details and clearer structure",
    "url": "https://github.com/kubernetes-sigs/kube-agentic-networking/pull/318",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": "2026-07-29",
    "labels": [
      "lgtm",
      "size/M",
      "ok-to-test",
      "approved"
    ]
  },
  {
    "number": 6107,
    "repo": "kubernetes-sigs/krew-index",
    "title": "add plugin: tripwire",
    "url": "https://github.com/kubernetes-sigs/krew-index/pull/6107",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": "2026-07-23",
    "labels": [
      "size/M",
      "lgtm",
      "approved",
      "needs-human-review"
    ]
  },
  {
    "number": 3164,
    "repo": "kubernetes-sigs/karpenter",
    "title": "feat: add karpenter_pods_disrupted_total metric when NodeClaims are disrupted",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/3164",
    "state": "open",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": null,
    "labels": [
      "lifecycle/rotten",
      "needs-rebase",
      "size/M"
    ]
  },
  {
    "number": 43,
    "repo": "ishantanu/awesome-kubectl-plugins",
    "title": "Add kubectl-tripwire to plugins table",
    "url": "https://github.com/ishantanu/awesome-kubectl-plugins/pull/43",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": "2026-07-21",
    "labels": []
  },
  {
    "number": 87,
    "repo": "Azure/kubectl-aks",
    "title": "feat: add --current-node flag and default subscription support",
    "url": "https://github.com/Azure/kubectl-aks/pull/87",
    "state": "open",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": null,
    "labels": []
  },
  {
    "number": 100,
    "repo": "Azure/azure-firewall-egress-controller",
    "title": "fix: make firewall policy and ipgroup provisioning state checks safe and avoid tight loops",
    "url": "https://github.com/Azure/azure-firewall-egress-controller/pull/100",
    "state": "open",
    "draft": false,
    "created_at": "2026-07-21",
    "closed_at": null,
    "labels": []
  },
  {
    "number": 9842,
    "repo": "backstage/community-plugins",
    "title": "chore(airbrake): migrate workspace to Jest 30",
    "url": "https://github.com/backstage/community-plugins/pull/9842",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-20",
    "closed_at": "2026-08-24",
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
    "draft": false,
    "created_at": "2026-07-18",
    "closed_at": "2026-07-29",
    "labels": [
      "needs-ok-to-test",
      "size/S"
    ]
  },
  {
    "number": 15,
    "repo": "Dasmat13/kubecorrelate",
    "title": "feat: add .krew.yaml template for krew-release-bot",
    "url": "https://github.com/Dasmat13/kubecorrelate/pull/15",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-18",
    "closed_at": "2026-07-18",
    "labels": []
  },
  {
    "number": 237,
    "repo": "kubernetes-sigs/dra-driver-cpu",
    "title": "driver: propagate context in Start method",
    "url": "https://github.com/kubernetes-sigs/dra-driver-cpu/pull/237",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-17",
    "closed_at": "2026-07-17",
    "labels": [
      "approved",
      "size/XS",
      "lgtm",
      "ok-to-test"
    ]
  },
  {
    "number": 932,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: prevent nil pointer panics in webhook and controller",
    "url": "https://github.com/kubernetes-sigs/lws/pull/932",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-16",
    "closed_at": "2026-09-07",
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
    "draft": true,
    "created_at": "2026-07-16",
    "closed_at": "2026-07-16",
    "labels": [
      "do-not-merge/work-in-progress",
      "size/L",
      "needs-ok-to-test"
    ]
  },
  {
    "number": 6081,
    "repo": "kubernetes-sigs/krew-index",
    "title": "Update correlate to v0.1.4",
    "url": "https://github.com/kubernetes-sigs/krew-index/pull/6081",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-16",
    "closed_at": "2026-07-19",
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
    "draft": false,
    "created_at": "2026-07-16",
    "closed_at": null,
    "labels": [
      "size/L",
      "ok-to-test"
    ]
  },
  {
    "number": 14938,
    "repo": "TheAlgorithms/Python",
    "title": "fix: raise ValueError for zero input in binary_count_trailing_zeros",
    "url": "https://github.com/TheAlgorithms/Python/pull/14938",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-15",
    "closed_at": "2026-09-04",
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
    "draft": false,
    "created_at": "2026-07-15",
    "closed_at": "2026-07-15",
    "labels": [
      "invalid",
      "awaiting reviews"
    ]
  },
  {
    "number": 24566,
    "repo": "lingdojo/kana-dojo",
    "title": "ome punch girl",
    "url": "https://github.com/lingdojo/kana-dojo/pull/24566",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-15",
    "closed_at": "2026-07-15",
    "labels": []
  },
  {
    "number": 6078,
    "repo": "kubernetes-sigs/krew-index",
    "title": "Add correlate plugin v0.1.2",
    "url": "https://github.com/kubernetes-sigs/krew-index/pull/6078",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-15",
    "closed_at": "2026-07-15",
    "labels": [
      "size/M",
      "lgtm",
      "approved",
      "needs-human-review"
    ]
  },
  {
    "number": 1,
    "repo": "Dasmat13/Python",
    "title": "fix: raise ValueError for zero input in binary_count_trailing_zeros",
    "url": "https://github.com/Dasmat13/Python/pull/1",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-15",
    "closed_at": "2026-07-15",
    "labels": []
  },
  {
    "number": 927,
    "repo": "kubernetes-sigs/lws",
    "title": "cleanup: add upgrade E2E test CI",
    "url": "https://github.com/kubernetes-sigs/lws/pull/927",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-14",
    "closed_at": "2026-07-21",
    "labels": [
      "size/L",
      "needs-ok-to-test"
    ]
  },
  {
    "number": 24,
    "repo": "Dasmat13/oss-portfolio",
    "title": "feat: rename project to GitHub Contribution Showcase",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/24",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-14",
    "closed_at": "2026-07-14",
    "labels": []
  },
  {
    "number": 905,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(unsubscribe): replace in-memory rate limiter with Redis-backed generalLimiter",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/905",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-15",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:exceptional",
      "type:security",
      "type:refactor",
      "gssoc:approved"
    ]
  },
  {
    "number": 904,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(api): escape LIKE metacharacters in search queries",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/904",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-15",
    "labels": [
      "already-implemented"
    ]
  },
  {
    "number": 15,
    "repo": "Dasmat13/oss-portfolio",
    "title": "chore: add stale bot workflow",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/15",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 14,
    "repo": "Dasmat13/oss-portfolio",
    "title": "ci: add lint GitHub Actions workflow",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/14",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 13,
    "repo": "Dasmat13/oss-portfolio",
    "title": "chore: add Dependabot configuration",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/13",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 12,
    "repo": "Dasmat13/oss-portfolio",
    "title": "chore: add .gitignore",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/12",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 11,
    "repo": "Dasmat13/oss-portfolio",
    "title": "chore: add .editorconfig",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/11",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 10,
    "repo": "Dasmat13/oss-portfolio",
    "title": "chore: add PR template",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/10",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 9,
    "repo": "Dasmat13/oss-portfolio",
    "title": "chore: add GitHub feature request issue template",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/9",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 8,
    "repo": "Dasmat13/oss-portfolio",
    "title": "chore: add GitHub bug report issue template",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/8",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 7,
    "repo": "Dasmat13/oss-portfolio",
    "title": "docs: add contributing guide",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/7",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 6,
    "repo": "Dasmat13/oss-portfolio",
    "title": "docs: add CODE_OF_CONDUCT.md",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/6",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 5,
    "repo": "Dasmat13/oss-portfolio",
    "title": "docs: add security policy",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/5",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 4,
    "repo": "Dasmat13/oss-portfolio",
    "title": "docs: add CONTRIBUTORS file",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/4",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 3,
    "repo": "Dasmat13/oss-portfolio",
    "title": "docs: add maintenance milestone to README",
    "url": "https://github.com/Dasmat13/oss-portfolio/pull/3",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 1,
    "repo": "Dasmat13/DoubtDesk",
    "title": "fix(api): escape LIKE metacharacters in search queries",
    "url": "https://github.com/Dasmat13/DoubtDesk/pull/1",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-13",
    "closed_at": "2026-07-13",
    "labels": []
  },
  {
    "number": 13367,
    "repo": "kubernetes-sigs/kubespray",
    "title": "fix: ensure consistent etcd certificate permissions on first etcd node",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13367",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-12",
    "closed_at": "2026-09-28",
    "labels": [
      "kind/bug",
      "size/XS",
      "lgtm",
      "ok-to-test",
      "approved",
      "release-note"
    ]
  },
  {
    "number": 13366,
    "repo": "kubernetes-sigs/kubespray",
    "title": "fix: correct CiliumBGPNodeConfigOverride CRD wait condition and deprecate legacy BGP Peering Policy",
    "url": "https://github.com/kubernetes-sigs/kubespray/pull/13366",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-12",
    "closed_at": "2026-09-26",
    "labels": [
      "kind/bug",
      "size/S",
      "lgtm",
      "ok-to-test",
      "approved",
      "release-note"
    ]
  },
  {
    "number": 140455,
    "repo": "kubernetes/kubernetes",
    "title": "Stop leaked reconciler goroutines in Uncertain reconciler tests",
    "url": "https://github.com/kubernetes/kubernetes/pull/140455",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-11",
    "closed_at": "2026-10-08",
    "labels": [
      "area/kubelet",
      "sig/storage",
      "sig/node",
      "needs-rebase",
      "size/M",
      "kind/flake",
      "release-note-none",
      "priority/important-longterm",
      "needs-ok-to-test",
      "triage/accepted"
    ]
  },
  {
    "number": 140454,
    "repo": "kubernetes/kubernetes",
    "title": "Make MoreImportantVictim deterministic for equal start times",
    "url": "https://github.com/kubernetes/kubernetes/pull/140454",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-11",
    "closed_at": "2026-07-28",
    "labels": [
      "sig/network",
      "area/kubelet",
      "kind/cleanup",
      "sig/scalability",
      "sig/scheduling",
      "area/kube-proxy",
      "area/apiserver",
      "area/kubectl",
      "area/provider/gcp",
      "sig/storage",
      "sig/node",
      "sig/api-machinery",
      "sig/cluster-lifecycle",
      "sig/autoscaling",
      "size/XXL",
      "kind/api-change",
      "sig/contributor-experience",
      "kind/flake",
      "area/release-eng",
      "release-note-none",
      "sig/auth",
      "sig/apps",
      "sig/cli",
      "area/kubeadm",
      "sig/instrumentation",
      "sig/testing",
      "needs-ok-to-test",
      "sig/release",
      "sig/cloud-provider",
      "needs-priority",
      "area/dependency",
      "needs-triage",
      "area/stable-metrics",
      "wg/device-management"
    ]
  },
  {
    "number": 140452,
    "repo": "kubernetes/kubernetes",
    "title": "Make PodGroupMemberPodsOrderingFunc deterministic to fix Windows flake",
    "url": "https://github.com/kubernetes/kubernetes/pull/140452",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-11",
    "closed_at": "2026-07-24",
    "labels": [
      "kind/cleanup",
      "sig/scheduling",
      "size/S",
      "kind/flake",
      "release-note-none",
      "needs-ok-to-test",
      "needs-priority",
      "needs-triage"
    ]
  },
  {
    "number": 140451,
    "repo": "kubernetes/kubernetes",
    "title": "Document that DRA device request Count is unbounded up to MaxInt64",
    "url": "https://github.com/kubernetes/kubernetes/pull/140451",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-11",
    "closed_at": "2026-07-14",
    "labels": [
      "kind/documentation",
      "kind/cleanup",
      "sig/node",
      "sig/api-machinery",
      "size/S",
      "kind/api-change",
      "release-note-none",
      "needs-ok-to-test",
      "needs-priority",
      "needs-triage",
      "wg/device-management"
    ]
  },
  {
    "number": 140450,
    "repo": "kubernetes/kubernetes",
    "title": "DRA: skip counter check for persisted shared allow-multiple devices",
    "url": "https://github.com/kubernetes/kubernetes/pull/140450",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-11",
    "closed_at": "2026-07-11",
    "labels": [
      "kind/bug",
      "sig/node",
      "release-note",
      "size/L",
      "needs-ok-to-test",
      "needs-priority",
      "needs-triage",
      "wg/device-management"
    ]
  },
  {
    "number": 140449,
    "repo": "kubernetes/kubernetes",
    "title": "DRA: use saturating arithmetic in roundUpRange to avoid int64 overflow",
    "url": "https://github.com/kubernetes/kubernetes/pull/140449",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-11",
    "closed_at": "2026-07-14",
    "labels": [
      "kind/bug",
      "sig/node",
      "release-note",
      "size/L",
      "needs-ok-to-test",
      "needs-priority",
      "needs-triage",
      "wg/device-management"
    ]
  },
  {
    "number": 140443,
    "repo": "kubernetes/kubernetes",
    "title": "DRA: scope shared-counter caches by PoolID to avoid cross-driver collisions",
    "url": "https://github.com/kubernetes/kubernetes/pull/140443",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-11",
    "closed_at": "2026-07-11",
    "labels": [
      "kind/bug",
      "sig/node",
      "release-note",
      "size/L",
      "needs-ok-to-test",
      "needs-priority",
      "needs-triage",
      "wg/device-management"
    ]
  },
  {
    "number": 34833,
    "repo": "backstage/backstage",
    "title": "fix(catalog-backend-module-github): log clear warning and abort on missing GitHub App installation",
    "url": "https://github.com/backstage/backstage/pull/34833",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-11",
    "closed_at": "2026-08-29",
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
    "draft": false,
    "created_at": "2026-07-09",
    "closed_at": "2026-07-15",
    "labels": [
      "invalid"
    ]
  },
  {
    "number": 921,
    "repo": "kubernetes-sigs/lws",
    "title": "keps: add KEP-894 LeaderWorkerSet topology-aware scheduling",
    "url": "https://github.com/kubernetes-sigs/lws/pull/921",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-15",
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
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-09",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:clean",
      "type:bug",
      "gssoc:approved"
    ]
  },
  {
    "number": 832,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(backend): scope replies GET user-upvotes to this doubt's reply IDs",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/832",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-09",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:clean",
      "type:bug",
      "gssoc:approved"
    ]
  },
  {
    "number": 831,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(security): add CSRF protection to unsubscribe route",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/831",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-09",
    "labels": [
      "gssoc'26",
      "level:advanced",
      "quality:exceptional",
      "type:security",
      "gssoc:approved"
    ]
  },
  {
    "number": 830,
    "repo": "knoxiboy/DoubtDesk",
    "title": "perf(middleware): cache onboarding DB check in short-lived HttpOnly cookie (#804)",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/830",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-09",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:exceptional",
      "type:security",
      "type:performance",
      "gssoc:approved"
    ]
  },
  {
    "number": 829,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix(moderation): validate action body fields with Zod (#797)",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/829",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-08",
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
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-09",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:exceptional",
      "type:security",
      "gssoc:approved"
    ]
  },
  {
    "number": 819,
    "repo": "knoxiboy/DoubtDesk",
    "title": "fix: reset violationCount and clear block state on expiry in checkUserBlock",
    "url": "https://github.com/knoxiboy/DoubtDesk/pull/819",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-08",
    "labels": [
      "gssoc'26",
      "level:intermediate",
      "quality:clean",
      "type:bug",
      "gssoc:approved"
    ]
  },
  {
    "number": 1,
    "repo": "Dasmat13/backstage",
    "title": "fix(techdocs): isolate DOMPurify instance in useSanitizerTransformer to prevent hook pollution",
    "url": "https://github.com/Dasmat13/backstage/pull/1",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-08",
    "labels": []
  },
  {
    "number": 34811,
    "repo": "backstage/backstage",
    "title": "fix(techdocs): isolate DOMPurify instance to prevent hook pollution",
    "url": "https://github.com/backstage/backstage/pull/34811",
    "state": "merged",
    "draft": false,
    "created_at": "2026-07-08",
    "closed_at": "2026-07-11",
    "labels": [
      "area:techdocs",
      "size:medium",
      "waiting-for:review"
    ]
  },
  {
    "number": 920,
    "repo": "kubernetes-sigs/lws",
    "title": "keps: add KEP-893 DisaggregatedSet CompositePodGroup integration",
    "url": "https://github.com/kubernetes-sigs/lws/pull/920",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-07",
    "closed_at": "2026-07-15",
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
    "draft": false,
    "created_at": "2026-07-07",
    "closed_at": "2026-07-15",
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
    "draft": false,
    "created_at": "2026-07-06",
    "closed_at": "2026-07-22",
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
    "draft": false,
    "created_at": "2026-07-06",
    "closed_at": "2026-07-06",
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
    "draft": false,
    "created_at": "2026-07-03",
    "closed_at": "2026-07-21",
    "labels": []
  },
  {
    "number": 914,
    "repo": "kubernetes-sigs/lws",
    "title": "fix: migrate deprecated commonLabels to labels for kustomize v5",
    "url": "https://github.com/kubernetes-sigs/lws/pull/914",
    "state": "closed",
    "draft": false,
    "created_at": "2026-07-03",
    "closed_at": "2026-07-21",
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
    "draft": false,
    "created_at": "2026-07-03",
    "closed_at": "2026-07-07",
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
    "draft": false,
    "created_at": "2026-07-03",
    "closed_at": "2026-07-16",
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
    "draft": false,
    "created_at": "2026-07-03",
    "closed_at": "2026-07-06",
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
    "draft": false,
    "created_at": "2026-06-30",
    "closed_at": "2026-11-23",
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
    "draft": false,
    "created_at": "2026-06-26",
    "closed_at": null,
    "labels": []
  },
  {
    "number": 11863,
    "repo": "SigNoz/signoz",
    "title": "fix(ui): add padding to prevent pagination overlap in Metrics Explorer",
    "url": "https://github.com/SigNoz/signoz/pull/11863",
    "state": "closed",
    "draft": false,
    "created_at": "2026-06-26",
    "closed_at": "2026-06-26",
    "labels": []
  },
  {
    "number": 901,
    "repo": "kubernetes-sigs/lws",
    "title": "docs(site): add DisaggregatedSet documentation",
    "url": "https://github.com/kubernetes-sigs/lws/pull/901",
    "state": "closed",
    "draft": false,
    "created_at": "2026-06-25",
    "closed_at": "2026-06-30",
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
    "draft": false,
    "created_at": "2026-06-24",
    "closed_at": "2026-06-28",
    "labels": [
      "size/L",
      "needs-ok-to-test"
    ]
  },
  {
    "number": 7323,
    "repo": "expressjs/express",
    "title": "fix(response): throw TypeError on invalid redirect url/status",
    "url": "https://github.com/expressjs/express/pull/7323",
    "state": "closed",
    "draft": false,
    "created_at": "2026-06-20",
    "closed_at": "2026-06-20",
    "labels": [
      "duplicate"
    ]
  },
  {
    "number": 34666,
    "repo": "backstage/backstage",
    "title": "fix(techdocs): isolate DOMPurify instance to prevent hook pollution",
    "url": "https://github.com/backstage/backstage/pull/34666",
    "state": "closed",
    "draft": false,
    "created_at": "2026-06-20",
    "closed_at": "2026-07-07",
    "labels": [
      "area:techdocs",
      "size:medium",
      "waiting-for:review"
    ]
  },
  {
    "number": 11337,
    "repo": "excalidraw/excalidraw",
    "title": "fix: show visual error feedback for invalid hex color input",
    "url": "https://github.com/excalidraw/excalidraw/pull/11337",
    "state": "closed",
    "draft": false,
    "created_at": "2026-05-15",
    "closed_at": "2026-10-03",
    "labels": []
  },
  {
    "number": 11336,
    "repo": "excalidraw/excalidraw",
    "title": "feat: add persistent laser pointer mode (#9884)",
    "url": "https://github.com/excalidraw/excalidraw/pull/11336",
    "state": "closed",
    "draft": false,
    "created_at": "2026-05-15",
    "closed_at": "2026-08-02",
    "labels": []
  },
  {
    "number": 1885,
    "repo": "node-fetch/node-fetch",
    "title": "fix(response): throw RangeError/TypeError for invalid status per Fetch spec",
    "url": "https://github.com/node-fetch/node-fetch/pull/1885",
    "state": "closed",
    "draft": false,
    "created_at": "2026-05-10",
    "closed_at": "2026-07-06",
    "labels": []
  },
  {
    "number": 1657,
    "repo": "meta/stylex",
    "title": "fix: use correct export syntax for default export in babel-plugin types",
    "url": "https://github.com/meta/stylex/pull/1657",
    "state": "closed",
    "draft": false,
    "created_at": "2026-05-10",
    "closed_at": "2026-06-26",
    "labels": [
      "CLA Signed"
    ]
  },
  {
    "number": 15355,
    "repo": "medusajs/medusa",
    "title": "fix(currencies): add GMD to supported currencies",
    "url": "https://github.com/medusajs/medusa/pull/15355",
    "state": "closed",
    "draft": false,
    "created_at": "2026-05-10",
    "closed_at": "2026-05-11",
    "labels": [
      "type: feature",
      "initial-approval"
    ]
  },
  {
    "number": 15206,
    "repo": "medusajs/medusa",
    "title": "fix(admin): add copy action to original translation values",
    "url": "https://github.com/medusajs/medusa/pull/15206",
    "state": "closed",
    "draft": false,
    "created_at": "2026-04-27",
    "closed_at": "2026-04-28",
    "labels": [
      "requires-more"
    ]
  },
  {
    "number": 1,
    "repo": "Dasmat13/docker-gui",
    "title": "token removed id_rsa",
    "url": "https://github.com/Dasmat13/docker-gui/pull/1",
    "state": "merged",
    "draft": false,
    "created_at": "2026-04-23",
    "closed_at": "2026-04-23",
    "labels": []
  },
  {
    "number": 10999,
    "repo": "SigNoz/signoz",
    "title": "fix(frontend): open trace details in new tab from funnel results",
    "url": "https://github.com/SigNoz/signoz/pull/10999",
    "state": "merged",
    "draft": false,
    "created_at": "2026-04-18",
    "closed_at": "2026-05-06",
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
    "draft": false,
    "created_at": "2026-04-15",
    "closed_at": null,
    "labels": []
  },
  {
    "number": 32048,
    "repo": "helm/helm",
    "title": "fix(pull): honor --debug flag in helm pull command",
    "url": "https://github.com/helm/helm/pull/32048",
    "state": "closed",
    "draft": false,
    "created_at": "2026-04-14",
    "closed_at": "2026-10-20",
    "labels": [
      "size/XS",
      "v4.x",
      "Stale"
    ]
  },
  {
    "number": 23940,
    "repo": "zero-to-mastery/start-here-guidelines",
    "title": "docs: Add Dasmat13 to contributors",
    "url": "https://github.com/zero-to-mastery/start-here-guidelines/pull/23940",
    "state": "merged",
    "draft": false,
    "created_at": "2026-04-12",
    "closed_at": "2026-04-18",
    "labels": [
      "Awaiting Maintainer Validation"
    ]
  },
  {
    "number": 8509,
    "repo": "prometheus-operator/prometheus-operator",
    "title": "feat: Add kal maxlength and maxitems validation to all remaining CRD fields",
    "url": "https://github.com/prometheus-operator/prometheus-operator/pull/8509",
    "state": "open",
    "draft": false,
    "created_at": "2026-04-12",
    "closed_at": null,
    "labels": [
      "stale",
      "size/XL"
    ]
  },
  {
    "number": 811,
    "repo": "kubernetes-sigs/lws",
    "title": "docs: add DisaggregatedSet documentation",
    "url": "https://github.com/kubernetes-sigs/lws/pull/811",
    "state": "merged",
    "draft": false,
    "created_at": "2026-04-12",
    "closed_at": "2026-07-02",
    "labels": [
      "size/XL",
      "lgtm",
      "approved",
      "ok-to-test"
    ]
  },
  {
    "number": 2964,
    "repo": "kubernetes-sigs/karpenter",
    "title": "fix: accumulate podCount correctly in LogValues reducer",
    "url": "https://github.com/kubernetes-sigs/karpenter/pull/2964",
    "state": "closed",
    "draft": false,
    "created_at": "2026-04-12",
    "closed_at": "2026-04-20",
    "labels": [
      "size/XS",
      "needs-ok-to-test"
    ]
  },
  {
    "number": 1,
    "repo": "Dasmat13/KubeKingdom",
    "title": "Update README.md",
    "url": "https://github.com/Dasmat13/KubeKingdom/pull/1",
    "state": "merged",
    "draft": false,
    "created_at": "2025-07-20",
    "closed_at": "2025-07-20",
    "labels": []
  },
  {
    "number": 100128,
    "repo": "firstcontributions/first-contributions",
    "title": "Add dasmat to Contributors list",
    "url": "https://github.com/firstcontributions/first-contributions/pull/100128",
    "state": "merged",
    "draft": false,
    "created_at": "2025-07-09",
    "closed_at": "2025-07-09",
    "labels": []
  },
  {
    "number": 1,
    "repo": "Dasmat13/Sintara-Shop-Cloud-Native-E-commerce-App",
    "title": "Update README.md",
    "url": "https://github.com/Dasmat13/Sintara-Shop-Cloud-Native-E-commerce-App/pull/1",
    "state": "merged",
    "draft": false,
    "created_at": "2025-07-04",
    "closed_at": "2025-07-04",
    "labels": []
  }
];
