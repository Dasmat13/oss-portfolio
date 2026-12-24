#!/usr/bin/env python3
"""Sync upstream PRs, all-account PRs, issues, reviews, diff stats, calendars, tool stats, and dev.to articles."""

from __future__ import annotations

import datetime as dt
import gzip
import http.client
import json
import os
import re
import statistics
import subprocess
import time
import urllib.parse
import urllib.request
from collections import Counter, defaultdict
from pathlib import Path

USERNAME = "Dasmat13"
ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "src" / "data" / "portfolioData.ts"
ALL_PRS_PATH = ROOT / "src" / "data" / "allAccountPrs.ts"
PR_FILES_PATH = ROOT / "src" / "data" / "prFiles.ts"

SKIP_PR_REPOS = {
    "Dasmat13/oss-portfolio",
    "Dasmat13/kubecorrelate",
    "Dasmat13/kubectl-tripwire",
    "Dasmat13/whystuck",
    "Dasmat13/wiretrim",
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

SKIP_REVIEW_REPOS = {
    "LondheShubham153/kubestarter",
    "firstcontributions/first-contributions",
}

RELEASE_SCAN_REPOS = [
    "kubernetes-sigs/kueue",
    "kubernetes-sigs/lws",
    "kubernetes-sigs/kubespray",
    "backstage/backstage",
    "cilium/cilium",
    "argoproj/argo-cd",
    "mindersec/minder",
]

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

FALLBACK_ARTICLES = [
    {
        "title": "I built kubectl-tripwire to find admission webhook problems before they break a cluster",
        "date": "2026-07-29",
        "url": "https://dev.to/dasmat13/i-built-kubectl-tripwire-to-find-admission-webhook-problems-before-they-break-a-cluster-4bh2",
        "topic": "Kubernetes / Webhooks",
        "readingTime": 2,
        "reactions": 0,
    },
    {
        "title": "Chronological K8s Debugging: Merging Logs, Events, and Node Alerts on the Fly",
        "date": "2026-07-15",
        "url": "https://dev.to/dasmat13/chronological-k8s-debugging-merging-logs-events-and-node-alerts-on-the-fly-c62",
        "topic": "Go / Krew",
        "readingTime": 3,
        "reactions": 0,
    },
    {
        "title": "Inside a Kubernetes Bug Fix: Investigating an Integer Overflow in Dynamic Resource Allocation (DRA)",
        "date": "2026-07-13",
        "url": "https://dev.to/dasmat13/inside-a-kubernetes-bug-fix-investigating-an-integer-overflow-in-dynamic-resource-allocation-dra-2mn2",
        "topic": "Kubernetes / DRA",
        "readingTime": 2,
        "reactions": 0,
    },
    {
        "title": "I Built GitWorld Engine: A GitHub Action That Turns Your Contributions into an Animated City",
        "date": "2026-07-11",
        "url": "https://dev.to/dasmat13/i-built-gitworld-engine-a-github-action-that-turns-your-contributions-into-an-animated-city-302",
        "topic": "GitHub Actions / SVG",
        "readingTime": 2,
        "reactions": 1,
    },
]

CLI_TOOL_DEFS = [
    {
        "name": "kubecorrelate",
        "repo": "Dasmat13/kubecorrelate",
        "installCmd": "kubectl krew install correlate",
        "altInstallCmd": "go install github.com/Dasmat13/kubecorrelate/cmd/kubecorrelate@latest",
        "description": "CLI stream that correlates container logs, Kubernetes events, rollout updates, and node pressure signals in a single view.",
        "tech": ["Go", "client-go", "Krew"],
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
            "14:21:06.910 [HINT]   Correlated 1 OOMKill with node MemoryPressure on worker-3",
        ],
    },
    {
        "name": "kubectl-tripwire",
        "repo": "Dasmat13/kubectl-tripwire",
        "installCmd": "kubectl krew install tripwire",
        "altInstallCmd": "go install github.com/Dasmat13/kubectl-tripwire@latest",
        "description": "Admission webhook analyzer that probes webhook endpoints and flags timeout risks or fail-closed rules on control-plane namespaces.",
        "tech": ["Go", "AdmissionReview", "Krew"],
        "url": "https://github.com/Dasmat13/kubectl-tripwire",
        "referenceUrl": "https://github.com/kubernetes-sigs/krew-index/pull/6107",
        "referenceLabel": "krew-index #6107",
        "version": "v0.1.0",
        "demoCmd": "kubectl tripwire admission",
        "demoOutput": [
            "Webhook: istio-sidecar-injector  [Mutating · failurePolicy: Fail]",
            "  Service:   istio-system/istiod:443  (Endpoints: 1 of 3 ready)",
            "  Pods:      3 on 1 unique node (worker-2a), 1 zone (us-east-1a)",
            "  [HIGH]     Fail-closed webhook with degraded endpoints (31 ns)",
            "  [MEDIUM]   All backend pods scheduled on a single node",
            "Summary: 8 webhooks analyzed · 0 critical · 1 high · 1 medium",
        ],
    },
    {
        "name": "whystuck",
        "repo": "Dasmat13/whystuck",
        "installCmd": "go install github.com/Dasmat13/whystuck/cmd/whystuck@latest",
        "altInstallCmd": "curl -fsSL https://raw.githubusercontent.com/Dasmat13/whystuck/main/install.sh | sh",
        "description": "Zero-dependency Go CLI and kubectl plugin that traces Pending workloads across native scheduling, Kueue, Karpenter, PVCs, and crash loops.",
        "tech": ["Go 1.24", "kubectl plugin", "Kueue", "Karpenter"],
        "url": "https://github.com/Dasmat13/whystuck",
        "version": "v0.1.0",
        "demoCmd": "whystuck job/train-llama-8b -n ml-training",
        "demoOutput": [
            "Job/train-llama-8b -> Workload/job-train-llama-8b -> LocalQueue/team-gpu",
            "  ClusterQueue/gpu-pool: nvidia.com/gpu usage 8/8 (nominalQuota exhausted)",
            "  Blocker: QuotaReserved=False (insufficient flavor quota on h100-on-demand)",
            "  Next:    kubectl describe clusterqueue gpu-pool",
        ],
    },
    {
        "name": "wiretrim",
        "repo": "Dasmat13/wiretrim",
        "installCmd": "go install github.com/Dasmat13/wiretrim/cmd/wiretrim@latest",
        "altInstallCmd": "curl -fsSL https://raw.githubusercontent.com/Dasmat13/wiretrim/main/install.sh | sh",
        "description": "Prefix-cache-safe local HTTP proxy that compacts noisy tool logs, redacts leaked keys and .env secrets pre-egress, and exposes a /_ui/ diff viewer.",
        "tech": ["Go 1.24", "HTTP Proxy", "Secret Redaction"],
        "url": "https://github.com/Dasmat13/wiretrim",
        "version": "v0.1.0",
        "demoCmd": "wiretrim bench --sessions --limit 30",
        "demoOutput": [
            "Total context tokens:  2178171 -> 1736455  (saved 441716 · 20.3%)",
            "Tool output tokens:    1562895 -> 1126532  (-27.9%)",
            "Reducers:              aggressive_cap -416k · ansi_strip -13.8k · dedup -3.8k",
            "Secrets redacted:      6  (ENV_SECRET x6 pre-egress)",
        ],
    },
]

