'use client'

import * as React from 'react'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const testimonials = [
  {
    quote: "Sterling Law Group transformed what seemed like an impossible situation into a favorable outcome. Their strategic approach and attention to detail were nothing short of extraordinary.",
    author: 'Robert Hartley',
    title: 'CEO, Hartley Industries',
    case: 'Corporate Acquisition',
    rating: 5,
  },
  {
    quote: "During the most difficult time in my life, the attorneys at Sterling provided not just legal expertise, but genuine compassion. They guided me through my divorce with dignity and achieved results beyond my expectations.",
    author: 'Margaret Chen',
    title: 'Private Client',
    case: 'Family Law Matter',
    rating: 5,
  },
  {
    quote: "The estate planning team at Sterling helped us create a comprehensive strategy that will protect our family for generations. Their knowledge and professionalism are unmatched.",
    author: 'William & Sarah Thompson',
    title: 'Business Owners',
    case: 'Estate Planning',
    rating: 5,
  },
  {
    quote: "When we faced a complex commercial litigation that threatened our company, Sterling Law Group assembled a brilliant team that fought for us every step of the way. The outcome exceeded all expectations.",
    author: 'David Morrison',
    title: 'Founder, Morrison Tech',
    case: 'Commercial Litigation',
    rating: 5,
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = React.useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentIndex]

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-sm tracking-[0.2em] uppercase font-medium">
            Client Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mt-4 mb-6 text-balance">
            What Our Clients Say
          </h2>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card border border-border p-8 sm:p-12 lg:p-16">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 sm:top-8 sm:left-8">
              <Quote className="size-10 sm:size-14 text-accent/20" />
            </div>

            {/* Rating */}
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="size-5 fill-accent text-accent" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="relative">
              <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-foreground text-center leading-relaxed mb-8 italic">
                &ldquo;{current.quote}&rdquo;
              </p>
            </blockquote>

            {/* Author */}
            <div className="text-center">
              <div className="w-16 h-px bg-accent mx-auto mb-6" />
              <cite className="not-italic">
                <p className="font-medium text-foreground text-lg">
                  {current.author}
                </p>
                <p className="text-muted-foreground text-sm">
                  {current.title}
                </p>
                <p className="text-accent text-xs mt-2 tracking-wide uppercase">
                  {current.case}
                </p>
              </cite>
            </div>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-10">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="border-border hover:border-accent hover:text-accent"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="size-5" />
              </Button>
              
              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={cn(
                      "size-2 rounded-full transition-all duration-300",
                      i === currentIndex 
                        ? "bg-accent w-6" 
                        : "bg-border hover:bg-accent/50"
                    )}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="border-border hover:border-accent hover:text-accent"
                aria-label="Next testimonial"
              >
                <ChevronRight className="size-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Testimonial Grid Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {testimonials.filter((_, i) => i !== currentIndex).slice(0, 3).map((testimonial, index) => (
            <button
              key={testimonial.author}
              onClick={() => setCurrentIndex(testimonials.indexOf(testimonial))}
              className="text-left p-6 bg-card/50 border border-border hover:border-accent/30 hover:bg-card transition-all duration-300"
            >
              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4 italic">
                &ldquo;{testimonial.quote.slice(0, 100)}...&rdquo;
              </p>
              <p className="text-foreground text-sm font-medium">{testimonial.author}</p>
              <p className="text-accent text-xs">{testimonial.case}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}