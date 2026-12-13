import type { FC } from 'react';
import { Server, ExternalLink, BookOpen, Activity, Shield, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS, type Project } from '../../data/portfolioData';

const renderBadgeIcon = (tone: Project['badgeTone']) => {
  switch (tone) {
    case 'purple':
      return <Shield size={11} />;
    case 'amber':
      return <Sparkles size={11} />;
    case 'green':
      return <BookOpen size={11} />;
    default:
      return <Activity size={11} />;
  }
};

export const BentoProjects: FC = () => {
  return (
    <div id="projects" className="bento-card bento-projects">
      <div className="bento-card-header">
        <span className="card-pill">
          <Server size={12} />
          <span>Systems Projects</span>
        </span>
        <span className="card-badge-muted">Go Tooling &amp; Systems</span>
      </div>

      <div className="bento-projects-list">
        {FEATURED_PROJECTS.map(proj => (
          <div key={proj.title} className="bento-project-item">
            <div className="project-top-row">
              <span className={`project-tag-pill ${proj.badgeTone}`}>
                {renderBadgeIcon(proj.badgeTone)}
                <span>{proj.badge}</span>
              </span>
              <a
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="project-ext-btn"
                title="GitHub Repository"
              >
                <ExternalLink size={13} />
              </a>
            </div>

            <h3 className="project-heading">{proj.title}</h3>
            <p className="project-blurb">{proj.description}</p>

            <div className="project-tech-tags">
              {proj.tech.map(t => (
                <span key={t} className="tech-badge">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
