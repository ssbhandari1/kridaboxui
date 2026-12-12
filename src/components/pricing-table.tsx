'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface PlanFeatures {
  title: string
  monthlyPrice: number
  prepaidPrice: number
  months: number
  discountPercent: number
  description: string
  isRecommended: boolean
  features: string[]
}

const plans: PlanFeatures[] = [
  {
    title: 'Starter',
    monthlyPrice: 49,
    prepaidPrice: 147,
    months: 3,
    discountPercent: 0,
    description: 'Perfect for first-time trials',
    isRecommended: false,
    features: [
      'Monthly curated box',
      '1 Hero Toy',
      '1 Activity Card',
      '1 Parent Guide',
      'Pause or cancel anytime',
      'Email support'
    ]
  },
  {
    title: 'Growth',
    monthlyPrice: 49,
    prepaidPrice: 279,
    months: 6,
    discountPercent: 5,
    description: 'Habit building + 1 extra game',
    isRecommended: false,
    features: [
      'Everything in Starter',
      '1 bonus game per box',
      'Monthly curated box',
      '1 Hero Toy',
      '1 Activity Card',
      '1 Parent Guide',
      'Pause or cancel anytime',
      'Priority email support'
    ]
  },
  {
    title: 'Momentum',
    monthlyPrice: 49,
    prepaidPrice: 408,
    months: 9,
    discountPercent: 8,
    description: 'Strong retention + 2 bonus activities',
    isRecommended: false,
    features: [
      'Everything in Growth',
      '2 bonus activities per box',
      'Monthly curated box',
      '1 Hero Toy',
      '1 Activity Card',
      '1 Parent Guide',
      'Pause or cancel anytime',
      'Priority support'
    ]
  },
  {
    title: 'Annual',
    monthlyPrice: 49,
    prepaidPrice: 517,
    months: 12,
    discountPercent: 12,
    description: 'Best value for committed parents',
    isRecommended: true,
    features: [
      'Everything in Momentum',
      'Birthday gift box included',
      'Free shipping (all orders)',
      '2 bonus activities per box',
      'Monthly curated box',
      '1 Hero Toy',
      '1 Activity Card',
      '1 Parent Guide',
      'VIP support access',
      'Pause or cancel anytime'
    ]
  }
]

export function PricingTable() {
  const [billingMode, setBillingMode] = useState<'monthly' | 'prepaid'>('prepaid')

  return (
    <section className="py-20 sm:py-24 md:py-32 px-4 bg-gradient-to-b from-background/50 to-secondary/5">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Choose the plan that fits your family. All plans include our full safety guarantee and can be paused or cancelled anytime.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setBillingMode('monthly')}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                billingMode === 'monthly'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingMode('prepaid')}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                billingMode === 'prepaid'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Pre-Paid (Save More)
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan) => {
            const displayPrice = billingMode === 'monthly' ? plan.monthlyPrice : Math.round(plan.prepaidPrice / plan.months)
            const totalPrice = billingMode === 'monthly' ? plan.monthlyPrice * plan.months : plan.prepaidPrice

            return (
              <Card
                key={plan.title}
                className={`relative overflow-hidden transition-all duration-300 ${
                  plan.isRecommended
                    ? 'border-2 border-primary shadow-2xl scale-105 md:scale-110'
                    : 'border-2 border-border hover:border-primary/30'
                }`}
              >
                {plan.isRecommended && (
                  <div className="absolute top-0 left-0 right-0 bg-primary/10 border-b-2 border-primary px-4 py-2">
                    <Badge className="bg-primary text-primary-foreground">Best Value</Badge>
                  </div>
                )}

                <div className={`p-8 flex flex-col h-full ${plan.isRecommended ? 'pt-16' : ''}`}>
                  {/* Plan name */}
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-primary">₹{displayPrice}</span>
                      <span className="text-muted-foreground">/ month</span>
                    </div>
                    {billingMode === 'prepaid' && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Total: ₹{totalPrice} for {plan.months} months
                      </p>
                    )}
                    {plan.discountPercent > 0 && (
                      <div className="mt-3 inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
                        Save {plan.discountPercent}%
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={`w-full mb-8 rounded-xl font-semibold transition-all duration-300 ${
                      plan.isRecommended
                        ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                        : 'bg-foreground/10 hover:bg-foreground/20 text-foreground'
                    }`}
                  >
                    Select Plan
                  </Button>

                  {/* Features list */}
                  <div className="space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Trust signals */}
                  <div className="mt-auto pt-6 border-t border-border">
                    <p className="text-xs text-muted-foreground text-center">
                      ✓ Cancel or pause anytime<br />
                      ✓ Safety approved materials
                    </p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* FAQ note */}
        <div className="text-center p-6 rounded-2xl bg-muted/30 border border-border">
          <p className="text-muted-foreground">
            Questions about our plans? <span className="font-semibold text-foreground">Contact our parent advisors</span> for personalized recommendations.
          </p>
        </div>
      </div>
    </section>
  )
}
