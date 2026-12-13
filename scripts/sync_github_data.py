#!/usr/bin/env python3
"""Sync upstream PRs, issues, org memberships, and contribution calendar for Dasmat13."""

from __future__ import annotations

import datetime as dt
import json
import os
import subprocess
import urllib.parse
import urllib.request
from collections import Counter
from pathlib import Path

USERNAME = "Dasmat13"
ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "src" / "data" / "portfolioData.ts"

SKIP_PR_REPOS = {
    "Dasmat13/oss-portfolio",
    "Dasmat13/kubecorrelate",
    "Dasmat13/Python",
    "Dasmat13/DoubtDesk",
    "Dasmat13/backstage",
    "Dasmat13/github_action",
    "Dasmat13/docker-gui",
    "Dasmat13/KubeKingdom",
    "Dasmat13/Sintara-Shop-Cloud-Native-E-commerce-App",
    "firstcontributions/first-contributions",
    "zero-to-mastery/start-here-guidelines",
    "lingdojo/kana-dojo",
    "ishantanu/awesome-kubectl-plugins",
    "morningspace/awesome-kubectl-plugins",
    "ramitsurana/awesome-kubernetes",
}

SKIP_ISSUE_REPOS = {
    "GitHub-Campus-IITM/support",
    "Py-Contributors/support",
}

