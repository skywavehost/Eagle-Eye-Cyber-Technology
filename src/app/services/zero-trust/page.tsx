import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Zero Trust Architecture | EagleEye Cyber Technologies',
  description: 'Never trust, always verify. Comprehensive Zero Trust Architecture implementation for government and enterprise environments with continuous verification and least-privilege access.',
}

export default function ZeroTrustPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 circuit-pattern opacity-10" />
        <div className="container-custom relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center text-primary hover:text-primary-bright mb-8 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Services
          </Link>

          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-semibold text-primary mb-6">
              Infrastructure & Architecture
            </div>
            <h1 className="heading-display mb-6">
              <span className="gradient-text">Zero Trust Architecture</span>
            </h1>
            <p className="text-body-lg">
              Never trust, always verify. Implement comprehensive Zero Trust security that eliminates
              implicit trust and continuously validates every user, device, and application.
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">What is Zero Trust?</h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Zero Trust is a security framework that eliminates implicit trust in any entity—internal or
                  external—and requires continuous verification of every user, device, and application attempting
                  to access resources.
                </p>
                <p>
                  Unlike traditional perimeter-based security, Zero Trust assumes that threats exist both inside
                  and outside the network. Every access request is fully authenticated, authorized, and encrypted
                  before granting access.
                </p>
                <p>
                  Our Zero Trust implementation aligns with NIST SP 800-207 and CISA Zero Trust Maturity Model,
                  ensuring your architecture meets federal standards while protecting mission-critical assets.
                </p>
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold text-text-primary mb-6">Core Principles</h3>
              <div className="space-y-4">
                {[
                  'Verify explicitly - Always authenticate and authorize',
                  'Use least privilege access - Limit user access with JIT/JEA',
                  'Assume breach - Minimize blast radius and segment access',
                  'Inspect and log all traffic - Get visibility everywhere',
                  'Use micro-segmentation - Separate networks by function',
                  'Continuous monitoring - Real-time threat detection',
                ].map((principle, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-text-secondary">{principle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="section">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">
            <span className="gradient-text">Implementation Capabilities</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Identity & Access Management',
                description: 'Multi-factor authentication, single sign-on, and privileged access management',
                icon: '👤',
              },
              {
                title: 'Micro-segmentation',
                description: 'Network segmentation to limit lateral movement and contain breaches',
                icon: '🔷',
              },
              {
                title: 'Continuous Verification',
                description: 'Real-time validation of users, devices, and applications at every access point',
                icon: '🔄',
              },
              {
                title: 'Device Trust',
                description: 'Endpoint security, compliance checking, and device health verification',
                icon: '💻',
              },
              {
                title: 'Data Protection',
                description: 'Encryption, data loss prevention, and rights management',
                icon: '🔐',
              },
              {
                title: 'Visibility & Analytics',
                description: 'Comprehensive logging, SIEM integration, and behavioral analytics',
                icon: '📊',
              },
            ].map((capability) => (
              <div key={capability.title} className="card-hover">
                <div className="text-4xl mb-4">{capability.icon}</div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{capability.title}</h3>
                <p className="text-text-tertiary">{capability.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">Who Needs Zero Trust?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                audience: 'Government Agencies',
                requirements: [
                  'NIST 800-207 compliance',
                  'Federal Zero Trust mandate',
                  'FISMA continuous monitoring',
                  'FedRAMP authorization',
                ],
              },
              {
                audience: 'Enterprise Organizations',
                requirements: [
                  'Remote workforce security',
                  'Cloud migration protection',
                  'Insider threat mitigation',
                  'Regulatory compliance',
                ],
              },
              {
                audience: 'Critical Infrastructure',
                requirements: [
                  'OT/IT convergence security',
                  'Supply chain protection',
                  'Nation-state threat defense',
                  '24/7 operations continuity',
                ],
              },
            ].map((group) => (
              <div key={group.audience} className="card">
                <h3 className="text-xl font-bold text-primary mb-4">{group.audience}</h3>
                <ul className="space-y-3">
                  {group.requirements.map((req) => (
                    <li key={req} className="flex items-start space-x-2 text-text-secondary">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="section">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">
            <span className="gradient-text">Our Implementation Process</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                phase: 'Phase 1: Assessment',
                duration: '2-4 weeks',
                activities: [
                  'Current architecture review',
                  'Asset and data inventory',
                  'Identity mapping',
                  'Risk assessment',
                ],
              },
              {
                phase: 'Phase 2: Strategy & Design',
                duration: '3-6 weeks',
                activities: [
                  'Zero Trust architecture design',
                  'Technology selection',
                  'Policy framework development',
                  'Migration roadmap',
                ],
              },
              {
                phase: 'Phase 3: Implementation',
                duration: '3-6 months',
                activities: [
                  'Identity and access controls',
                  'Micro-segmentation deployment',
                  'Endpoint security hardening',
                  'Policy enforcement',
                ],
              },
              {
                phase: 'Phase 4: Validation & Optimization',
                duration: 'Ongoing',
                activities: [
                  'Security testing and validation',
                  'Continuous monitoring setup',
                  'User training and adoption',
                  'Continuous improvement',
                ],
              },
            ].map((phase, index) => (
              <div key={phase.phase} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center font-bold text-primary">
                  {index + 1}
                </div>
                <div className="flex-1 card">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-text-primary">{phase.phase}</h3>
                    <span className="text-sm text-primary font-semibold">{phase.duration}</span>
                  </div>
                  <ul className="space-y-2">
                    {phase.activities.map((activity) => (
                      <li key={activity} className="flex items-start space-x-2 text-text-secondary">
                        <span className="text-primary mt-1">•</span>
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="section bg-background-secondary">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-lg mb-6">Standards & Compliance</h2>
            <p className="text-body-lg mb-10">
              Our Zero Trust implementation aligns with leading security frameworks and government mandates
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'NIST SP 800-207',
                'CISA ZT Maturity Model',
                'DoD Zero Trust Strategy',
                'OMB M-22-09',
                'FedRAMP',
                'CMMC 2.0',
              ].map((standard) => (
                <div
                  key={standard}
                  className="px-6 py-3 bg-background-elevated border border-primary/30 rounded-lg text-primary font-semibold"
                >
                  {standard}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-lg mb-6">
              Ready to Implement <span className="gradient-text">Zero Trust?</span>
            </h2>
            <p className="text-body-lg mb-10">
              Schedule a consultation with our Zero Trust architects to assess your readiness and
              develop a tailored implementation roadmap.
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
