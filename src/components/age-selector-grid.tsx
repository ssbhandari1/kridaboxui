'use client'

import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useState } from 'react'

interface AgeCard {
  id: string
  ageRange: string
  categoryName: string
  coreGoal: string
  imagePath: string 
  icon: string
}

const ageCards: AgeCard[] = [
  {
    id: 'nanha-prarambh',
    ageRange: '0-2',
    categoryName: 'Nanha Prarambh',
    coreGoal: 'Sensory + Grip',
    icon: '👶',
    imagePath: '/child0_2.webp' // Ensure these exist in your public folder
  },
  {
    id: 'curious-cubs',
    ageRange: '2-4',
    categoryName: 'Curious Cubs',
    coreGoal: 'Language + Hand-eye',
    icon: '🐻',
    imagePath: '/child2_4.webp'
  },
  {
    id: 'brain-builders',
    ageRange: '4-6',
    categoryName: 'Brain Builders',
    coreGoal: 'Focus + Logic',
    icon: '🧠',
    imagePath: '/child4_6.jpg'
  },
  {
    id: 'logic-explorers',
    ageRange: '6-8',
    categoryName: 'Logic Explorers',
    coreGoal: 'Reasoning + Planning',
    icon: '🔍',
    imagePath: '/child6_8.jpg'
  },
  {
    id: 'think-masters',
    ageRange: '8-10',
    categoryName: 'Think Masters',
    coreGoal: 'Problem Solving',
    icon: '💡',
    imagePath: '/child8_10.jpg'
  },
  {
    id: 'young-innovators',
    ageRange: '10-12',
    categoryName: 'Young Innovators',
    coreGoal: 'Independence + Innovation',
    icon: '🚀',
    imagePath: '/child10_12.jpg'
  },
  {
    id: 'future-creators',
    ageRange: '12-14',
    categoryName: 'Future Creators',
    coreGoal: 'Self-expression + Systems',
    icon: '⭐',
    imagePath: '/child12_14.jpg'
  }
]

export function AgeSelectorGrid() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section className="py-20 sm:py-24 md:py-32 px-4 bg-gradient-to-b from-background to-background/50">
    <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
            Choose Your Child's Perfect Box
          </h2>
          <p className="text-lg text-slate-600">
            Each age band is carefully curated with developmental milestones in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ageCards.map((card) => (
            <Card
              key={card.id}
              onMouseEnter={() => setHoveredId(card.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative h-[400px] overflow-hidden cursor-pointer transition-all duration-500 border-none group shadow-lg rounded-3xl"
            >
              {/* Background Image Layer */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${card.imagePath})` }}
              />

              {/* Gradient Overlay Layer (Makes text readable) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Content Layer */}
              <div className="relative p-8 flex flex-col h-full justify-end text-white">
                <div className="mb-2">
                   <span className="text-4xl">{card.icon}</span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white mb-1">
                    Age {card.ageRange}
                  </p>
                  <h3 className="text-2xl font-bold mb-2 leading-tight">
                    {card.categoryName}
                  </h3>
                  <p className="text-sm text-gray-200 line-clamp-2">
                    {card.coreGoal}
                  </p>
                </div>

                {/* Animated Button Section */}
                <div
                  className={`mt-6 overflow-hidden transition-all duration-700 ease-in-out transform ${
                    hoveredId === card.id ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <Button
                    className="w-full bg-white text-black hover:bg-orange-500 hover:text-white rounded-xl flex items-center justify-center gap-2 border-none"
                  >
                    Explore Box <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
                
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