CURATED_IMPACTS: dict[tuple[str, int], str] = {
    ("kubernetes-sigs/kueue", 21098): "Skips local ResourceSlice checks when validating MultiKueue counters and capacity.",
    ("kubernetes-sigs/kueue", 21097): "Injects and validates ElasticJobSchedulingGate inside RayJob and RayService admission webhooks.",
    ("kubernetes-sigs/kueue", 21096): "Adds Topology, AdmissionCheck, and scheduling detail views to the kueueviz dashboard.",
    ("kubernetes-sigs/kueue", 20753): "Adds shell completion support for the --output flag in kueuectl.",
    ("kubernetes-sigs/kueue", 20629): "Rejects empty-key tolerations with '=' or missing effect in kueuectl CLI validation.",
    ("kubernetes-sigs/kueue", 20624): "Fixes filterList slice capacity and --for type error handling in kueuectl list workload.",
    ("kubernetes-sigs/kueue", 20048): "Adds --cohort filter flag to kueuectl list clusterqueue.",
    ("kubernetes-sigs/kueue", 17937): "Introduces the DisableStatefulSetWorkloadNameFallback feature gate.",
    ("kubernetes-sigs/kueue", 17788): "Adds standalone unit test coverage for kueuectl commands.",
    ("kubernetes-sigs/kueue", 17708): "Extends kueuectl with cohort and topology pass-through flags.",
    ("kubernetes-sigs/kueue", 17055): "Fixes dry-run and client check handling in kueuectl.",
    ("kubernetes-sigs/kueue", 16981): "Supports hyphenated resource names in kueuectl commands.",
    ("kubernetes-sigs/kueue", 13681): "Propagates errors from AdjustResources instead of silently dropping quota calculation failures.",
    ("kubernetes-sigs/kueue", 13679): "Validates RFC 1123 labels and annotations on Workload PodSets template metadata in webhooks.",
    ("kubernetes-sigs/kueue", 13661): "Backports annotation fallback for prebuilt workload names exceeding the 63-character label limit.",
    ("kubernetes-sigs/lws", 1437): "Guards against nil LeaderWorkerTemplate.Size dereferences across LWS controllers.",
    ("kubernetes-sigs/lws", 1303): "Prevents nil pointer panic when subGroupPolicyType is omitted.",
    ("kubernetes-sigs/lws", 1298): "Requeues DisaggregatedSet reconciliation when replica groups remain pending during updateStatus.",
    ("kubernetes-sigs/lws", 1269): "Skips reconciling deleting DisaggregatedSets and terminating child resources.",
    ("kubernetes-sigs/lws", 1244): "Validates DisaggregatedSet placementPolicy topology key format in admission webhooks.",
    ("kubernetes-sigs/lws", 1094): "Graduates the LeaderWorkerSet configuration API to v1.",
    ("kubernetes-sigs/lws", 913): "Enforces [0, 1000000] replica bounds in admission webhooks to prevent overflow.",
    ("kubernetes-sigs/lws", 912): "Rejects conflicting maxSurge=0 and maxUnavailable=0 rollout configurations in DisaggregatedSet.",
    ("kubernetes-sigs/kubespray", 13802): "Added to Kubespray OWNERS as a reviewer for the Cilium network plugin.",
    ("kubernetes-sigs/kubespray", 13716): "Avoids regenerating existing etcd TLS certificates when force_etcd_cert_refresh is false.",
    ("kubernetes-sigs/kubespray", 13603): "Extracts DNS configuration from kubernetes/preinstall into a dedicated dns_config role.",
    ("kubernetes-sigs/kubespray", 13367): "Enforces 0600 permissions on bootstrap etcd certificates on the first etcd node.",
    ("kubernetes/kubernetes", 140999): "Makes scheduler MoreImportantVictim tie-breaking deterministic when pods share equal start times.",
    ("mindersec/minder", 7479): "Fixes hunk header parsing and no-newline tracking in Minder full diff ingestion.",
    ("mindersec/minder", 7465): "Normalizes nested numeric types inside the OpenSSF Minder JQ rule evaluator.",
    ("backstage/backstage", 36533): "Preserves backend error details and displays progress state in ScheduledTasksContent.",
    ("backstage/backstage", 36527): "Returns HTTP 400 instead of 500 on invalid entity schema validation in catalog-backend.",
    ("backstage/backstage", 36423): "Resolves keyboard and ARIA accessibility gaps in Backstage UI scaffolder forms.",
    ("backstage/backstage", 36331): "Adds multi-select schema support to the Backstage UI SelectWidget.",
    ("backstage/backstage", 36096): "Adds viewer-aware template filtering in the Backstage scaffolder.",
    ("backstage/backstage", 34833): "Handles missing GitHub App installations gracefully in catalog-backend-module-github.",
    ("backstage/backstage", 34811): "Isolates DOMPurify instances in TechDocs to prevent sanitizer hook pollution.",
    ("argoproj/argo-cd", 28964): "Prevents a deadlock in EnsureSynced during cluster cache watch retries.",
    ("argoproj/argo-cd", 28867): "Adds unit test coverage for Argo CD util/hash helpers.",
    ("meshery/meshery", 25491): "Resolves connection chip icons directly from Meshery connection definitions.",
    ("cilium/cilium", 49368): "Reports pressure metrics for Cilium loadbalancer LRU hash maps.",
    ("cilium/cilium", 47683): "Migrates fake ipcache node event tracking to zero-allocation netip.Addr.",
    ("ClickHouse/ClickHouse", 126999): "Fixes missing rows in ClickHouse text index for case-insensitive regex alternations.",
    ("ClickHouse/ClickHouse", 126664): "Fixes JSON array subscript subcolumn optimization when tables carry indexes.",
    ("SigNoz/signoz", 10999): "Opens trace details in a new tab from SigNoz funnel query results.",
    ("kubernetes-sigs/reference-docs", 478): "Strips all JSON tag options from struct field names during genref docs generation.",
    ("kubernetes-sigs/krew-index", 6107): "Publishes kubectl-tripwire into the official Kubernetes Krew plugin index.",
    ("kubernetes-sigs/krew-index", 6078): "Publishes kubecorrelate into the official Kubernetes Krew plugin index.",
    ("kubernetes-sigs/dra-driver-cpu", 237): "Propagates cancellation context through the DRA CPU driver Start method.",
    ("kubernetes-sigs/cluster-api-provider-vsphere", 4109): "Streams CPI and CSI logs to CI artifacts for e2e failure triage.",
}


def resolve_token() -> str:
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token:
        return token.strip()
    try:
        out = subprocess.check_output(["gh", "auth", "token"], text=True, stderr=subprocess.DEVNULL).strip()
        if out:
            return out
    except Exception:
        pass
    hosts_yml = Path.home() / ".config" / "gh" / "hosts.yml"
    if hosts_yml.exists():
        for line in hosts_yml.read_text().splitlines():
            stripped = line.strip()
            if stripped.startswith("oauth_token:"):
                return stripped.split(":", 1)[1].strip()
    return ""


def gh_request(url: str, token: str, payload: dict | None = None) -> dict | list:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "oss-portfolio-sync",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method="POST" if data else "GET")
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode())


