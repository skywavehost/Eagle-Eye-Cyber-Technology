import Link from 'next/link'

const services = [
  {
    title: 'Cybersecurity Consulting',
    description: 'Strategic guidance for enterprise security transformation',
    href: '/services/cybersecurity-consulting',
    icon: '🛡️',
  },
  {
    title: 'Network Security',
    description: 'Perimeter defense and network segmentation',
    href: '/services/network-security',
    icon: '🌐',
  },
  {
    title: 'Data Protection',
    description: 'Encryption, DLP, and data governance',
    href: '/services/data-protection',
    icon: '🔒',
  },
  {
    title: 'Zero Trust Architecture',
    description: 'Never trust, always verify implementation',
    href: '/services/zero-trust',
    icon: '🎯',
  },
  {
    title: 'Compliance & GRC',
    description: 'NIST, FedRAMP, ISO 27001, CMMC frameworks',
    href: '/services/compliance',
    icon: '📋',
  },
  {
    title: 'Security Audits',
    description: 'Comprehensive vulnerability assessments',
    href: '/services/security-audits',
    icon: '🔍',
  },
  {
    title: 'Incident Response',
    description: 'Rapid threat containment and recovery',
    href: '/services/incident-response',
    icon: '⚡',
  },
  {
    title: 'Managed Security',
    description: '24/7 SOC and continuous monitoring',
    href: '/services/managed-security',
    icon: '👁️',
  },
  {
    title: 'Cloud Security',
    description: 'AWS, Azure, GCP security architecture',
    href: '/services/cloud-computing',
    icon: '☁️',
  },
  {
    title: 'Training & Awareness',
    description: 'Security education and certification prep',
    href: '/services/training',
    icon: '🎓',
  },
  {
    title: 'Supply Chain Security',
    description: 'Third-party risk and vendor assessment',
    href: '/services/supply-chain-security',
    icon: '🔗',
  },
  {
    title: 'SDLC Support',
    description: 'DevSecOps and secure development lifecycle',
    href: '/services/sdlc-support',
    icon: '💻',
  },
]

export function ServicesOverview() {
  return (
    <section className="section">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-4">
            Full-Spectrum <span className="gradient-text">Cybersecurity Services</span>
          </h2>
          <p className="text-body-lg max-w-3xl mx-auto">
            From strategic consulting to 24/7 managed security, we deliver comprehensive protection
            for government agencies and enterprise operations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="card-hover group"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-text-tertiary leading-relaxed">
                {service.description}
              </p>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/services" className="btn-primary">
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
