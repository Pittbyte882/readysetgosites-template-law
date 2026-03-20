'use client'

import * as React from 'react'
import Link from 'next/link'
import { Linkedin, Facebook, Phone, Mail, MapPin } from 'lucide-react'
import { siteConfig } from '@/config/site'

const footerLinks = {
  'Practice Areas': [
    { name: 'Corporate Law', href: '#practice-areas' },
    { name: 'Family Law', href: '#practice-areas' },
    { name: 'Estate Planning', href: '#practice-areas' },
    { name: 'Litigation', href: '#practice-areas' },
    { name: 'Employment Law', href: '#practice-areas' },
    { name: 'Real Estate', href: '#practice-areas' },
  ],
  'The Firm': [
    { name: 'About Us', href: '#' },
    { name: 'Our Team', href: '#attorneys' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Careers', href: '#' },
    { name: 'News & Insights', href: '#' },
  ],
  'Resources': [
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'Client Portal', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">

          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-tight">
                Sterling
              </span>
              <span className="font-serif text-2xl font-light tracking-wider ml-2">
                Law Group
              </span>
            </Link>
            <p className="mt-6 text-background/70 leading-relaxed max-w-sm text-sm">
              Providing distinguished legal representation with a legacy of excellence
              since 1987. Committed to achieving exceptional outcomes for our clients.
            </p>

            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                <Phone className="size-4 text-accent flex-shrink-0" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                <Mail className="size-4 text-accent flex-shrink-0" />
                {siteConfig.email}
              </a>
              <div className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="size-4 text-accent flex-shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="p-2 bg-background/10 hover:bg-background/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-background/10 hover:bg-background/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="size-5" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-serif text-sm font-medium tracking-wide uppercase mb-6">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-background/70 hover:text-background text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Gold divider */}
        <div
          className="h-px w-full"
          style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
        />

        {/* Bottom Bar */}
        <div className="py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-background/50 text-xs text-center">
              Attorney advertising. Prior results do not guarantee a similar outcome.
            </p>
            <p className="text-background/50 text-xs">
              Template by{" "}
              <a
                href="https://readysetgosites.com"
                className="hover:text-background transition-colors"
                style={{ color: "var(--accent)" }}
              >
                ReadySetGoSites
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}