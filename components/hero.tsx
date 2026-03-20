'use client'

import * as React from 'react'
import { siteConfig } from "@/config/site"
import { ArrowDown, Scale, Shield, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: `url('${siteConfig.images.hero}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: "linear-gradient(135deg, rgba(15,31,61,0.92) 0%, rgba(15,31,61,0.75) 50%, rgba(0,0,0,0.6) 100%)" }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">

          {/* Decorative line — pulls established + locations from config */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-white/40" />
            <span className="text-white/70 text-sm tracking-[0.3em] uppercase">
              Established {siteConfig.established} · {siteConfig.locations}
            </span>
            <div className="h-px w-12 bg-white/40" />
          </div>

          {/* Main heading — pulls firm name from config */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white mb-6 tracking-tight text-balance">
            Distinguished Legal
            <br />
            <span className="font-light italic">Representation</span>
          </h1>

          {/* Subheading — pulls firm name from config */}
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-white/80 mb-10 leading-relaxed font-light">
            With decades of experience and an unwavering commitment to excellence,{" "}
            {siteConfig.name} provides sophisticated counsel for complex legal matters.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 py-6 tracking-wide"
            >
              Schedule Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white bg-white/5 hover:bg-white/10 hover:text-white text-base px-8 py-6 tracking-wide"
            >
              Our Practice Areas
            </Button>
          </div>

          {/* Trust indicators — all pulled from config stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm">
                <Scale className="size-6 text-white" />
              </div>
              <span className="text-white/90 text-sm font-semibold tracking-wide">
                {siteConfig.stats.recovered}
              </span>
              <span className="text-white/60 text-xs tracking-wide uppercase">
                {siteConfig.stats.recoveredLabel}
              </span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm">
                <Shield className="size-6 text-white" />
              </div>
              <span className="text-white/90 text-sm font-semibold tracking-wide">
                {siteConfig.stats.years}
              </span>
              <span className="text-white/60 text-xs tracking-wide uppercase">
                {siteConfig.stats.yearsLabel}
              </span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm">
                <Award className="size-6 text-white" />
              </div>
              <span className="text-white/90 text-sm font-semibold tracking-wide">
                {siteConfig.stats.successRate}
              </span>
              <span className="text-white/60 text-xs tracking-wide uppercase">
                {siteConfig.stats.successRateLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="size-6 text-white/60" />
        </div>
      </div>
    </section>
  )
}