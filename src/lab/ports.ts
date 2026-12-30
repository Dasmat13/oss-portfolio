export const ports = [
  {
    name: 'Go Harbor',
    section: 1,
    link: 'Explore Go tools',
    heading: ['A job', 'on hold.'],
    story:
      'A stalled workload can send you digging through events. I built whystuck to trace a job through Kubernetes and Kueue from one command.',
    question: 'A job needs two GPUs. All eight in its queue are allocated. What should you check first?',
    options: ['Container image', 'Available quota', 'Pod logs'],
    answer: 1,
    reason: 'The queue has no GPUs left to admit the job. A new image won’t free up capacity.',
  },
  {
    name: 'Kubernetes Keep',
    section: 6,
    link: 'See pull requests',
    heading: ['A race', 'in time.'],
    story:
      'A Kubernetes test could fail when two pods tied. In PR #140999, I fixed how the scheduler orders pods for preemption so a tie gives a repeatable result.',
    question:
      'Two pods have equal priority and identical timestamps. How can a test keep their order reproducible?',
    options: ['Wait one second', 'Toss a coin', 'Use a stable tie-breaker'],
    answer: 2,
    reason: 'A stable secondary key gives the same ordering every time the test runs.',
  },
  {
    name: 'Cloud Falls',
    section: 3,
    link: 'View credentials',
    heading: ['Access', 'by design.'],
    story:
      'I studied how identity, networking and permissions fit together in Azure, earning the Administrator and Security Engineer associate certifications.',
    question:
      'A teammate only needs to inspect the configuration of one resource group. Which role and scope fit?',
    options: ['Reader on the group', 'Owner on the group', 'Reader on the subscription'],
    answer: 0,
    reason:
      'Reader at the resource group gives the needed visibility while keeping unrelated resources outside the scope.',
  },
  {
    name: 'Upstream Summit',
    section: 7,
    link: 'Open source work',
    heading: ['Becoming', 'a reviewer.'],
    story:
      'Kubespray added me to its reviewer list for the Cilium network plugin in PR #13802. Now I help review other contributors’ networking changes.',
    question: 'Where does this project record who can review changes in a directory?',
    options: ['README.md', 'OWNERS', 'go.mod'],
    answer: 1,
    reason: 'Kubespray uses the OWNERS file to tell its automation which reviewers to involve.',
  },
];
