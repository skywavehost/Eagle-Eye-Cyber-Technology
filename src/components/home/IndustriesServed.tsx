import Link from 'next/link'

const industries = [
  {
    title: 'Government',
    description: 'Federal, state, and local agencies',
    href: '/industries/government',
    challenges: ['FedRAMP', 'FISMA', 'Continuous Monitoring'],
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    title: 'Enterprise',
    description: 'Fortune 500 and global corporations',
    href: '/industries/enterprise',
    challenges: ['Zero Trust', 'Cloud Security', 'Data Protection'],
    gradient: 'from-cyan-600 to-teal-600',
  },
  {
    title: 'Financial Services',
    description: 'Banking, fintech, and investment firms',
    href: '/industries/financial-services',
    challenges: ['PCI DSS', 'SOX', 'Fraud Prevention'],
    gradient: 'from-teal-600 to-green-600',
  },
  {
    title: 'Higher Education',
    description: 'Universities and research institutions',
    href: '/industries/education',
    challenges: ['FERPA', 'Research Security', 'Campus Networks'],
    gradient: 'from-green-600 to-emerald-600',
  },
]

export function IndustriesServed() {
  return (
    <section className="section bg-background-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-4">
            <span className="gradient-text">Industries We Serve</span>
          </h2>
          <p className="text-body-lg max-w-3xl mx-auto">
            Tailored security solutions for the unique challenges of your industry
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.title}
              href={industry.href}
              className="group relative overflow-hidden rounded-xl border border-border hover:border-primary transition-all duration-300"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${industry.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />

              {/* Content */}
              <div className="relative p-8">
                <h3 className="text-2xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                  {industry.title}
                </h3>
                <p className="text-text-secondary mb-6">
                  {industry.description}
                </p>

                {/* Key Challenges */}
                <div className="space-y-2">
                  {industry.challenges.map((challenge) => (
                    <div
                      key={challenge}
                      className="flex items-center space-x-2 text-sm text-text-tertiary"
                    >
                      <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{challenge}</span>
                    </div>
                  ))}
                </div>

                {/* Arrow Icon */}
                <div className="mt-6 flex items-center text-primary group-hover:translate-x-2 transition-transform">
                  <span className="text-sm font-semibold">Learn More</span>
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