OWNERS_REFS = [
    {
        "repo": "kubernetes-sigs/kubespray",
        "path": "roles/network_plugin/cilium/OWNERS",
        "role": "reviewer",
        "url": "https://github.com/kubernetes-sigs/kubespray/blob/master/roles/network_plugin/cilium/OWNERS",
        "prUrl": "https://github.com/kubernetes-sigs/kubespray/pull/13802",
        "prLabel": "#13802",
        "scope": "Cilium CNI roles, BGP config, and network plugin lifecycle",
    },
]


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
        "Accept-Encoding": "gzip",
        "User-Agent": "oss-portfolio-sync",
        "X-GitHub-Api-Version": "2022-11-28",
        "Connection": "close",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    data = json.dumps(payload).encode() if payload is not None else None
    last_err: Exception | None = None
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, data=data, headers=headers, method="POST" if data else "GET")
            with urllib.request.urlopen(req, timeout=45) as resp:
                raw = resp.read()
                if resp.headers.get("Content-Encoding") == "gzip":
                    raw = gzip.decompress(raw)
                return json.loads(raw.decode())
        except (http.client.IncompleteRead, TimeoutError, urllib.error.URLError, gzip.BadGzipFile) as exc:
            last_err = exc
            if attempt < 3:
                time.sleep(1.5 * (attempt + 1))
                continue
            raise
    raise last_err or RuntimeError(f"Failed request: {url}")


