import type { FC } from 'react';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolioData';

export const BentoCerts: FC = () => {
  return (
    <div id="certs" className="bento-card bento-certs">
      <div className="bento-card-header">
        <span className="card-pill">
          <Award size={12} />
          <span>Certifications</span>
        </span>
        <span className="card-badge-muted">Verified</span>
      </div>

      <div className="certs-list">
        {CERTIFICATIONS.map(cert => (
          <div key={cert.badge} className="cert-tile">
            <div className="cert-tile-left">
              <div className="cert-badge-tag">{cert.badge}</div>
            </div>
            <div className="cert-tile-right">
              <div className="cert-title-row">
                <span className="cert-name">{cert.title}</span>
                <CheckCircle2 size={13} className="cert-check-icon" />
              </div>
              <span className="cert-org">{cert.issuer}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bento-certs-footer">
        <ShieldCheck size={13} className="shield-icon" />
        <span>Kubernetes SIGs, Security &amp; Cloud Infrastructure</span>
      </div>
    </div>
  );
};
