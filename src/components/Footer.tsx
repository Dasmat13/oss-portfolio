import type { FC } from 'react';
import { Terminal, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: FC = () => {
  return (
    <footer className="footer-bar">
      <div className="footer-container">
        <div className="footer-left">
          <div className="footer-brand">
            <Terminal size={16} />
            <span>{PROFILE.name}</span>
          </div>
          <p className="footer-sub">
            Cloud Native &amp; Go Systems Engineer. Active contributor to Kueue, LeaderWorkerSet, Kubespray, Backstage, and OpenSSF Minder.
          </p>
        </div>

        <div className="footer-right">
          <div className="footer-social-links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <GithubIcon size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <LinkedinIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="footer-link"
            >
              <Mail size={15} />
              <span>Email</span>
            </a>
          </div>
          <div className="footer-status-tag">
            <span className="dot-live"></span>
            <span>All PR metrics synchronized</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
