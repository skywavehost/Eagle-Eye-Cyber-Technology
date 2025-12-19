import Link from 'next/link'

const resources = [
  {
    type: 'Blog',
    title: 'Zero Trust Architecture: A Government Agency Implementation Guide',
    date: 'December 15, 2025',
    excerpt: 'Practical steps for implementing Zero Trust in federal environments while maintaining NIST compliance.',
    href: '/resources/blog/zero-trust-implementation-guide',
  },
  {
    type: 'Webinar',
    title: 'RMF Continuous Monitoring: Best Practices for 2025',
    date: 'January 10, 2026',
    excerpt: 'Learn how to build an effective continuous monitoring strategy that satisfies NIST 800-137 requirements.',
    href: '/resources/webinars/rmf-continuous-monitoring',
  },
  {
    type: 'News',
    title: 'EagleEye Achieves ISO 27001 Certification',
    date: 'November 30, 2025',
    excerpt: 'Our commitment to information security management systems earns international recognition.',
    href: '/resources/news/iso-27001-certification',
  },
]

export function ResourcesPreview() {
  return (
    <section className="section bg-background-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-4">
            <span className="gradient-text">Latest Insights</span>
          </h2>
          <p className="text-body-lg max-w-3xl mx-auto">
            Expert guidance on cybersecurity, compliance, and threat intelligence
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((resource) => (
            <Link
              key={resource.title}
              href={resource.href}
              className="card-hover group"
            >
              {/* Type Badge */}
              <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs font-semibold text-primary mb-4">
                {resource.type}
              </div>

              {/* Date */}
              <div className="text-xs text-text-tertiary mb-3">{resource.date}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                {resource.title}
              </h3>

              {/* Excerpt */}
              <p className="text-text-tertiary text-sm leading-relaxed mb-4">
                {resource.excerpt}
              </p>

              {/* Read More */}
              <div className="flex items-center text-primary text-sm font-semibold group-hover:translate-x-2 transition-transform">
                <span>Read More</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/resources" className="btn-primary">
            View All Resources
          </Link>
        </div>
      </div>
    </section>
  )
}