def search_all(query: str, token: str) -> list[dict]:
    items: list[dict] = []
    per_page = 50
    for page in range(1, 21):
        encoded = urllib.parse.quote(query, safe=":+")
        url = f"https://api.github.com/search/issues?q={encoded}&sort=created&order=desc&per_page={per_page}&page={page}"
        res = gh_request(url, token)
        batch = res.get("items", [])
        items.extend(batch)
        if len(batch) < per_page:
            break
    return items


def clean_excerpt(raw: str | None) -> str:
    if not raw:
        return ""
    no_comments = re.sub(r"<!--[\s\S]*?-->", "", raw)
    lines = []
    for line in no_comments.splitlines():
        s = line.strip()
        if not s:
            continue
        if re.match(r"^(#+|- \[[ xX]\]|```|Signed-off-by:|Co-authored-by:|\||!\[)", s):
            continue
        if s.lower() in ("none", "n/a", "does not apply"):
            continue
        if re.match(r"^(what type of pr|which issue|does this pr|release note|test plan|checklist|summary|description|motivation|changes|testing|fixes\s+#\d+):?$", s.lower()):
            continue
        lines.append(s)
    text = re.sub(r"\s+", " ", " ".join(lines)).strip()
    if len(text) > 280:
        return text[:277].rstrip() + "..."
    return text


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


def parse_version_label(raw: str | None) -> str | None:
    if not raw:
        return None
    s = raw.strip()
    if re.match(r"^v?\d+\.\d+(\.\d+)?([-+.\w]*)?$", s, re.I):
        return s if s.startswith("v") else f"v{s}"
    return None


def fetch_pr_details_batch(
    prs: list[dict], raw_body_map: dict[tuple[str, int], str], token: str
) -> tuple[dict[tuple[str, int], dict], dict[str, list[dict]]]:
    details: dict[tuple[str, int], dict] = {}
    files_map: dict[str, list[dict]] = {}
    if not token or not prs:
        return details, files_map

    batch_size = 15
    for start in range(0, len(prs), batch_size):
        chunk = prs[start : start + batch_size]
        parts = []
        for idx, p in enumerate(chunk):
            owner, name = p["repo"].split("/", 1)
            num = p["number"]
            parts.append(
                f'p{idx}: repository(owner: "{owner}", name: "{name}") {{ '
                f"pullRequest(number: {num}) {{ "
                "additions deletions changedFiles "
                "commits { totalCount } "
                "createdAt mergedAt "
                "milestone { title } "
                "files(first: 10) { nodes { path additions deletions changeType } } "
                "closingIssuesReferences(first: 5) { nodes { number url title repository { nameWithOwner } } } "
                "} }"
            )
        query = "query { " + " ".join(parts) + " }"
        try:
            res = gh_request("https://api.github.com/graphql", token, {"query": query})
        except Exception as exc:
            print(f"WARN: GraphQL batch {start}..{start + len(chunk)} failed: {exc}", flush=True)
            continue

        data = res.get("data") or {}
        for idx, p in enumerate(chunk):
            node = (data.get(f"p{idx}") or {}).get("pullRequest")
            if not node:
                continue
            key = (p["repo"], p["number"])
            files = []
            for f in (node.get("files") or {}).get("nodes") or []:
                files.append(
                    {
                        "filename": f["path"],
                        "status": (f.get("changeType") or "MODIFIED").lower(),
                        "additions": f.get("additions", 0),
                        "deletions": f.get("deletions", 0),
                    }
                )
            if files:
                files_map[f"{p['repo']}#{p['number']}"] = files

            linked_issues = []
            seen_issues = set()
            for ci in (node.get("closingIssuesReferences") or {}).get("nodes") or []:
                irepo = ci["repository"]["nameWithOwner"]
                inum = ci["number"]
                seen_issues.add((irepo, inum))
                linked_issues.append(
                    {
                        "number": inum,
                        "repo": irepo,
                        "url": ci["url"],
                        "title": ci.get("title", ""),
                    }
                )

            body_text = raw_body_map.get(key, "")
            for m in re.finditer(r"(?:fix(?:e[sd])?|close[sd]?|resolve[sd]?)\s+#(\d+)", body_text, re.I):
                inum = int(m.group(1))
                if (p["repo"], inum) in seen_issues:
                    continue
                seen_issues.add((p["repo"], inum))
                linked_issues.append(
                    {
                        "number": inum,
                        "repo": p["repo"],
                        "url": f"https://github.com/{p['repo']}/issues/{inum}",
                        "title": "",
                    }
                )

            details[key] = {
                "additions": node.get("additions", 0),
                "deletions": node.get("deletions", 0),
                "changedFiles": node.get("changedFiles", 0),
                "commits": (node.get("commits") or {}).get("totalCount", 0),
                "createdAtTs": node.get("createdAt"),
                "mergedAtTs": node.get("mergedAt"),
                "milestone": (node.get("milestone") or {}).get("title"),
                "bodyExcerpt": clean_excerpt(body_text),
                "linkedIssues": linked_issues[:5],
            }
        print(f"  PR details {min(start + batch_size, len(prs))}/{len(prs)}", flush=True)

    return details, files_map


