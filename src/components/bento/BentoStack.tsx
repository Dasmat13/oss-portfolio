import type { FC } from 'react';
import { Cpu, Layers } from 'lucide-react';

const STACK_GROUPS = [
  {
    category: 'Systems & Languages',
    skills: ['Go 1.24', 'Kubernetes API', 'controller-runtime', 'Client-Go', 'Cobra CLI', 'TypeScript', 'Python', 'Bash']
  },
  {
    category: 'Cloud Native & Security',
    skills: ['Docker', 'Helm', 'Argo CD', 'Cilium CNI', 'Backstage', 'Admission Webhooks', 'AWS', 'Microsoft Azure']
  },
  {
    category: 'IaC & Observability',
    skills: ['Terraform', 'Ansible', 'Prometheus', 'Grafana', 'OpenSSF Minder', 'Krew']
  }
];

export const BentoStack: FC = () => {
  return (
    <div className="bento-card bento-stack">
      <div className="bento-card-header">
        <span className="card-pill">
          <Cpu size={12} />
          <span>Technical Stack</span>
        </span>
        <span className="card-badge-muted">Systems & Cloud</span>
      </div>

      <div className="stack-groups-container">
        {STACK_GROUPS.map(group => (
          <div key={group.category} className="stack-group">
            <span className="stack-group-title">
              <Layers size={11} />
              <span>{group.category}</span>
            </span>
            <div className="stack-pills-row">
              {group.skills.map(skill => (
                <span key={skill} className="stack-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
