import { HeroSection } from '@/components/hero-section'
import { AgeSelectorGrid } from '@/components/age-selector-grid'
import { PricingTable } from '@/components/pricing-table'
import { PhilosophySection } from '@/components/philosophy-section'
import { Button } from '@/components/ui/button'
import { Mail, Phone } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <a href="/" className="flex items-center gap-2 group">
              <Image
                src="/kridaBox.png"
                alt="KridaBox Logo"
                width={40}
                height={40}
                className="transition-transform duration-300 group-hover:scale-105 rounded-full"
                priority
              />
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                KridaBox
              </span>
            </a>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#play" className="text-muted-foreground hover:text-foreground transition-colors">Play Guide</a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            <a href="#philosophy" className="text-muted-foreground hover:text-foreground transition-colors">Philosophy</a>
          </div>
          <Button className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection />

      {/* Age Selector Grid */}
      <section id="play">
        <AgeSelectorGrid />
      </section>

      {/* Pricing Table */}
      <section id="pricing">
        <PricingTable />
      </section>

      {/* Philosophy Section */}
      <section id="philosophy">
        <PhilosophySection />
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border/30 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2">
                <Image
                  src="/kridaBox.png"
                  alt="KridaBox Logo"
                  width={40}
                  height={40}
                  className="transition-transform duration-300 group-hover:scale-105 rounded-full"
                  priority
                />
                <span className="text-2xl font-bold tracking-tight text-slate-900">
                  KridaBox
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Reducing screen time, one meaningful toy at a time.
              </p>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">All Age Groups</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Gift Boxes</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Subscription Plans</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <a href="mailto:hello@kridabox.com" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Mail className="w-4 h-4" />
                  hello@kridabox.com
                </a>
                <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Phone className="w-4 h-4" />
                  1-800-KRIDA-BOX
                </a>
              </div>
            </div>
          </div>

          {/* Bottom footer */}
          <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 KridaBox. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
