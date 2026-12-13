import type { FC } from 'react';
import { ExternalLink } from 'lucide-react';
import { CERTIFICATIONS, FEATURED_PROJECTS } from '../data/portfolioData';

const STACK_ROWS = [
  { label: 'Languages', value: 'Go 1.24, TypeScript, Python, Bash' },
  { label: 'Kubernetes', value: 'controller-runtime, client-go, CRDs, Admission Webhooks, Krew, Helm' },
  { label: 'CNCF & OSS', value: 'Kueue, LeaderWorkerSet, Kubespray, Backstage, Cilium, Argo CD, OpenSSF Minder' },
  { label: 'Cloud & Infra', value: 'AWS (EC2, S3, VPC), Microsoft Azure (AZ-104, AZ-500), Terraform, Ansible, Docker, Prometheus' }
];

export const ProjectsAndCredentials: FC = () => {
  return (
    <>
      <section id="projects" className="page-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Selected Projects</h2>
            <p className="section-subtitle">
              Additional systems, automation, and research repositories.
            </p>
          </div>
        </div>

        <div className="projects-grid">
          {FEATURED_PROJECTS.map(project => (
            <article key={project.title} className="project-card">
              <div className="project-card-top">
                <span className="project-note">{project.note}</span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="subtle-link"
                >
                  Repository <ExternalLink size={11} />
                </a>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tech">
                {project.tech.map(item => (
                  <span key={item} className="tech-item">{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="credentials" className="page-section credentials-grid">
        <div className="cred-col">
          <h2 className="section-title">Roles &amp; Certifications</h2>
          <div className="cert-list">
            {CERTIFICATIONS.map(cert => (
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
          <h2 className="section-title">Technical Stack</h2>
          <dl className="stack-table">
            {STACK_ROWS.map(row => (
              <div key={row.label} className="stack-row">
                <dt className="stack-label">{row.label}</dt>
                <dd className="stack-value">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
};
