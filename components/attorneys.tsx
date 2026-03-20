'use client'

import * as React from 'react'
import { siteConfig } from "@/config/site"
import { Linkedin, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const attorneys = [
  {
    name: "Richard Sterling",
    image: siteConfig.images.attorneys.richard,
    title: "Founding Partner",
    specialty: "Corporate Law & M&A",
    bio: "Richard founded Sterling Law Group in 1988 after serving as General Counsel at a Fortune 100 company. With over 35 years of experience, he has led some of the most complex corporate transactions in the firm's history.",
    education: "J.D., Harvard Law School · B.A., Yale University",
  },
  {
    name: "Margaret Holloway",
    image: siteConfig.images.attorneys.margaret,
    title: "Senior Partner",
    specialty: "Litigation & Trial Practice",
    bio: "Margaret is one of the firm's most accomplished trial attorneys, having secured over $1.2 billion in verdicts and settlements for her clients. She is consistently recognized as one of the top litigators in the country.",
    education: "J.D., Columbia Law School · B.S., Georgetown University",
  },
  {
    name: "James Caldwell",
    image: siteConfig.images.attorneys.james,
    title: "Partner",
    specialty: "Real Estate & Development",
    bio: "James has dedicated his career to real estate law, representing developers, investors, and financial institutions in transactions totaling over $8 billion. He is a trusted advisor to New York's most prominent real estate families.",
    education: "J.D., NYU School of Law · B.A., Cornell University",
  },
  {
    name: "Elena Vasquez",
    image: siteConfig.images.attorneys.elena,
    title: "Partner",
    specialty: "Employment & Labor Law",
    bio: "Elena is a fierce advocate for workplace justice, representing both individuals and companies in high-stakes employment matters. She has argued before the EEOC and federal courts throughout the country.",
    education: "J.D., Stanford Law School · B.A., University of California, Berkeley",
  },
]

export function Attorneys() {
  return (
    <section id="attorneys" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-sm tracking-[0.2em] uppercase font-medium">
            Our Team
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mt-4 mb-6 text-balance">
            Distinguished Attorneys
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg leading-relaxed">
            Our team combines decades of experience with a passion for advocacy, 
            delivering sophisticated legal solutions tailored to each client&apos;s unique needs.
          </p>
        </div>

        {/* Attorneys Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {attorneys.map((attorney, index) => (
            <AttorneyCard key={attorney.name} attorney={attorney} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AttorneyCard({ 
  attorney, 
  index 
}: { 
  attorney: typeof attorneys[0]
  index: number 
}) {
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <article
      className={cn(
        "group flex flex-col sm:flex-row gap-6 p-6 bg-card border border-border transition-all duration-500",
        "hover:shadow-lg hover:border-accent/30"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative w-full sm:w-40 h-56 sm:h-48 shrink-0 overflow-hidden">
        <div 
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-transform duration-700",
            isHovered && "scale-105"
          )}
          style={{ backgroundImage: `url('${attorney.image}')` }}
        />
        <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/5 transition-colors duration-500" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        <div className="mb-auto">
          <h3 className="font-serif text-xl font-medium text-foreground mb-1">
            {attorney.name}
          </h3>
          <p className="text-accent text-sm font-medium mb-1">
            {attorney.title}
          </p>
          <p className="text-muted-foreground text-xs tracking-wide uppercase mb-4">
            {attorney.specialty}
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {attorney.bio}
          </p>
          <p className="text-xs text-muted-foreground/70 italic">
            {attorney.education}
          </p>
        </div>
        
        {/* Social Links */}
        <div className="flex gap-3 mt-4 pt-4 border-t border-border">
          <a 
            href="#" 
            className="p-2 text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors"
            aria-label={`Email ${attorney.name}`}
          >
            <Mail className="size-4" />
          </a>
          <a 
            href="#" 
            className="p-2 text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors"
            aria-label={`${attorney.name}'s LinkedIn profile`}
          >
            <Linkedin className="size-4" />
          </a>
        </div>
      </div>
    </article>
  )
}
