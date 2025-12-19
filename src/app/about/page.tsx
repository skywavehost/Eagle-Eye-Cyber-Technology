import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | EagleEye Cyber Technologies',
  description: 'Learn about EagleEye Cyber Technologies - our mission, leadership team, and commitment to protecting government and enterprise infrastructure.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 circuit-pattern opacity-10" />
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-display mb-6">
              <span className="gradient-text">About EagleEye</span>
            </h1>
            <p className="text-body-lg">
              Protecting critical infrastructure with unwavering vigilance and technical excellence
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-lg mb-4">Our Mission</h2>
            </div>

            <div className="card bg-background-elevated/50 backdrop-blur-sm border-2 border-primary/20">
              <p className="text-xl text-text-primary leading-relaxed mb-6 text-center">
                "To deliver uncompromising cybersecurity solutions that protect government agencies and
                enterprises from evolving threats while maintaining operational excellence and regulatory compliance."
              </p>

              <div className="grid md:grid-cols-3 gap-8 mt-10 pt-10 border-t border-border">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">Vigilance</div>
                  <p className="text-text-secondary">
                    Continuous monitoring and proactive threat detection
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">Intelligence</div>
                  <p className="text-text-secondary">
                    Data-driven decisions and advanced analytics
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">Excellence</div>
                  <p className="text-text-secondary">
                    Uncompromising quality in every engagement
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why EagleEye */}
      <section className="section">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">
            Why <span className="gradient-text">EagleEye</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Government Expertise',
                description:
                  'Deep understanding of federal security frameworks including NIST, FedRAMP, FISMA, and CMMC. Our team has worked directly with federal agencies to implement mission-critical security programs.',
                icon: '🏛️',
              },
              {
                title: 'Zero Trust Leadership',
                description:
                  'Pioneers in Zero Trust architecture implementation. We helped early adopters transition from perimeter security to never trust, always verify models that meet OMB mandates.',
                icon: '🎯',
              },
              {
                title: 'Compliance-First',
                description:
                  'Security frameworks are not afterthoughts. We design solutions from the ground up to satisfy regulatory requirements while maintaining operational efficiency.',
                icon: '✓',
              },
              {
                title: 'Continuous Protection',
                description:
                  '24/7 security operations and continuous monitoring ensure threats are detected and mitigated in real-time. No security program is set-it-and-forget-it.',
                icon: '👁️',
              },
            ].map((item) => (
              <div key={item.title} className="card-hover">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">Leadership Team</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Veteran cybersecurity professionals with decades of combined experience in government and enterprise security
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Chief Executive Officer',
                role: 'Strategic Leadership',
                credentials: 'CISSP, CISM, MBA',
              },
              {
                name: 'Chief Technology Officer',
                role: 'Technical Architecture',
                credentials: 'CISSP, GSEC, MS Computer Science',
              },
              {
                name: 'Chief Information Security Officer',
                role: 'Security Operations',
                credentials: 'CISM, CEH, GIAC',
              },
            ].map((leader) => (
              <div key={leader.role} className="card text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary to-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-1">{leader.name}</h3>
                <p className="text-primary font-semibold mb-2">{leader.role}</p>
                <p className="text-sm text-text-tertiary">{leader.credentials}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Standards */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">
              <span className="gradient-text">Certifications & Standards</span>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Our team maintains industry-leading certifications and security clearances
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              'ISO 27001',
              'NIST 800-53',
              'FedRAMP Ready',
              'CMMC',
              'CISSP',
              'CISM',
              'CEH',
              'Security+',
              'GSEC',
              'GIAC',
              'OSCP',
              'AWS Security',
            ].map((cert) => (
              <div
                key={cert}
                className="px-4 py-3 bg-background-elevated border border-primary/30 rounded-lg text-center font-semibold text-primary hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Link href="/about/careers" className="card-hover group">
              <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                Careers
              </h3>
              <p className="text-text-secondary mb-4">
                Join our team of elite security professionals protecting critical infrastructure
              </p>
              <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                <span>View Open Positions</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            <Link href="/about/contract-vehicles" className="card-hover group">
              <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                Contract Vehicles
              </h3>
              <p className="text-text-secondary mb-4">
                GSA Schedule, SEWP, and other procurement vehicles for federal agencies
              </p>
              <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                <span>Learn More</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            <Link href="/contact" className="card-hover group">
              <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                Partner With Us
              </h3>
              <p className="text-text-secondary mb-4">
                Discuss how we can support your organization's security objectives
              </p>
              <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                <span>Contact Us</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