def search_all(query: str, token: str) -> list[dict]:
    items: list[dict] = []
    for page in range(1, 11):
        encoded = urllib.parse.quote(query, safe=":+")
        url = f"https://api.github.com/search/issues?q={encoded}&sort=created&order=desc&per_page=100&page={page}"
        res = gh_request(url, token)
        batch = res.get("items", [])
        items.extend(batch)
        if len(batch) < 100:
            break
    return items


def classify_sig(repo: str, title: str, labels: list[str]) -> str:
    lstr = " ".join(labels).lower()
    tstr = title.lower()
    if repo == "kubernetes-sigs/kueue":
        return "SIG Scheduling"
    if repo == "kubernetes-sigs/lws":
        return "SIG Multi-Cluster (LWS)"
    if repo == "kubernetes-sigs/karpenter":
        return "SIG Autoscaling"
    if repo in ("kubernetes-sigs/krew-index", "openshift/oc", "Azure/kubectl-aks"):
        return "SIG CLI & Tools"
    if repo in ("kubernetes-sigs/dra-driver-cpu", "kubernetes-sigs/node-readiness-controller"):
        return "SIG Node & DRA"
    if repo == "kubernetes/kubernetes":
        if "sig/node" in lstr or "dra" in tstr or "reconciler" in tstr:
            return "SIG Node & DRA"
        return "SIG Scheduling"
    if repo in (
        "cilium/cilium",
        "kubernetes-sigs/aws-load-balancer-controller",
        "kubernetes-sigs/kube-agentic-networking",
        "kubernetes-sigs/external-dns",
        "Azure/azure-firewall-egress-controller",
    ):
        return "Networking & CNI"
    if repo in (
        "kubernetes-sigs/kubespray",
        "kubernetes-sigs/cluster-api-provider-vsphere",
        "helm/helm",
        "prometheus-operator/prometheus-operator",
        "kubernetes-sigs/container-object-storage-interface",
    ):
        return "Cluster Lifecycle & Infra"
    if repo in (
        "kubernetes-sigs/kubebuilder",
        "kubernetes-sigs/kube-api-linter",
        "kubernetes-sigs/reference-docs",
    ):
        return "API Machinery"
    if repo == "kubernetes/website":
        return "SIG Docs"
    if repo in (
        "backstage/backstage",
        "backstage/community-plugins",
        "backstage/community",
        "argoproj/argo-cd",
        "mindersec/minder",
        "meshery/meshery",
    ):
        return "CNCF & OpenSSF"
    if repo in ("SigNoz/signoz", "ClickHouse/ClickHouse"):
        return "Observability & Data"
    return "Ecosystem & Web"


def infer_tech(repo: str, title: str) -> str:
    t = title.lower()
    if repo in ("backstage/backstage", "backstage/community-plugins", "backstage/community"):
        return "TypeScript / Docs" if ("docs(" in t or "documentation" in t) else "TypeScript / React"
    if repo == "meshery/meshery":
        return "React / TypeScript"
    if repo == "SigNoz/signoz":
        return "TypeScript / Go"
    if repo == "ClickHouse/ClickHouse":
        return "C++"
    if repo == "kubernetes-sigs/kubespray":
        return "CI / Docs" if ("ci/" in t or "link" in t) else "Ansible / YAML"
    if repo == "kubernetes/website":
        return "Docs"
    if repo == "cilium/cilium":
        return "Go / eBPF"
    if repo == "kubernetes-sigs/krew-index":
        return "YAML / Go"
    if repo in ("excalidraw/excalidraw", "medusajs/medusa", "meta/stylex", "onyx-dot-app/onyx"):
        return "TypeScript"
    if repo in ("expressjs/express", "node-fetch/node-fetch", "knoxiboy/DoubtDesk"):
        return "TypeScript / Node.js"
    if repo == "TheAlgorithms/Python":
        return "Python"
    if "kueueviz" in t:
        return "Go / React"
    if "helm" in t:
        return "Go / Helm"
    if "docs" in t or "site:" in t or "keps:" in t:
        return "Docs"
    if "e2e" in t or "ci" in t:
        return "Go / CI"
    return "Go"


