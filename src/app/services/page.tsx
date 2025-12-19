import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cybersecurity Services | EagleEye Cyber Technologies',
  description: 'Comprehensive cybersecurity services including Zero Trust architecture, compliance, incident response, and managed security for government and enterprise.',
}

const serviceCategories = [
  {
    category: 'Strategic & Advisory',
    services: [
      {
        name: 'Cybersecurity Consulting & Advisory',
        description: 'Strategic security program development and risk assessment for enterprise transformation',
        href: '/services/cybersecurity-consulting',
        capabilities: ['Security Strategy', 'Risk Assessment', 'Architecture Design', 'Policy Development'],
      },
      {
        name: 'Governance, Risk Management & Compliance',
        description: 'NIST, FedRAMP, ISO 27001, and CMMC compliance frameworks',
        href: '/services/compliance',
        capabilities: ['Compliance Audits', 'Risk Management', 'Policy Framework', 'Regulatory Alignment'],
      },
    ],
  },
  {
    category: 'Security Operations',
    services: [
      {
        name: 'Managed Security Services',
        description: '24/7 SOC operations with continuous monitoring and threat detection',
        href: '/services/managed-security',
        capabilities: ['24/7 SOC', 'Threat Intelligence', 'SIEM Management', 'Incident Triage'],
      },
      {
        name: 'Continuous Monitoring',
        description: 'NIST 800-137 continuous monitoring for federal and enterprise environments',
        href: '/services/continuous-monitoring',
        capabilities: ['Real-time Monitoring', 'Automated Scanning', 'Compliance Reporting', 'Threat Detection'],
      },
      {
        name: 'Incident Response & Disaster Recovery',
        description: 'Rapid threat containment, forensics, and business continuity planning',
        href: '/services/incident-response',
        capabilities: ['IR Planning', 'Forensics', 'Containment', 'Recovery Operations'],
      },
    ],
  },
  {
    category: 'Infrastructure & Architecture',
    services: [
      {
        name: 'Network, Systems & Application Security',
        description: 'Perimeter defense, network segmentation, and application hardening',
        href: '/services/network-security',
        capabilities: ['Firewall Management', 'Network Segmentation', 'IDS/IPS', 'Access Control'],
      },
      {
        name: 'Zero Trust Architecture',
        description: 'Never trust, always verify - comprehensive Zero Trust implementation',
        href: '/services/zero-trust',
        capabilities: ['Identity Management', 'Micro-segmentation', 'Continuous Verification', 'Least Privilege'],
      },
      {
        name: 'Cloud Computing & Cloud Security',
        description: 'AWS, Azure, and GCP security architecture and migration',
        href: '/services/cloud-computing',
        capabilities: ['Cloud Architecture', 'Multi-cloud Security', 'IaaS/PaaS/SaaS', 'Cloud Migration'],
      },
    ],
  },
  {
    category: 'Data & Application Security',
    services: [
      {
        name: 'Enterprise Data Management & Protection',
        description: 'Data classification, encryption, DLP, and governance',
        href: '/services/data-protection',
        capabilities: ['Data Classification', 'Encryption', 'DLP', 'Data Governance'],
      },
      {
        name: 'System Development Life Cycle (SDLC) Support',
        description: 'DevSecOps integration and secure software development practices',
        href: '/services/sdlc-support',
        capabilities: ['DevSecOps', 'Code Review', 'Security Testing', 'CI/CD Security'],
      },
      {
        name: 'Supply Chain Security',
        description: 'Third-party risk management and vendor security assessment',
        href: '/services/supply-chain-security',
        capabilities: ['Vendor Assessment', 'Third-party Risk', 'Supply Chain Analysis', 'Contract Review'],
      },
    ],
  },
  {
    category: 'Assessment & Training',
    services: [
      {
        name: 'IT Security Audits & Assessments',
        description: 'Comprehensive vulnerability assessments and penetration testing',
        href: '/services/security-audits',
        capabilities: ['Vulnerability Scanning', 'Penetration Testing', 'Security Assessments', 'Gap Analysis'],
      },
      {
        name: 'Vulnerability & Configuration Management',
        description: 'Continuous vulnerability scanning and patch management',
        href: '/services/vulnerability-management',
        capabilities: ['Vulnerability Scanning', 'Patch Management', 'Config Management', 'Remediation'],
      },
      {
        name: 'Cybersecurity Training',
        description: 'Security awareness, certification prep, and skills development',
        href: '/services/training',
        capabilities: ['Security Awareness', 'Certification Prep', 'Phishing Simulation', 'Technical Training'],
      },
    ],
  },
  {
    category: 'Specialized Services',
    services: [
      {
        name: 'RMF Lifecycle Support',
        description: 'NIST Risk Management Framework implementation and continuous authorization',
        href: '/services/rmf-lifecycle',
        capabilities: ['RMF Assessment', 'ATO Support', 'Continuous Authorization', 'Security Controls'],
      },
      {
        name: 'IT Operations & Professional Services',
        description: 'Infrastructure management, system administration, and IT support',
        href: '/services/it-operations',
        capabilities: ['System Administration', 'Infrastructure Management', 'Help Desk', 'IT Support'],
      },
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 circuit-pattern opacity-10" />
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-display mb-6">
              <span className="gradient-text">Cybersecurity Services</span>
            </h1>
            <p className="text-body-lg">
              Full-spectrum security solutions from strategic consulting to 24/7 managed operations.
              Designed for government agencies, enterprises, and organizations with mission-critical requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Services by Category */}
      {serviceCategories.map((category, categoryIndex) => (
        <section
          key={category.category}
          className={`section ${categoryIndex % 2 === 0 ? 'bg-background-primary' : 'bg-background-secondary'}`}
        >
          <div className="container-custom">
            {/* Category Header */}
            <div className="mb-12">
              <h2 className="heading-md text-primary mb-2">{category.category}</h2>
              <div className="w-20 h-1 bg-primary rounded" />
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {category.services.map((service) => (
                <Link
                  key={service.name}
                  href={service.href}
                  className="card-hover group"
                >
                  <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-text-secondary mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Capabilities */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.capabilities.map((capability) => (
                      <div
                        key={capability}
                        className="flex items-center space-x-2 text-sm text-text-tertiary"
                      >
                        <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{capability}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More */}
                  <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                    <span>Learn More</span>
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="section bg-background-primary">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-lg mb-6">
              Need a Custom <span className="gradient-text">Security Solution?</span>
            </h2>
            <p className="text-body-lg mb-10">
              Our services can be tailored to meet your specific requirements.
              Schedule a consultation to discuss your unique security challenges.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary text-lg">
                Schedule Consultation
              </Link>
              <Link href="/industries" className="btn-secondary text-lg">
                View Industries
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
