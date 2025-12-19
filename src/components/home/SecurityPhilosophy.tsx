export function SecurityPhilosophy() {
  return (
    <section className="section relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 circuit-pattern opacity-10" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">
              Our <span className="gradient-text">Security Philosophy</span>
            </h2>
          </div>

          {/* Philosophy Statement */}
          <div className="card bg-background-elevated/50 backdrop-blur-sm border-2 border-primary/20">
            <div className="space-y-6">
              <p className="text-lg text-text-secondary leading-relaxed">
                At EagleEye Cyber Technologies, we believe that cybersecurity is not a product—it's a continuous
                practice. Our approach is built on three foundational principles:
              </p>

              <div className="grid md:grid-cols-3 gap-8 pt-6">
                {/* Principle 1 */}
                <div>
                  <div className="text-3xl font-bold text-primary mb-3">01</div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">Proactive Defense</h3>
                  <p className="text-text-tertiary">
                    Assume compromise. Detect threats before they escalate. Continuous monitoring
                    and threat intelligence keep you ahead of adversaries.
                  </p>
                </div>

                {/* Principle 2 */}
                <div>
                  <div className="text-3xl font-bold text-primary mb-3">02</div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">Zero Trust Model</h3>
                  <p className="text-text-tertiary">
                    Never trust, always verify. Every user, device, and application must prove
                    legitimacy at every access point across your infrastructure.
                  </p>
                </div>

                {/* Principle 3 */}
                <div>
                  <div className="text-3xl font-bold text-primary mb-3">03</div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">Compliance as Foundation</h3>
                  <p className="text-text-tertiary">
                    Security frameworks aren't checkboxes—they're operational discipline. We
                    integrate NIST, FedRAMP, and ISO standards into every solution.
                  </p>
                </div>
              </div>

              {/* Framework Badges */}
              <div className="pt-8 border-t border-border">
                <div className="flex flex-wrap justify-center gap-4">
                  {['NIST 800-53', 'Zero Trust', 'FedRAMP', 'ISO 27001', 'CMMC', 'RMF'].map((framework) => (
                    <div
                      key={framework}
                      className="px-4 py-2 bg-background-primary border border-primary/30 rounded-lg text-sm text-primary font-semibold"
                    >
                      {framework}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <a
              href="/about/mission"
              className="inline-flex items-center text-primary hover:text-primary-bright font-semibold transition-colors group"
            >
              <span>Learn About Our Approach</span>
              <svg
                className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