def fetch_release_map(token: str) -> dict[tuple[str, int], str]:
    rel_map: dict[tuple[str, int], str] = {}
    if not token:
        return rel_map

    for repo in RELEASE_SCAN_REPOS:
        owner, name = repo.split("/", 1)
        query = (
            f'query {{ repository(owner: "{owner}", name: "{name}") {{ '
            "releases(first: 10, orderBy: {field: CREATED_AT, direction: DESC}) { "
            "nodes { tagName description } } } }"
        )
        try:
            res = gh_request("https://api.github.com/graphql", token, {"query": query})
        except Exception as exc:
            print(f"WARN: release scan failed for {repo}: {exc}", flush=True)
            continue

        nodes = (((res.get("data") or {}).get("repository") or {}).get("releases") or {}).get("nodes") or []
        hits = 0
        for n in reversed(nodes):  # oldest first so earliest containing release wins
            tag = n.get("tagName") or ""
            desc = n.get("description") or ""
            if not tag or not desc:
                continue
            for m in re.finditer(r"(?:#|pull/)(\d+)", desc):
                num = int(m.group(1))
                if (repo, num) not in rel_map:
                    rel_map[(repo, num)] = tag
                    hits += 1
        print(f"  Releases {repo}: {len(nodes)} tags, {hits} PR refs", flush=True)
    return rel_map


def fetch_reviews(token: str) -> list[dict]:
    if not token:
        return []
    try:
        raw = search_all(f"type:pr reviewed-by:{USERNAME} -author:{USERNAME}", token)
    except Exception as exc:
        print(f"WARN: review search failed: {exc}")
        return []

    reviews = []
    for it in raw:
        repo = it["repository_url"].replace("https://api.github.com/repos/", "")
        if repo.startswith(f"{USERNAME}/") or repo in SKIP_REVIEW_REPOS:
            continue
        num = it["number"]
        pr_state = "merged" if it.get("pull_request", {}).get("merged_at") else it["state"]
        review_state = "COMMENTED"
        review_count = 1
        reviewed_at = it["updated_at"][:10]
        try:
            revs = gh_request(f"https://api.github.com/repos/{repo}/pulls/{num}/reviews", token)
            mine = [r for r in revs if (r.get("user") or {}).get("login", "").lower() == USERNAME.lower()]
            if mine:
                review_count = len(mine)
                states = [r.get("state", "COMMENTED") for r in mine]
                if "APPROVED" in states:
                    review_state = "APPROVED"
                elif "CHANGES_REQUESTED" in states:
                    review_state = "CHANGES_REQUESTED"
                else:
                    review_state = states[-1]
                dates = [r["submitted_at"][:10] for r in mine if r.get("submitted_at")]
                if dates:
                    reviewed_at = max(dates)
        except Exception:
            pass

        all_labels = [l["name"] for l in it.get("labels", [])]
        reviews.append(
            {
                "number": num,
                "repo": repo,
                "title": it["title"],
                "url": it["html_url"],
                "prState": pr_state,
                "reviewState": review_state,
                "reviewCount": review_count,
                "reviewed_at": reviewed_at,
                "sig": classify_sig(repo, it["title"], all_labels),
            }
        )

    reviews.sort(key=lambda r: (r["reviewed_at"], r["number"]), reverse=True)
    return reviews


