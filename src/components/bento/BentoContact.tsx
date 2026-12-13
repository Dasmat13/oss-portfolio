import { useState } from 'react';
import type { FC } from 'react';
import { Mail, Copy, Check, Activity } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../Icons';

export const BentoContact: FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="contact" className="bento-card bento-contact">
      <div className="contact-left">
        <span className="card-pill">
          <Mail size={12} />
          <span>Get In Touch</span>
        </span>
        <h2 className="contact-heading">Looking for a DevOps or Cloud Native Engineer?</h2>
        <p className="contact-sub">
          Available for SRE, Platform Engineering, and Kubernetes controller systems work.
        </p>
      </div>

      <div className="contact-right">
        <button
          onClick={handleCopyEmail}
          className={`contact-action-btn ${copied ? 'copied' : ''}`}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Email Copied!' : PROFILE.email}</span>
        </button>

        <div className="contact-links-row">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="contact-pill-link"
          >
            <GithubIcon size={14} />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-pill-link"
          >
            <LinkedinIcon size={14} />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.devstats}
            target="_blank"
            rel="noreferrer"
            className="contact-pill-link highlight"
          >
            <Activity size={14} />
            <span>CNCF DevStats</span>
          </a>
        </div>
      </div>
    </div>
  );
};
