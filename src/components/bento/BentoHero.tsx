import type { FC } from 'react';
import { MapPin, Briefcase, Activity, Mail } from 'lucide-react';
import { PROFILE, METRICS } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../Icons';

export const BentoHero: FC = () => {
  return (
    <div id="overview" className="bento-card bento-hero">
      <div className="bento-hero-top">
        <div className="avatar-wrapper">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="bento-avatar"
          />
          <span className="avatar-status-dot" title="Available for DevOps / Systems roles"></span>
        </div>

        <div className="bento-status-badge">
          <span className="bento-pulse-dot"></span>
          <span>{PROFILE.statusText}</span>
        </div>
      </div>

      <div className="bento-hero-body">
        <h1 className="bento-name">{PROFILE.name}</h1>
        <p className="bento-title">{PROFILE.title}</p>
        <p className="bento-bio">
          <strong>{METRICS.mergedPrs} merged PRs</strong> across <strong>Kubernetes Kueue</strong>, <strong>LeaderWorkerSet</strong>, <strong>Kubespray</strong>, <strong>Backstage</strong>, <strong>Cilium</strong>, and <strong>OpenSSF Minder</strong>. Author of 2 official Krew plugins, wiretrim, and whystuck.
        </p>

        <div className="bento-meta-row">
          <span className="meta-chip">
            <MapPin size={13} />
            <span>{PROFILE.location}</span>
          </span>
          <span className="meta-chip">
            <Briefcase size={13} />
            <span>K8s SIGs, Go &amp; Security</span>
          </span>
        </div>
      </div>

      <div className="bento-hero-footer">
        <div className="hero-socials">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="bento-social-btn"
            title="GitHub"
          >
            <GithubIcon size={16} />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="bento-social-btn"
            title="LinkedIn"
          >
            <LinkedinIcon size={16} />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="bento-social-btn"
            title="Email"
          >
            <Mail size={16} />
            <span>Email</span>
          </a>
        </div>

        <a
          href={PROFILE.devstats}
          target="_blank"
          rel="noreferrer"
          className="bento-resume-btn"
        >
          <Activity size={14} />
          <span>DevStats</span>
        </a>
      </div>
    </div>
  );
};
