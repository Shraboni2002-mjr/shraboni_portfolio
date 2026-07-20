import { Award, ExternalLink, Calendar } from 'lucide-react';
import { certificatesData } from '../data';

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 px-6 border-t border-border-thin/60 bg-warm-bg">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-2" id="certificates-header">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green font-bold">06 / Verifiable Credentials</span>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-primary-text">
            Academic Certificates
          </h2>
          <div className="h-[2px] w-12 bg-accent-green" />
        </div>

        {/* Certificates List */}
        <div className="space-y-4" id="certificates-list-container">
          {certificatesData.map((cert) => (
            <div 
              key={cert.id}
              className="p-6 rounded border border-border-thin bg-surface-white hover:border-accent-green/30 transition-all duration-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4 group"
              id={`certificate-item-${cert.id}`}
            >
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-accent-green-bg border border-accent-green/5 text-accent-green rounded shrink-0">
                  <Award size={18} />
                </div>
                
                <div className="space-y-1">
                  <h3 className="font-display text-sm font-bold text-primary-text group-hover:text-accent-green transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-secondary-text font-medium">
                    {cert.organization}
                  </p>
                </div>
              </div>

              {/* Date and Outbound Verification link */}
              <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-border-thin pt-3 md:pt-0" id={`certificate-meta-${cert.id}`}>
                <span className="font-mono text-[10px] uppercase tracking-wider text-secondary-text flex items-center gap-1.5">
                  <Calendar size={12} /> {cert.year}
                </span>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs font-semibold text-accent-green hover:text-accent-green-light transition-colors py-1 px-3 bg-accent-green-bg/60 border border-accent-green/10 rounded cursor-pointer"
                    id={`btn-verify-${cert.id}`}
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