def fetch_calendar(token: str, year: int) -> dict:
    query = f"""
    query {{
      user(login: "{USERNAME}") {{
        contributionsCollection(from: "{year}-01-01T00:00:00Z", to: "{year}-12-31T23:59:59Z") {{
          totalCommitContributions
          totalIssueContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
          contributionCalendar {{
            totalContributions
            weeks {{
              contributionDays {{
                date
                contributionCount
                contributionLevel
              }}
            }}
          }}
        }}
      }}
    }}
    """
    res = gh_request("https://api.github.com/graphql", token, {"query": query})
    return res["data"]["user"]["contributionsCollection"]


def main() -> None:
    token = resolve_token()
    year = dt.datetime.now(dt.timezone.utc).year

    raw_prs = search_all(f"type:pr author:{USERNAME}", token)
    raw_issues = search_all(f"type:issue author:{USERNAME}", token)
    orgs_raw = gh_request(f"https://api.github.com/users/{USERNAME}/orgs", token)
    cal = fetch_calendar(token, year)

    prs = []
    for p in raw_prs:
        repo = p["repository_url"].replace("https://api.github.com/repos/", "")
        if repo in SKIP_PR_REPOS:
            continue
        state = "merged" if p.get("pull_request", {}).get("merged_at") else p["state"]
        all_labels = [l["name"] for l in p.get("labels", [])]
        labels = [l for l in all_labels if l != "cncf-cla: yes"][:4]
        rec: dict = {
            "number": p["number"],
            "repo": repo,
            "title": p["title"],
            "url": p["html_url"],
            "state": state,
            "created_at": p["created_at"][:10],
            "updated_at": p["updated_at"][:10],
            "sig": classify_sig(repo, p["title"], all_labels),
            "tech": infer_tech(repo, p["title"]),
        }
        if p.get("draft"):
            rec["draft"] = True
        if (repo, p["number"]) in CURATED_IMPACTS:
            rec["impact"] = CURATED_IMPACTS[(repo, p["number"])]
        if labels:
            rec["labels"] = labels
        prs.append(rec)

    prs.sort(key=lambda r: (r["created_at"], r["number"]), reverse=True)

    issues = []
    for it in raw_issues:
        repo = it["repository_url"].replace("https://api.github.com/repos/", "")
        if repo.startswith(f"{USERNAME}/") or repo in SKIP_ISSUE_REPOS:
            continue
        all_labels = [l["name"] for l in it.get("labels", [])]
        labels = [l for l in all_labels if l != "cncf-cla: yes"][:4]
        rec_i: dict = {
            "number": it["number"],
            "repo": repo,
            "title": it["title"],
            "url": it["html_url"],
            "state": it["state"],
            "created_at": it["created_at"][:10],
            "updated_at": it["updated_at"][:10],
            "sig": classify_sig(repo, it["title"], all_labels),
            "comments": it.get("comments", 0),
        }
        if labels:
            rec_i["labels"] = labels
        issues.append(rec_i)

    issues.sort(key=lambda r: (r["created_at"], r["number"]), reverse=True)

    level_map = {
        "NONE": 0,
        "FIRST_QUARTILE": 1,
        "SECOND_QUARTILE": 2,
        "THIRD_QUARTILE": 3,
        "FOURTH_QUARTILE": 4,
    }
    weeks = [
        [[d["date"], d["contributionCount"], level_map.get(d["contributionLevel"], 0)] for d in w["contributionDays"]]
        for w in cal["contributionCalendar"]["weeks"]
    ]

    merged_prs = [r for r in prs if r["state"] == "merged"]
    kueue_merged = sum(1 for r in merged_prs if r["repo"] == "kubernetes-sigs/kueue")
    kueue_issues = sum(1 for i in issues if i["repo"] == "kubernetes-sigs/kueue")
    lws_merged = sum(1 for r in merged_prs if r["repo"] == "kubernetes-sigs/lws")
    lws_issues = sum(1 for i in issues if i["repo"] == "kubernetes-sigs/lws")
    kubespray_merged = sum(1 for r in merged_prs if r["repo"] == "kubernetes-sigs/kubespray")
    backstage_merged = sum(1 for r in merged_prs if r["repo"] in ("backstage/backstage", "backstage/community-plugins"))
    k8s_core_merged = sum(
        1
        for r in merged_prs
        if r["repo"]
        in (
            "kubernetes/kubernetes",
            "kubernetes-sigs/kubebuilder",
            "kubernetes-sigs/krew-index",
            "kubernetes-sigs/dra-driver-cpu",
            "kubernetes-sigs/node-readiness-controller",
            "kubernetes-sigs/kube-agentic-networking",
            "kubernetes-sigs/cluster-api-provider-vsphere",
            "kubernetes-sigs/reference-docs",
        )
    )
    other_cncf_merged = max(0, len(merged_prs) - kueue_merged - lws_merged - kubespray_merged - backstage_merged - k8s_core_merged)

    repo_breakdown = [
        {"label": "Kueue", "count": kueue_merged, "color": "kueue"},
        {"label": "LeaderWorkerSet", "count": lws_merged, "color": "lws"},
        {"label": "Backstage", "count": backstage_merged, "color": "backstage"},
        {"label": "Kubespray & K8s Core", "count": kubespray_merged + k8s_core_merged, "color": "k8s"},
        {"label": "Cilium, Minder & OSS", "count": other_cncf_merged, "color": "other"},
    ]

    org_meta = {
        "kubernetes-sigs": {
            "role": "Org Member · Kubespray Cilium Reviewer",
            "description": "Kubernetes Special Interest Groups",
        },
        "backstage": {
            "role": "Org Member",
            "description": "CNCF Backstage Developer Portal",
        },
    }
    orgs = []
    for o in orgs_raw:
        login = o["login"]
        meta = org_meta.get(login, {"role": "Org Member", "description": o.get("description") or login})
        orgs.append(
            {
                "login": login,
                "role": meta["role"],
                "url": f"https://github.com/{login}",
                "avatar": o["avatar_url"],
                "description": meta["description"],
            }
        )

    sig_counts = Counter(r["sig"] for r in prs)
    sig_cats = [{"id": "all", "label": "All Subprojects", "count": len(prs)}]
    for sig_name, cnt in sig_counts.most_common():
        slug = sig_name.lower().replace("&", "").replace("(", "").replace(")", "").replace(" ", "-")
        while "--" in slug:
            slug = slug.replace("--", "-")
        sig_cats.append({"id": slug.strip("-"), "label": sig_name, "count": cnt})

    content = f"""export interface PullRequest {{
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
}}

export interface UpstreamIssue {{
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
}}

export interface CliTool {{
  name: string;
  repo: string;
  installCmd: string;
  description: string;
  tech: string[];
  url: string;
  referenceUrl?: string;
  referenceLabel?: string;
  version: string;
}}

export interface Project {{
  title: string;
  description: string;
  tech: string[];
  url: string;
  note: string;
}}

export interface Certification {{
  title: string;
  badge: string;
  issuer: string;
  focus: string;
}}

export interface OrganizationMembership {{
  login: string;
  role: string;
  url: string;
  avatar: string;
  description: string;
}}

export interface UpstreamHighlight {{
  repo: string;
  role: string;
  stats: string;
  summary: string;
  prs: {{ number: number; url: string; label: string }}[];
}}

export interface Article {{
  title: string;
  date: string;
  url: string;
  topic: string;
}}

export const PROFILE = {{
  name: 'Dasmat Hansda',
  handle: 'Dasmat13',
  title: 'Cloud Native & Go Systems Engineer',
  bio: 'Member of kubernetes-sigs and backstage GitHub organizations. Go and Kubernetes contributor across Kueue, LeaderWorkerSet, Kubespray (Cilium plugin reviewer), Cilium, and OpenSSF Minder. Author of kubecorrelate, kubectl-tripwire, whystuck, and wiretrim.',
  location: 'Rourkela, India',
  github: 'https://github.com/Dasmat13',
  linkedin: 'https://www.linkedin.com/in/dasmat-hansda-591625324/',
  devstats: 'https://devstats.cluster.fun/?user=dasmat13',
  devto: 'https://dev.to/dasmat13',
  resumeUrl: `${{import.meta.env.BASE_URL}}resume.pdf`,
  email: 'hansdadasmat06@gmail.com',
  avatar: 'https://avatars.githubusercontent.com/u/164524276?v=4'
}};

export const ORGANIZATIONS: OrganizationMembership[] = {json.dumps(orgs, indent=2)};

export const KREW_PLUGINS: CliTool[] = [
  {{
    name: 'kubecorrelate',
    repo: 'Dasmat13/kubecorrelate',
    installCmd: 'kubectl krew install kubecorrelate',
    description: 'CLI stream that correlates container logs, Kubernetes events, rollout updates, and node pressure signals in a single view.',
    tech: ['Go', 'client-go', 'Krew'],
    url: 'https://github.com/Dasmat13/kubecorrelate',
    referenceUrl: 'https://github.com/kubernetes-sigs/krew-index/pull/6078',
    referenceLabel: 'krew-index #6078',
    version: 'v0.1.6'
  }},
  {{
    name: 'kubectl-tripwire',
    repo: 'Dasmat13/kubectl-tripwire',
    installCmd: 'kubectl krew install tripwire',
    description: 'Admission webhook analyzer that probes webhook endpoints and flags timeout risks or fail-closed rules on control-plane namespaces.',
    tech: ['Go', 'AdmissionReview', 'Krew'],
    url: 'https://github.com/Dasmat13/kubectl-tripwire',
    referenceUrl: 'https://github.com/kubernetes-sigs/krew-index/pull/6107',
    referenceLabel: 'krew-index #6107',
    version: 'v0.1.0'
  }},
  {{
    name: 'whystuck',
    repo: 'Dasmat13/whystuck',
    installCmd: 'go install github.com/Dasmat13/whystuck/cmd/whystuck@latest',
    description: 'Zero-dependency Go CLI and kubectl plugin that traces Pending workloads across native scheduling, Kueue, Karpenter, PVCs, and crash loops.',
    tech: ['Go 1.24', 'kubectl plugin', 'Kueue', 'Karpenter'],
    url: 'https://github.com/Dasmat13/whystuck',
    version: 'v0.1.0'
  }},
  {{
    name: 'wiretrim',
    repo: 'Dasmat13/wiretrim',
    installCmd: 'go install github.com/Dasmat13/wiretrim/cmd/wiretrim@latest',
    description: 'Prefix-cache-safe local HTTP proxy that compacts noisy tool logs, redacts leaked keys and .env secrets pre-egress, and exposes a /_ui/ diff viewer.',
    tech: ['Go 1.24', 'HTTP Proxy', 'Secret Redaction'],
    url: 'https://github.com/Dasmat13/wiretrim',
    version: 'v0.1.0'
  }}
];

export const FEATURED_PROJECTS: Project[] = [
  {{
    title: 'open-ev-sim',
    description: 'Pure-Python forward-facing electric vehicle powertrain simulator modeling 1-RC Thevenin battery dynamics, PMSM efficiency maps, and regenerative braking.',
    tech: ['Python', 'Physics Simulation', 'Battery Modeling'],
    url: 'https://github.com/Dasmat13/open-ev-sim',
    note: 'Open Source · EV Simulator'
  }},
  {{
    title: 'GitWorld Engine',
    description: 'GitHub Action and TypeScript SVG engine that renders repository commits, issues, and language activity as an animated pixel-art city for profile READMEs.',
    tech: ['TypeScript', 'GitHub Actions', 'SVG'],
    url: 'https://github.com/Dasmat13/git-world-action',
    note: '5 stars · GitHub Action'
  }},
  {{
    title: 'CropDesk',
    description: 'Peer-to-peer agricultural marketplace with geo-proximity bid scoring (Bid * 0.6 + Proximity * 0.4), Socket.io real-time updates, and Docker deployment on AWS EC2.',
    tech: ['Node.js', 'Express', 'Socket.io', 'MongoDB', 'Docker'],
    url: 'https://github.com/Dasmat13/cropdesk',
    note: 'Published · IJSRP 2025'
  }}
];

export const CERTIFICATIONS: Certification[] = [
  {{
    title: 'Kubernetes SIGs & Backstage Organization Member',
    badge: 'Org Member',
    issuer: 'github.com/kubernetes-sigs · github.com/backstage',
    focus: 'Active member of both CNCF GitHub organizations across Kueue, LeaderWorkerSet, Kubespray, and Backstage.'
  }},
  {{
    title: 'Kubespray Cilium Network Plugin Reviewer',
    badge: 'Reviewer',
    issuer: 'kubernetes-sigs/kubespray',
    focus: 'Appointed reviewer for Cilium CNI networking roles, BGP configuration, and cluster lifecycle automation (#13802).'
  }},
  {{
    title: 'Microsoft Certified: Azure Security Engineer Associate',
    badge: 'AZ-500',
    issuer: 'Microsoft',
    focus: 'Identity governance, RBAC, network threat mitigation, host security, and encryption in Azure.'
  }},
  {{
    title: 'Microsoft Certified: Azure Administrator Associate',
    badge: 'AZ-104',
    issuer: 'Microsoft',
    focus: 'Azure virtual networking, compute workloads, storage policies, and Entra ID.'
  }},
  {{
    title: 'AWS Prompt-Builder 2025 (Top 5 of 100+ Teams)',
    badge: 'Top 5%',
    issuer: 'Amazon Web Services',
    focus: 'Prompt efficiency and agent workflow design.'
  }}
];

export const UPSTREAM_HIGHLIGHTS: UpstreamHighlight[] = [
  {{
    repo: 'kubernetes-sigs/kueue',
    role: 'kubernetes-sigs Member',
    stats: '{kueue_merged} merged PRs · {kueue_issues} issues',
    summary: 'Extended kueuectl CLI with cohort/topology flags, output shell completion, hyphenated resource support, and toleration validation. Added DisableStatefulSetWorkloadNameFallback feature gate, workload name annotation fallback, and kueueviz scheduling views.',
    prs: [
      {{ number: 17708, url: 'https://github.com/kubernetes-sigs/kueue/pull/17708', label: '#17708' }},
      {{ number: 17937, url: 'https://github.com/kubernetes-sigs/kueue/pull/17937', label: '#17937' }},
      {{ number: 20753, url: 'https://github.com/kubernetes-sigs/kueue/pull/20753', label: '#20753' }},
      {{ number: 13661, url: 'https://github.com/kubernetes-sigs/kueue/pull/13661', label: '#13661' }}
    ]
  }},
  {{
    repo: 'kubernetes-sigs/lws',
    role: 'kubernetes-sigs Member',
    stats: '{lws_merged} merged PRs · {lws_issues} issues',
    summary: 'Graduated the LeaderWorkerSet configuration API to v1, hardened admission webhooks against replica overflow and deadlock configs, fixed controller nil-pointer/deletion lifecycle bugs, and added Helm upgrade e2e coverage.',
    prs: [
      {{ number: 1094, url: 'https://github.com/kubernetes-sigs/lws/pull/1094', label: '#1094' }},
      {{ number: 913, url: 'https://github.com/kubernetes-sigs/lws/pull/913', label: '#913' }},
      {{ number: 1269, url: 'https://github.com/kubernetes-sigs/lws/pull/1269', label: '#1269' }},
      {{ number: 1303, url: 'https://github.com/kubernetes-sigs/lws/pull/1303', label: '#1303' }}
    ]
  }},
  {{
    repo: 'kubernetes-sigs/kubespray',
    role: 'Cilium Reviewer',
    stats: '{kubespray_merged} merged PRs · OWNERS',
    summary: 'Appointed reviewer for the Cilium network plugin in Kubespray OWNERS. Prevented unnecessary etcd certificate regeneration, enforced 0600 bootstrap etcd cert permissions, and extracted the dns_config role.',
    prs: [
      {{ number: 13802, url: 'https://github.com/kubernetes-sigs/kubespray/pull/13802', label: '#13802' }},
      {{ number: 13716, url: 'https://github.com/kubernetes-sigs/kubespray/pull/13716', label: '#13716' }},
      {{ number: 13603, url: 'https://github.com/kubernetes-sigs/kubespray/pull/13603', label: '#13603' }}
    ]
  }},
  {{
    repo: 'backstage/backstage',
    role: 'backstage Member',
    stats: '{backstage_merged} merged PRs (incl. community-plugins)',
    summary: 'Isolated DOMPurify instances in TechDocs to prevent sanitizer hook pollution, fixed missing GitHub App installation handling, fixed catalog-backend 400 validation errors, and added viewer-aware scaffolder filtering.',
    prs: [
      {{ number: 34811, url: 'https://github.com/backstage/backstage/pull/34811', label: '#34811' }},
      {{ number: 34833, url: 'https://github.com/backstage/backstage/pull/34833', label: '#34833' }},
      {{ number: 36527, url: 'https://github.com/backstage/backstage/pull/36527', label: '#36527' }},
      {{ number: 36096, url: 'https://github.com/backstage/backstage/pull/36096', label: '#36096' }}
    ]
  }},
  {{
    repo: 'Kubernetes Core, Cilium, Argo CD & OpenSSF Minder',
    role: 'Contributor',
    stats: 'Merged PRs across core CNCF & OpenSSF',
    summary: 'Fixed deterministic preemption victim sorting in kubernetes/kubernetes, migrated ipcache node events to netip.Addr in cilium/cilium, normalized nested JQ numbers in mindersec/minder, added util/hash tests in argoproj/argo-cd, and fixed connection chip icons in meshery/meshery.',
    prs: [
      {{ number: 140999, url: 'https://github.com/kubernetes/kubernetes/pull/140999', label: 'k8s #140999' }},
      {{ number: 47683, url: 'https://github.com/cilium/cilium/pull/47683', label: 'cilium #47683' }},
      {{ number: 7465, url: 'https://github.com/mindersec/minder/pull/7465', label: 'minder #7465' }},
      {{ number: 28867, url: 'https://github.com/argoproj/argo-cd/pull/28867', label: 'argo-cd #28867' }},
      {{ number: 25491, url: 'https://github.com/meshery/meshery/pull/25491', label: 'meshery #25491' }}
    ]
  }}
];

export const ARTICLES: Article[] = [
  {{
    title: 'I built kubectl-tripwire to find admission webhook problems before they break a cluster',
    date: '2026-07-29',
    url: 'https://dev.to/dasmat13/i-built-kubectl-tripwire-to-find-admission-webhook-problems-before-they-break-a-cluster-4bh2',
    topic: 'Kubernetes / Webhooks'
  }},
  {{
    title: 'Chronological K8s Debugging: Merging Logs, Events, and Node Alerts on the Fly',
    date: '2026-07-15',
    url: 'https://dev.to/dasmat13/chronological-k8s-debugging-merging-logs-events-and-node-alerts-on-the-fly-c62',
    topic: 'Go / Krew'
  }},
  {{
    title: 'Inside a Kubernetes Bug Fix: Investigating an Integer Overflow in Dynamic Resource Allocation (DRA)',
    date: '2026-07-13',
    url: 'https://dev.to/dasmat13/inside-a-kubernetes-bug-fix-investigating-an-integer-overflow-in-dynamic-resource-allocation-dra-2mn2',
    topic: 'Kubernetes / DRA'
  }},
  {{
    title: 'I Built GitWorld Engine: A GitHub Action That Turns Your Contributions into an Animated City',
    date: '2026-07-11',
    url: 'https://dev.to/dasmat13/i-built-gitworld-engine-a-github-action-that-turns-your-contributions-into-an-animated-city-302',
    topic: 'GitHub Actions / SVG'
  }}
];

export const EDUCATION = {{
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Lovely Professional University, Punjab',
  period: '2022 – 2026'
}};

export const ALL_PULL_REQUESTS: PullRequest[] = {json.dumps(prs, indent=2)};

export const ALL_ISSUES: UpstreamIssue[] = {json.dumps(issues, indent=2)};

export const METRICS = {{
  totalPrs: ALL_PULL_REQUESTS.length,
  mergedPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'merged').length,
  openPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'open').length,
  closedPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'closed').length,
  totalIssues: ALL_ISSUES.length,
  openIssues: ALL_ISSUES.filter(i => i.state === 'open').length,
  closedIssues: ALL_ISSUES.filter(i => i.state === 'closed').length,
  totalContributions: {cal["contributionCalendar"]["totalContributions"]},
  commitContributions: {cal["totalCommitContributions"]},
  issueContributions: {cal["totalIssueContributions"]},
  reviewContributions: {cal["totalPullRequestReviewContributions"]},
  calendarYear: {year},
  cncfRepos: new Set(ALL_PULL_REQUESTS.map(p => p.repo)).size,
  krewPlugins: 2,
  azureCerts: 2
}};

export const REPO_BREAKDOWN = {json.dumps(repo_breakdown, indent=2)};

export const SIG_CATEGORIES = {json.dumps(sig_cats, indent=2)};

export type ContributionDay = [string, number, number];
export const CONTRIBUTION_WEEKS: ContributionDay[][] = {json.dumps(weeks)};
"""

    OUT_PATH.write_text(content)
    print(f"Synced {len(prs)} PRs ({len(merged_prs)} merged), {len(issues)} upstream issues, {len(orgs)} orgs, {cal['contributionCalendar']['totalContributions']} contributions ({year})")


if __name__ == "__main__":
    main()
