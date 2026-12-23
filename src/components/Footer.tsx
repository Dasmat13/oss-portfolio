import type { FC } from 'react';
import { PROFILE } from '../data/portfolioData';

export const Footer: FC = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-copy">
          {PROFILE.name} · {PROFILE.location}
        </span>
        <div className="footer-links">
          <a href="#all-prs">All PRs</a>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">Resume</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={PROFILE.devstats} target="_blank" rel="noreferrer">DevStats</a>
          <a href={PROFILE.devto} target="_blank" rel="noreferrer">Dev.to</a>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
      </div>
    </footer>
  );
};