def fetch_calendars(token: str) -> tuple[dict, dict[str, dict], list[int]]:
    level_map = {
        "NONE": 0,
        "FIRST_QUARTILE": 1,
        "SECOND_QUARTILE": 2,
        "THIRD_QUARTILE": 3,
        "FOURTH_QUARTILE": 4,
    }

    def convert(col: dict, label: str) -> dict:
        weeks = [
            [[d["date"], d["contributionCount"], level_map.get(d["contributionLevel"], 0)] for d in w["contributionDays"]]
            for w in col["contributionCalendar"]["weeks"]
        ]
        return {
            "label": label,
            "total": col["contributionCalendar"]["totalContributions"],
            "commits": col["totalCommitContributions"],
            "prs": col["totalPullRequestContributions"],
            "issues": col["totalIssueContributions"],
            "reviews": col["totalPullRequestReviewContributions"],
            "weeks": weeks,
        }

    meta_q = f"""query {{
      user(login: "{USERNAME}") {{
        contributionsCollection {{
          contributionYears
          totalCommitContributions
          totalIssueContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
          contributionCalendar {{
            totalContributions
            weeks {{ contributionDays {{ date contributionCount contributionLevel }} }}
          }}
        }}
      }}
    }}"""
    res = gh_request("https://api.github.com/graphql", token, {"query": meta_q})
    rolling_col = res["data"]["user"]["contributionsCollection"]
    years = sorted(rolling_col.get("contributionYears") or [dt.datetime.now(dt.timezone.utc).year], reverse=True)

    calendars: dict[str, dict] = {"rolling": convert(rolling_col, "Last 12 months")}
    current_col = rolling_col

    for y in years[:4]:
        yq = f"""query {{
          user(login: "{USERNAME}") {{
            contributionsCollection(from: "{y}-01-01T00:00:00Z", to: "{y}-12-31T23:59:59Z") {{
              totalCommitContributions
              totalIssueContributions
              totalPullRequestContributions
              totalPullRequestReviewContributions
              contributionCalendar {{
                totalContributions
                weeks {{ contributionDays {{ date contributionCount contributionLevel }} }}
              }}
            }}
          }}
        }}"""
        yres = gh_request("https://api.github.com/graphql", token, {"query": yq})
        ycol = yres["data"]["user"]["contributionsCollection"]
        calendars[str(y)] = convert(ycol, str(y))
        if y == years[0]:
            current_col = ycol

    return current_col, calendars, years[:4]


def fetch_tool_stats(token: str) -> list[dict]:
    enriched = []
    for base in CLI_TOOL_DEFS:
        item = dict(base)
        repo = base["repo"]
        try:
            rinfo = gh_request(f"https://api.github.com/repos/{repo}", token)
            item["stars"] = rinfo.get("stargazers_count", 0)
            item["forks"] = rinfo.get("forks_count", 0)
            if rinfo.get("pushed_at"):
                item["updatedAt"] = rinfo["pushed_at"][:10]
        except Exception as exc:
            print(f"WARN: tool repo {repo} fetch failed: {exc}")

        try:
            rel = gh_request(f"https://api.github.com/repos/{repo}/releases/latest", token)
            if rel.get("tag_name"):
                item["version"] = rel["tag_name"]
            assets = rel.get("assets") or []
            if assets:
                item["downloads"] = sum(a.get("download_count", 0) for a in assets)
        except Exception:
            pass

        enriched.append(item)
    return enriched


