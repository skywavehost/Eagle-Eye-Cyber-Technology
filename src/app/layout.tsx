import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'EagleEye Cyber Technologies | Enterprise Cybersecurity Solutions',
  description: 'Government-grade cybersecurity solutions for critical infrastructure. Zero Trust architecture, compliance expertise, and continuous protection for enterprises and federal agencies.',
  keywords: ['cybersecurity', 'enterprise security', 'government security', 'zero trust', 'compliance', 'NIST', 'FedRAMP'],
  authors: [{ name: 'EagleEye Cyber Technologies, LLC' }],
  openGraph: {
    title: 'EagleEye Cyber Technologies | Enterprise Cybersecurity Solutions',
    description: 'Government-grade cybersecurity solutions for critical infrastructure',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-background-primary text-text-primary`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
