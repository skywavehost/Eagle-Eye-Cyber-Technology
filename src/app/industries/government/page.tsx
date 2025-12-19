import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Government Cybersecurity Solutions | EagleEye Cyber Technologies',
  description: 'FedRAMP, FISMA, and NIST-compliant cybersecurity solutions for federal, state, and local government agencies. Zero Trust architecture and continuous monitoring expertise.',
}

export default function GovernmentPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 circuit-pattern opacity-10" />
        <div className="container-custom relative z-10">
          <Link
            href="/industries"
            className="inline-flex items-center text-primary hover:text-primary-bright mb-8 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Industries
          </Link>

          <div className="max-w-4xl">
            <h1 className="heading-display mb-6">
              <span className="gradient-text">Government Cybersecurity</span>
            </h1>
            <p className="text-body-lg">
              Mission-critical security solutions for federal, state, and local government agencies.
              Built on NIST frameworks, FedRAMP standards, and Zero Trust principles.
            </p>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">
            Government <span className="gradient-text">Security Challenges</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Nation-State Threats',
                description: 'Advanced persistent threats targeting critical infrastructure and sensitive data',
                icon: '⚔️',
              },
              {
                title: 'Compliance Complexity',
                description: 'Multiple overlapping frameworks: FISMA, FedRAMP, NIST 800-53, CMMC, RMF',
                icon: '📋',
              },
              {
                title: 'Legacy Systems',
                description: 'Aging infrastructure that cannot be easily replaced or modernized',
                icon: '🏛️',
              },
              {
                title: 'Supply Chain Risk',
                description: 'Third-party vendors and contractors accessing sensitive systems',
                icon: '🔗',
              },
              {
                title: 'Budget Constraints',
                description: 'Limited resources requiring efficient, cost-effective security solutions',
                icon: '💰',
              },
              {
                title: 'Continuous Monitoring',
                description: 'NIST 800-137 requirements for ongoing security state assessment',
                icon: '👁️',
              },
            ].map((challenge) => (
              <div key={challenge.title} className="card-hover">
                <div className="text-4xl mb-4">{challenge.icon}</div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{challenge.title}</h3>
                <p className="text-text-tertiary">{challenge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-lg text-center mb-12">
              <span className="gradient-text">Our Government Security Approach</span>
            </h2>

            <div className="space-y-8">
              {[
                {
                  title: 'Compliance-First Architecture',
                  description:
                    'We design security programs from the ground up to satisfy NIST 800-53, FedRAMP, and FISMA requirements. Our solutions are built on federal security frameworks, not retrofitted to meet them.',
                  frameworks: ['NIST 800-53', 'FedRAMP', 'FISMA', 'CMMC 2.0'],
                },
                {
                  title: 'Risk Management Framework (RMF) Expertise',
                  description:
                    'Full lifecycle support for NIST RMF: categorization, selection, implementation, assessment, authorization, and continuous monitoring. We prepare your systems for successful ATO.',
                  frameworks: ['NIST 800-37', 'NIST 800-137', 'ATO Support', 'Continuous Authorization'],
                },
                {
                  title: 'Zero Trust for Government',
                  description:
                    'Implementing Executive Order 14028 and OMB M-22-09 Zero Trust mandates. We help agencies transition from perimeter-based security to never trust, always verify.',
                  frameworks: ['NIST 800-207', 'CISA ZT Maturity', 'OMB M-22-09', 'EO 14028'],
                },
                {
                  title: 'Continuous Diagnostics and Mitigation (CDM)',
                  description:
                    'Real-time visibility into security posture across all federal systems. Automated vulnerability management, asset management, and security event monitoring.',
                  frameworks: ['DHS CDM', 'NIST 800-137', 'Automated Scanning', 'Dashboard Reporting'],
                },
              ].map((approach) => (
                <div key={approach.title} className="card">
                  <h3 className="text-2xl font-bold text-primary mb-3">{approach.title}</h3>
                  <p className="text-text-secondary leading-relaxed mb-6">{approach.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {approach.frameworks.map((framework) => (
                      <span
                        key={framework}
                        className="px-3 py-1 bg-background-secondary border border-primary/30 rounded-full text-xs font-semibold text-primary"
                      >
                        {framework}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services for Government */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">
            Services for <span className="gradient-text">Government Agencies</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                service: 'RMF Lifecycle Support',
                description: 'Full NIST 800-37 implementation and ATO preparation',
                href: '/services/rmf-lifecycle',
              },
              {
                service: 'Continuous Monitoring',
                description: 'NIST 800-137 continuous diagnostics and mitigation',
                href: '/services/continuous-monitoring',
              },
              {
                service: 'Zero Trust Architecture',
                description: 'OMB M-22-09 compliance and implementation',
                href: '/services/zero-trust',
              },
              {
                service: 'FedRAMP Readiness',
                description: 'Cloud service provider authorization support',
                href: '/services/compliance',
              },
              {
                service: 'Security Audits',
                description: 'FISMA compliance assessments and gap analysis',
                href: '/services/security-audits',
              },
              {
                service: 'Incident Response',
                description: 'US-CERT coordination and breach notification',
                href: '/services/incident-response',
              },
            ].map((item) => (
              <Link key={item.service} href={item.href} className="card-hover group">
                <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                  {item.service}
                </h3>
                <p className="text-sm text-text-tertiary mb-4">{item.description}</p>
                <div className="flex items-center text-primary text-sm font-semibold group-hover:translate-x-2 transition-transform">
                  <span>Learn More</span>
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contract Vehicles */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-lg mb-6">Contract Vehicles</h2>
            <p className="text-body-lg mb-10">
              We work with federal agencies through established contract vehicles for streamlined procurement
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: 'GSA Schedule', id: 'IT Schedule 70' },
                { name: 'SEWP V', id: 'NASA SEWP' },
                { name: '8(a) Program', id: 'SBA Certified' },
              ].map((vehicle) => (
                <div key={vehicle.name} className="card">
                  <h3 className="font-bold text-primary text-lg mb-1">{vehicle.name}</h3>
                  <p className="text-sm text-text-tertiary">{vehicle.id}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-lg mb-6">
              Ready to Secure Your <span className="gradient-text">Federal Systems?</span>
            </h2>
            <p className="text-body-lg mb-10">
              Schedule a consultation to discuss your agency's security requirements and compliance objectives.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary text-lg">
                Schedule Consultation
              </Link>
              <Link href="/services" className="btn-secondary text-lg">
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
