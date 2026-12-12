'use client'

import { Gift, Lightbulb, Users } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function PhilosophySection() {
  return (
    <section className="py-20 sm:py-24 md:py-32 px-4 bg-gradient-to-b from-secondary/5 to-background">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            The KridaBox Philosophy
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We believe in the power of intentional play. Every box is thoughtfully designed with three essential components to support your child&apos;s growth.
          </p>
        </div>

        {/* Three pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Pillar 1 */}
          <Card className="p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl hover:border-primary/40 transition-all duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-6">
              <Gift className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">1 Hero Toy</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A high-quality, durable toy carefully selected for the age band. It&apos;s the centerpiece of play—designed to spark joy and support developmental milestones.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>✓ Safety tested & certified</li>
              <li>✓ Non-toxic materials</li>
              <li>✓ Multi-sensory engagement</li>
            </ul>
          </Card>

          {/* Pillar 2 */}
          <Card className="p-8 border-2 border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent rounded-2xl hover:border-secondary/40 transition-all duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary/20 mb-6">
              <Lightbulb className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">1 Activity Card</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A guided activity that extends the toy&apos;s learning potential. Includes open-ended play ideas that encourage creativity, problem-solving, and hands-on discovery.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>✓ Printable & easy to use</li>
              <li>✓ Low-prep activities</li>
              <li>✓ Developmental alignment</li>
            </ul>
          </Card>

          {/* Pillar 3 */}
          <Card className="p-8 border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl hover:border-accent/40 transition-all duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/20 mb-6">
              <Users className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">1 Parent Guide</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Expert insights from child psychologists and educators. Learn why the toy matters, what to watch for, and how to extend learning at home.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>✓ Age-specific tips</li>
              <li>✓ Growth tracking</li>
              <li>✓ Parenting resources</li>
            </ul>
          </Card>
        </div>

        {/* Why screen-free section */}
        <Card className="p-12 border-2 border-border/30 rounded-2xl bg-gradient-to-r from-foreground/2 to-primary/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Why Screen-Free Play Matters
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Research shows that unstructured, hands-on play builds neural pathways essential for learning, creativity, and emotional regulation. When children engage with physical toys and real-world activities, they develop deeper focus, better problem-solving skills, and stronger social connections.
              </p>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <span className="text-primary font-bold">→</span>
                  <span className="text-muted-foreground"><strong>Improved focus:</strong> Uninterrupted play builds concentration</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary font-bold">→</span>
                  <span className="text-muted-foreground"><strong>Better sleep:</strong> Reduced screen exposure improves sleep quality</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary font-bold">→</span>
                  <span className="text-muted-foreground"><strong>Real-world skills:</strong> Physical play develops motor and social skills</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary font-bold">→</span>
                  <span className="text-muted-foreground"><strong>Creativity boost:</strong> Open-ended play sparks imagination</span>
                </div>
              </div>
            </div>

            {/* Stats section */}
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm font-semibold text-muted-foreground mb-1">Recommended by</p>
                <p className="text-2xl font-bold text-foreground">American Academy of Pediatrics</p>
                <p className="text-xs text-muted-foreground mt-2">For unstructured play as critical to child development</p>
              </div>

              <div className="p-6 rounded-xl bg-secondary/5 border border-secondary/20">
                <p className="text-sm font-semibold text-muted-foreground mb-1">Study finding</p>
                <p className="text-2xl font-bold text-foreground">76% increase</p>
                <p className="text-xs text-muted-foreground mt-2">In creative problem-solving with hands-on play</p>
              </div>

              <div className="p-6 rounded-xl bg-accent/5 border border-accent/20">
                <p className="text-sm font-semibold text-muted-foreground mb-1">Parent feedback</p>
                <p className="text-2xl font-bold text-foreground">94% report</p>
                <p className="text-xs text-muted-foreground mt-2">Improved focus and reduced screen-time tantrums</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Closing CTA */}
        <div className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20">
          <h4 className="text-2xl font-bold text-foreground mb-2">
            Ready to Start Your Child&apos;s Journey?
          </h4>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of parents who are making screen-free play a priority. First box ships within 7 days.
          </p>
          <button className="px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300">
            Get Started
          </button>
        </div>
      </div>
    </section>
  )
}
