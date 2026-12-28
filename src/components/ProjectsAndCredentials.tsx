import type { FC } from 'react';
import { ExternalLink } from 'lucide-react';
import { ARTICLES, CERTIFICATIONS, EDUCATION, FEATURED_PROJECTS } from '../data/portfolioData';

const STACK_ROWS = [
  { label: 'Languages', value: 'Go 1.24, TypeScript, Python, Bash' },
  { label: 'Kubernetes', value: 'controller-runtime, client-go, CRDs, Admission Webhooks, Krew, Helm' },
  {
    label: 'CNCF & OSS',
    value: 'Kueue, LeaderWorkerSet, Kubespray, Backstage, Cilium, Argo CD, OpenSSF Minder'
  },
  {
    label: 'Cloud & Infra',
    value: 'AWS (EC2, S3, VPC), Microsoft Azure (AZ-104, AZ-500), Terraform, Ansible, Docker, Prometheus'
  }
];

export const ProjectsAndCredentials: FC<{ section: string }> = ({ section }) => {
  return (
    <>
      {section === 'projects' && (
        <section id="projects" className="page-section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Selected Projects &amp; Writing</h2>
              <p className="section-subtitle">
                Simulation, automation, research projects, and technical articles.
              </p>
            </div>
          </div>

          <div className="projects-grid">
            {FEATURED_PROJECTS.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-card-top">
                  <span className="project-note">{project.note}</span>
                  <a href={project.url} target="_blank" rel="noreferrer" className="subtle-link">
                    Repository <ExternalLink size={11} />
                  </a>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item} className="tech-item">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="articles-wrap">
            <h3 className="subsection-title">Technical Writing (Dev.to)</h3>
            <div className="articles-list">
              {ARTICLES.map((article) => (
                <a
                  key={article.url}
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="article-row"
                >
                  <div className="article-main">
                    <span className="article-title">{article.title}</span>
                    <span className="article-topic">
                      {article.topic}
                      {article.readingTime ? ` · ${article.readingTime} min` : ''}
                      {article.reactions && article.reactions > 0 ? ` · ${article.reactions}♥` : ''}
                    </span>
                  </div>
                  <div className="article-right">
                    <span className="article-date">{article.date}</span>
                    <ExternalLink size={12} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {section === 'credentials' && (
        <section id="credentials" className="page-section credentials-grid">
          <div className="cred-col">
            <h2 className="section-title">Roles &amp; Certifications</h2>
            <div className="cert-list">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="cert-row">
                  <div className="cert-row-top">
                    <span className="cert-title">{cert.title}</span>
                    <span className="cert-badge">{cert.badge}</span>
                  </div>
                  <div className="cert-issuer">{cert.issuer}</div>
                  <p className="cert-focus">{cert.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="cred-col">
            <h2 className="section-title">Technical Stack &amp; Education</h2>
            <dl className="stack-table">
              {STACK_ROWS.map((row) => (
                <div key={row.label} className="stack-row">
                  <dt className="stack-label">{row.label}</dt>
                  <dd className="stack-value">{row.value}</dd>
                </div>
              ))}
              <div className="stack-row">
                <dt className="stack-label">Education</dt>
                <dd className="stack-value">
                  {EDUCATION.degree} · {EDUCATION.school} ({EDUCATION.period})
                </dd>
              </div>
            </dl>
          </div>
        </section>
      )}
    </>
  );
};
