import Link from 'next/link'

export function FinalCTA() {
  return (
    <section className="section relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-blue-500/10" />
      <div className="absolute inset-0 circuit-pattern opacity-10" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 border-2 border-primary rounded-full mb-8">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>

          {/* Headline */}
          <h2 className="heading-lg mb-6">
            Ready to Elevate Your <span className="gradient-text">Security Posture?</span>
          </h2>

          {/* Description */}
          <p className="text-body-lg mb-10">
            Schedule a complimentary security assessment with our certified experts.
            We'll analyze your current infrastructure and identify critical vulnerabilities.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary text-lg">
              Schedule Assessment
            </Link>
            <Link href="/services" className="btn-ghost text-lg">
              Explore Services
            </Link>
          </div>

          {/* Contact Info */}
          <div className="mt-12 pt-12 border-t border-border">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-text-tertiary text-sm mb-1">Email</div>
                <a
                  href="mailto:contact@eagleeye-cyber.com"
                  className="text-primary hover:text-primary-bright font-medium transition-colors"
                >
                  contact@eagleeye-cyber.com
                </a>
              </div>
              <div>
                <div className="text-text-tertiary text-sm mb-1">Phone</div>
                <a
                  href="tel:+18005551234"
                  className="text-primary hover:text-primary-bright font-medium transition-colors"
                >
                  (800) 555-1234
                </a>
              </div>
              <div>
                <div className="text-text-tertiary text-sm mb-1">Response Time</div>
                <div className="text-text-primary font-medium">24 Hours</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