def fetch_devto_articles() -> list[dict]:
    try:
        req = urllib.request.Request(
            f"https://dev.to/api/articles?username={USERNAME.lower()}&per_page=30",
            headers={"User-Agent": "oss-portfolio-sync"},
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = json.loads(resp.read().decode())
    except Exception as exc:
        print(f"WARN: dev.to sync failed, using fallback articles: {exc}")
        return FALLBACK_ARTICLES

    articles = []
    for a in raw:
        title = (a.get("title") or "").strip()
        if not title or "\n" in title or "\r" in title:
            continue
        if title.lower().startswith("looking for "):
            continue
        read_min = int(a.get("reading_time_minutes") or 0)
        if read_min < 2:
            continue
        tags = a.get("tag_list") or []
        if isinstance(tags, str):
            tags = [t.strip() for t in tags.split(",") if t.strip()]
        topic = " / ".join(t.title() if len(t) > 3 else t.upper() for t in tags[:2]) or "Engineering"
        articles.append(
            {
                "title": title,
                "date": (a.get("published_at") or "")[:10],
                "url": a["url"],
                "topic": topic,
                "readingTime": read_min,
                "reactions": int(a.get("public_reactions_count") or 0),
            }
        )

    articles.sort(key=lambda x: x["date"], reverse=True)
    return articles or FALLBACK_ARTICLES


def write_all_account_prs(raw_prs: list[dict], today: str) -> None:
    account_prs = []
    for p in raw_prs:
        repo = p["repository_url"].replace("https://api.github.com/repos/", "")
        merged_at = (p.get("pull_request") or {}).get("merged_at")
        if merged_at:
            state = "merged"
            closed_at = merged_at[:10]
        elif p["state"] == "closed":
            state = "closed"
            closed_at = p["closed_at"][:10] if p.get("closed_at") else None
        else:
            state = "open"
            closed_at = None
        labels = [l["name"] for l in p.get("labels", []) if l["name"] != "cncf-cla: yes"]
        account_prs.append(
            {
                "number": p["number"],
                "repo": repo,
                "title": p["title"],
                "url": p["html_url"],
                "state": state,
                "draft": bool(p.get("draft", False)),
                "created_at": p["created_at"][:10],
                "closed_at": closed_at,
                "labels": labels,
            }
        )

    account_prs.sort(key=lambda r: (r["created_at"], r["repo"].lower(), r["number"]), reverse=True)
    out = f"""export type AccountPrState = 'merged' | 'open' | 'closed';

export interface AccountPullRequest {{
  number: number;
  repo: string;
  title: string;
  url: string;
  state: AccountPrState;
  draft: boolean;
  created_at: string;
  closed_at: string | null;
  labels: string[];
}}

export const ALL_ACCOUNT_PRS_SYNCED_AT = '{today}';

export const ALL_ACCOUNT_PRS: AccountPullRequest[] = {json.dumps(account_prs, indent=2)};
"""
    ALL_PRS_PATH.write_text(out)
    print(f"Wrote {len(account_prs)} PRs to {ALL_PRS_PATH.name}")


def write_pr_files(files_map: dict[str, list[dict]]) -> None:
    out = f"""export interface ChangedFile {{
  filename: string;
  status: string;
  additions: number;
  deletions: number;
}}

export const PR_FILES: Record<string, ChangedFile[]> = {json.dumps(files_map, separators=(',', ':'))};
"""
    PR_FILES_PATH.write_text(out)
    print(f"Wrote changed files for {len(files_map)} PRs to {PR_FILES_PATH.name}")


def main() -> None:
    token = resolve_token()
    today = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d")

    raw_prs = search_all(f"type:pr author:{USERNAME}", token)
    raw_issues = search_all(f"type:issue author:{USERNAME}", token)
    orgs_raw = gh_request(f"https://api.github.com/users/{USERNAME}/orgs", token)

    write_all_account_prs(raw_prs, today)

    current_col, calendars, years = fetch_calendars(token)
    year = years[0]

    prs = []
    raw_body_map: dict[tuple[str, int], str] = {}
    for p in raw_prs:
        repo = p["repository_url"].replace("https://api.github.com/repos/", "")
        if repo in SKIP_PR_REPOS:
            continue
        raw_body_map[(repo, p["number"])] = p.get("body") or ""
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

    print(f"Fetching GraphQL details for {len(prs)} PRs...", flush=True)
    pr_details, files_map = fetch_pr_details_batch(prs, raw_body_map, token)
    print("Scanning release notes...", flush=True)
    release_map = fetch_release_map(token)
    write_pr_files(files_map)

    merge_hours_list: list[float] = []
    issue_to_prs: dict[tuple[str, int], list[dict]] = defaultdict(list)

    for rec in prs:
        key = (rec["repo"], rec["number"])
        det = pr_details.get(key)
        if det:
            rec["additions"] = det["additions"]
            rec["deletions"] = det["deletions"]
            rec["changedFiles"] = det["changedFiles"]
            rec["commits"] = det["commits"]
            if det.get("mergedAtTs"):
                rec["mergedAt"] = det["mergedAtTs"][:10]
                if det.get("createdAtTs"):
                    try:
                        c_dt = dt.datetime.fromisoformat(det["createdAtTs"].replace("Z", "+00:00"))
                        m_dt = dt.datetime.fromisoformat(det["mergedAtTs"].replace("Z", "+00:00"))
                        hrs = (m_dt - c_dt).total_seconds() / 3600.0
                        if hrs >= 0:
                            merge_hours_list.append(hrs)
                    except Exception:
                        pass
            ms_ver = parse_version_label(det.get("milestone"))
            if det.get("milestone"):
                rec["milestone"] = det["milestone"]
            if key in release_map:
                rec["release"] = release_map[key]
            elif ms_ver and rec["state"] == "merged":
                rec["release"] = ms_ver
            if det.get("bodyExcerpt"):
                rec["bodyExcerpt"] = det["bodyExcerpt"]
            if det.get("linkedIssues"):
                rec["linkedIssues"] = det["linkedIssues"]
                for li in det["linkedIssues"]:
                    issue_to_prs[(li["repo"], li["number"])].append(
                        {
                            "number": rec["number"],
                            "repo": rec["repo"],
                            "url": rec["url"],
                            "state": rec["state"],
                            "title": rec["title"],
                        }
                    )
        elif key in release_map:
            rec["release"] = release_map[key]

    issues = []
    issue_title_lookup: dict[tuple[str, int], str] = {}
    for it in raw_issues:
        repo = it["repository_url"].replace("https://api.github.com/repos/", "")
        if repo.startswith(f"{USERNAME}/") or repo in SKIP_ISSUE_REPOS:
            continue
        issue_title_lookup[(repo, it["number"])] = it["title"]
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
        lprs = issue_to_prs.get((repo, it["number"]))
        if lprs:
            rec_i["linkedPrs"] = lprs
        issues.append(rec_i)

    # Backfill titles on PR linkedIssues where blank
    for rec in prs:
        for li in rec.get("linkedIssues") or []:
            if not li.get("title"):
                li["title"] = issue_title_lookup.get((li["repo"], li["number"]), f"Issue #{li['number']}")

    issues.sort(key=lambda r: (r["created_at"], r["number"]), reverse=True)

    print("Fetching reviews...", flush=True)
    reviews = fetch_reviews(token)
    print(f"Fetching CLI tool stats...", flush=True)
    tools = fetch_tool_stats(token)
    print("Fetching dev.to articles...", flush=True)
    articles = fetch_devto_articles()

    # Monthly velocity across active months (up to last 12 months)
    month_buckets: dict[str, dict[str, int]] = defaultdict(lambda: {"merged": 0, "open": 0, "closed": 0})
    for p in prs:
        ym = p["created_at"][:7]
        month_buckets[ym][p["state"]] += 1
    all_months = sorted(month_buckets.keys())
    if all_months:
        # Build continuous range for last 12 months ending at max month
        end_y, end_m = map(int, all_months[-1].split("-"))
        months_range = []
        y_cur, m_cur = end_y, end_m
        for _ in range(12):
            months_range.append(f"{y_cur:04d}-{m_cur:02d}")
            m_cur -= 1
            if m_cur == 0:
                m_cur = 12
                y_cur -= 1
        months_range.reverse()
        monthly_velocity = [
            {"month": ym, **month_buckets.get(ym, {"merged": 0, "open": 0, "closed": 0})}
            for ym in months_range
        ]
    else:
        monthly_velocity = []

    merged_prs = [r for r in prs if r["state"] == "merged"]
    total_additions = sum(r.get("additions", 0) for r in merged_prs)
    total_deletions = sum(r.get("deletions", 0) for r in merged_prs)
    median_merge_hours = round(statistics.median(merge_hours_list), 1) if merge_hours_list else 0.0
    released_prs = sum(1 for r in merged_prs if r.get("release"))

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

    weeks = calendars[str(year)]["weeks"]

    content = f"""export interface LinkedIssueRef {{
  number: number;
  repo: string;
  url: string;
  title: string;
}}

export interface LinkedPrRef {{
  number: number;
  repo: string;
  url: string;
  state: 'merged' | 'open' | 'closed';
  title: string;
}}

export interface PullRequest {{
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
  linkedPrs?: LinkedPrRef[];
}}

export interface CodeReview {{
  number: number;
  repo: string;
  title: string;
  url: string;
  prState: 'merged' | 'open' | 'closed';
  reviewState: 'APPROVED' | 'CHANGES_REQUESTED' | 'COMMENTED';
  reviewCount: number;
  reviewed_at: string;
  sig: string;
}}

export interface OwnersRef {{
  repo: string;
  path: string;
  role: string;
  url: string;
  prUrl: string;
  prLabel: string;
  scope: string;
}}

export interface CliTool {{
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
  readingTime?: number;
  reactions?: number;
}}

export interface MonthlyVelocityPoint {{
  month: string;
  merged: number;
  open: number;
  closed: number;
}}

export type ContributionDay = [string, number, number];

export interface ContributionCalendarData {{
  label: string;
  total: number;
  commits: number;
  prs: number;
  issues: number;
  reviews: number;
  weeks: ContributionDay[][];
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

export const OWNERS_REFS: OwnersRef[] = {json.dumps(OWNERS_REFS, indent=2)};

export const KREW_PLUGINS: CliTool[] = {json.dumps(tools, indent=2)};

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

export const ARTICLES: Article[] = {json.dumps(articles, indent=2)};

export const EDUCATION = {{
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Lovely Professional University, Punjab',
  period: '2022 – 2026'
}};

export const ALL_PULL_REQUESTS: PullRequest[] = {json.dumps(prs, indent=2)};

export const ALL_ISSUES: UpstreamIssue[] = {json.dumps(issues, indent=2)};

export const ALL_REVIEWS: CodeReview[] = {json.dumps(reviews, indent=2)};

export const METRICS = {{
  totalPrs: ALL_PULL_REQUESTS.length,
  mergedPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'merged').length,
  openPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'open').length,
  closedPrs: ALL_PULL_REQUESTS.filter(p => p.state === 'closed').length,
  totalIssues: ALL_ISSUES.length,
  openIssues: ALL_ISSUES.filter(i => i.state === 'open').length,
  closedIssues: ALL_ISSUES.filter(i => i.state === 'closed').length,
  totalReviews: ALL_REVIEWS.length,
  releasedPrs: {released_prs},
  totalAdditions: {total_additions},
  totalDeletions: {total_deletions},
  medianMergeHours: {median_merge_hours},
  totalContributions: {current_col["contributionCalendar"]["totalContributions"]},
  commitContributions: {current_col["totalCommitContributions"]},
  issueContributions: {current_col["totalIssueContributions"]},
  reviewContributions: {current_col["totalPullRequestReviewContributions"]},
  calendarYear: {year},
  cncfRepos: new Set(ALL_PULL_REQUESTS.map(p => p.repo)).size,
  krewPlugins: 2,
  azureCerts: 2,
  syncedAt: '{today}'
}};

export const REPO_BREAKDOWN = {json.dumps(repo_breakdown, indent=2)};

export const SIG_CATEGORIES = {json.dumps(sig_cats, indent=2)};

export const MONTHLY_VELOCITY: MonthlyVelocityPoint[] = {json.dumps(monthly_velocity, indent=2)};

export const CALENDAR_KEYS: string[] = {json.dumps(["rolling"] + [str(y) for y in years])};

export const CONTRIBUTION_CALENDARS: Record<string, ContributionCalendarData> = {json.dumps(calendars)};

export const CONTRIBUTION_WEEKS: ContributionDay[][] = {json.dumps(weeks)};
"""

    OUT_PATH.write_text(content)
    print(
        f"Synced {len(prs)} PRs ({len(merged_prs)} merged, +{total_additions}/-{total_deletions}, "
        f"median {median_merge_hours}h, {released_prs} released), {len(issues)} issues, "
        f"{len(reviews)} reviews, {len(articles)} articles, {len(orgs)} orgs, "
        f"years={years}"
    )


if __name__ == "__main__":
    main()
