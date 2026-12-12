'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/5 px-4 py-20 sm:py-24 md:py-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-8">
          <span className="text-xs font-semibold text-secondary-foreground">🎁 Welcome to KridaBox</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
          Screen-Free Development Through <span className="text-primary">Meaningful Play</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-balance leading-relaxed">
          Curated monthly toy boxes designed specifically for each developmental stage. 1 Hero Toy + 1 Activity + 1 Parent Guide—everything your child needs to thrive.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-2xl border-2 border-accent text-accent hover:bg-accent/5"
          >
            Learn More
          </Button>
        </div>

        {/* Trust signals */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mt-16">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">100K+</p>
            <p className="text-sm text-muted-foreground">Happy Families</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-secondary">50+</p>
            <p className="text-sm text-muted-foreground">Toys Curated</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">99%</p>
            <p className="text-sm text-muted-foreground">Approved Safe</p>
          </div>
        </div>
      </div>
    </section>
  )
}
