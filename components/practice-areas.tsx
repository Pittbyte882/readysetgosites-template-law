'use client'

import * as React from 'react'
import { ArrowRight, Building2, Users, FileText, Scale, Briefcase, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

const practiceAreas = [
  {
    icon: Building2,
    title: 'Corporate Law',
    description: 'Strategic counsel for mergers, acquisitions, and complex business transactions.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: Users,
    title: 'Family Law',
    description: 'Compassionate guidance through divorce, custody, and family legal matters.',
    image: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: FileText,
    title: 'Estate Planning',
    description: 'Protecting your legacy with comprehensive wills, trusts, and estate administration.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: Scale,
    title: 'Litigation',
    description: 'Aggressive representation in civil disputes and commercial litigation.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: Briefcase,
    title: 'Employment Law',
    description: 'Protecting employer and employee rights in workplace legal matters.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: Home,
    title: 'Real Estate',
    description: 'Expert guidance for residential and commercial property transactions.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop',
  },
]

export function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-sm tracking-[0.2em] uppercase font-medium">
            Expertise
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mt-4 mb-6 text-balance">
            Practice Areas
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg leading-relaxed">
            Our attorneys bring decades of combined experience across a comprehensive 
            range of legal disciplines, delivering exceptional results for our clients.
          </p>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {practiceAreas.map((area, index) => (
            <PracticeAreaCard key={area.title} area={area} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PracticeAreaCard({ 
  area, 
  index 
}: { 
  area: typeof practiceAreas[0]
  index: number 
}) {
  const [isHovered, setIsHovered] = React.useState(false)
  const Icon = area.icon

  return (
    <article
      className={cn(
        "group relative overflow-hidden bg-card border border-border transition-all duration-500",
        "hover:shadow-xl hover:border-accent/30",
        index === 0 && "md:col-span-2 lg:col-span-1"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div 
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-transform duration-700",
            isHovered && "scale-110"
          )}
          style={{ backgroundImage: `url('${area.image}')` }}
        />
        <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/30 transition-colors duration-500" />
        
        {/* Icon overlay */}
        <div className="absolute top-4 left-4 p-3 bg-background/90 backdrop-blur-sm">
          <Icon className="size-5 text-accent" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-serif text-xl font-medium text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
          {area.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {area.description}
        </p>
        <a 
          href="#" 
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:gap-3 transition-all duration-300"
        >
          Learn More
          <ArrowRight className="size-4" />
        </a>
      </div>
    </article>
  )
}
