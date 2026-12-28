import { METRICS, FEATURED_PROJECTS, KREW_PLUGINS, CERTIFICATIONS } from '../data/portfolioData';
import { stack } from './stack';

export const stations = [
  { id: 'archive', name: 'Profile', color: '#70f5ff', stat: 'Dasmat Hansda', logos: [0, 1, 3] },
  {
    id: 'tools',
    name: 'CLI tools',
    color: '#ffae63',
    stat: KREW_PLUGINS.length + ' Go utilities',
    logos: [1, 0, 22]
  },
  {
    id: 'projects',
    name: 'Projects',
    color: '#8ba6ff',
    stat: FEATURED_PROJECTS.length + ' featured builds',
    logos: [5, 4, 16]
  },
  {
    id: 'credentials',
    name: 'Credentials',
    color: '#58ecc7',
    stat: CERTIFICATIONS.length + ' roles & awards',
    logos: [6, 7, 14]
  },
  { id: 'contact', name: 'Contact', color: '#fdbf79', stat: 'Rourkela, India', logos: [3, 20, 21] },
  {
    id: 'stack',
    name: 'Tech stack',
    color: '#ec89ff',
    stat: stack.length + ' technologies',
    logos: [2, 8, 12]
  },
  {
    id: 'prs',
    name: 'Pull requests',
    color: '#75e8ac',
    stat: METRICS.totalPrs + ' upstream PRs',
    logos: [3, 21, 20]
  },
  {
    id: 'highlights',
    name: 'Open source',
    color: '#54dfff',
    stat: METRICS.mergedPrs + ' merged PRs',
    logos: [0, 13, 14]
  }
];
export const wrap = (n: number) => ((n % stations.length) + stations.length) % stations.length;
