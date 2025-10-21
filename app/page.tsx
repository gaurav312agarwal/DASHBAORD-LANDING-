"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Activity } from "lucide-react"
import { DashboardCard } from "@/components/dashboard-card"
import { ContactForm } from "@/components/contact-form"

export default function HomePage() {
  const p2pHref = "https://procurement-omega-one.vercel.app/"
  const cfoHref = "https://finance-swart-kappa.vercel.app/"
  const seoHref = "https://seo-five-inky.vercel.app/"

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-3" aria-label="Epitome Minds">
              <img src="/images/epitome-minds-logo.png" alt="Epitome Minds logo" className="h-8 md:h-10 w-auto" />
            </a>
            <div className="hidden md:flex items-center gap-8">
              <a href="#dashboards-catalog" className="text-muted-foreground hover:text-foreground transition-colors">
                Dashboards
              </a>
              <a href="#solutions" className="text-muted-foreground hover:text-foreground transition-colors">
                Solutions
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
              <Button variant="outline" asChild>
                <a href="#contact">Request Demo</a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative">
        <img
          src="/images/hero-banner.jpg"
          alt=""
          className="absolute inset-0 -z-10 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background-image:repeating-linear-gradient(0deg,transparent,transparent_24px,rgba(255,255,255,0.04)_25px)]"
        />
        <div className="container mx-auto px-4 pt-24 pb-16">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>Real-time Analytics & Intelligence</span>
            </div>
            <div className="relative inline-block px-3 py-2 md:px-6 md:py-3 rounded-2xl">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 rounded-2xl bg-black/30 ring-1 ring-white/10 backdrop-blur-sm"
              />
              <h1 className="text-5xl md:text-7xl font-bold text-balance">
                <span className="bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent">
                  Transform Data Into Strategic Decisions
                </span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Powerful dashboards and analytics solutions that bring clarity to complex data. Visualize, analyze, and
              act on insights in real-time.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Button size="lg" className="gap-2" asChild>
                <a href="#dashboards-catalog">Explore Dashboards</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Schedule Demo</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Dashboards Section */}
      <section id="dashboards-catalog" className="container mx-auto px-4 py-16">
        {/* Subtle animated divider to add a tasteful live element */}
        <div
          aria-hidden
          className="h-px w-full bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-cyan-500/0 animate-pulse mb-8"
        />
        <div className="text-center space-y-4 mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">Industry-Focused Dashboards</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore tailored dashboards inspired by enterprise-grade layouts — ready to adapt to your data and
            workflows.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardCard
            title="Procurement Dashboard"
            description="Track spend, supplier performance, PO cycle times, and category savings."
            imageSrc="/images/dashboards/procurement.jpg"
            href={p2pHref}
          />
          <DashboardCard
            title="CFO Dashboard"
            description="Monitor revenue, margin, cash flow and financial health at a glance."
            imageSrc="/images/dashboards/cfo.jpg"
            href={cfoHref}
          />
          <DashboardCard
            title="SEO Agency Dashboard"
            description="See traffic, rankings, CTR, and conversions across campaigns and channels."
            imageSrc="/images/dashboards/seo-agency.jpg"
            href={seoHref}
          />
          <DashboardCard
            title="Pharma Dashboard"
            description="Visualize trials, safety signals, quality metrics and supply resilience."
            imageSrc="/images/dashboards/pharma.jpg"
            comingSoon
          />
          <DashboardCard
            title="Executive KPI Dashboard"
            description="Company-wide KPIs, strategic initiatives, and outcomes in one view."
            imageSrc="/images/dashboards/executive.jpg"
            comingSoon
          />
        </div>
      </section>

      {/* Video Sections */}
      <section id="solutions" className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Source-to-Pay & Application Development
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              We modernize S2P and build scalable apps that streamline approvals, insights, and operations—fast.
            </p>
            <ul className="text-muted-foreground grid gap-2">
              <li>• Transparent delivery backed by 17+ years of S2P expertise</li>
              <li>• Clean dashboards, automated checks, and reliable data flows</li>
              <li>• Built for speed, security, and measurable business outcomes</li>
            </ul>
          </div>

          {/* Official Epitome Minds video (YouTube) */}
          <div className="w-full rounded-lg overflow-hidden border border-border/40 bg-black/40">
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/njMTEUY8xxY?rel=0&modestbranding=1&playsinline=1"
                title="Epitome Minds — Source To Pay: Digital Transformation & Managed Services"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mt-32">
          {/* Same video again */}
          <div className="w-full rounded-lg overflow-hidden border border-border/40 bg-black/40 order-2 md:order-1">
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/bcYEXQCf7ZI?rel=0&modestbranding=1&playsinline=1"
                title="Epitome Minds — Source To Pay: Digital Transformation & Managed Services"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>

          {/* OCRIWA concise content */}
          <div className="space-y-5 order-1 md:order-2">
            <h3 className="text-2xl md:text-3xl font-bold">OCRIWA — Powered by Epitome Minds</h3>
            <p className="text-muted-foreground">AI-powered tools to supercharge invoicing and workflow automation.</p>
            <ul className="text-muted-foreground grid gap-2">
              <li>• AI/ML document classification for smart processing</li>
              <li>• Bank validation + ITGC/SOX compliance checks</li>
              <li>• Duplicate-check using 4+ parameters to stop overpayments</li>
              <li>• Real-time approvals with ML-driven vendor mapping</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-24">
        <Card className="p-12 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-purple-500/10 border-border/50 backdrop-blur">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
              Ready to Transform Your Data?
            </h2>
            <p className="text-lg text-muted-foreground text-balance">
              Join hundreds of companies using Epitome Minds to gain competitive advantage through better analytics.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap pt-4">
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Contact Sales</a>
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Let’s talk</h2>
            <p className="text-muted-foreground">
              Share your goals and we’ll show you how Epitome Minds can help. Your inquiry will be sent to{" "}
              info@epitomeminds.com.
            </p>
            <ContactForm />
          </div>
          <aside className="space-y-4">
            <div className="rounded-lg border border-border/40 bg-card/40 p-5">
              <h3 className="font-semibold mb-2">Contact</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>
                  <span className="text-foreground">Email:</span>{" "}
                  <a className="underline underline-offset-4" href="mailto:info@epitomeminds.com">
                    info@epitomeminds.com
                  </a>
                </li>
                <li className="pt-2">
                  <span className="text-foreground">India HQ:</span>
                  <br />
                  +91 99111 56116
                  <br />
                  Level 5, Green Boulevard, Block C, Sector 62, Noida - 201309
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/30 backdrop-blur">
        <div className="container mx-auto px-4 py-12">
          <div className="pt-8 text-center text-muted-foreground">
            <p>
              &copy; 2025 Epitome Minds. All rights reserved. •{" "}
              <a href="mailto:info@epitomeminds.com" className="underline underline-offset-4">
                info@epitomeminds.com
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
