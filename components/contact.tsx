'use client'

import * as React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Office Address',
    value: '100 Financial Plaza, Suite 2400\nNew York, NY 10005',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '(212) 555-0198',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'inquiries@sterlinglaw.com',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Monday - Friday: 8:30 AM - 6:00 PM\nSaturday: By appointment',
  },
]

const practiceAreas = [
  'Corporate Law',
  'Family Law',
  'Estate Planning',
  'Litigation',
  'Employment Law',
  'Real Estate',
  'Other',
]

export function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    alert('Thank you for your inquiry. We will contact you within 24 hours.')
  }

  return (
    <section id="contact" className="py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-sm tracking-[0.2em] uppercase font-medium">
            Get in Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mt-4 mb-6 text-balance">
            Schedule a Consultation
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg leading-relaxed">
            Take the first step toward resolving your legal matter. 
            Contact us today for a confidential consultation with one of our experienced attorneys.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-card border border-border p-8">
              <h3 className="font-serif text-xl font-medium text-foreground mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <div className="shrink-0 p-2 bg-accent/10">
                      <item.icon className="size-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        {item.label}
                      </p>
                      <p className="text-foreground whitespace-pre-line text-sm">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div 
              className="h-64 bg-muted border border-border flex items-center justify-center"
              aria-label="Office location map"
            >
              <div className="text-center text-muted-foreground">
                <MapPin className="size-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Interactive Map</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-card border border-border p-8">
              <h3 className="font-serif text-xl font-medium text-foreground mb-6">
                Request a Consultation
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm">First Name *</Label>
                  <Input 
                    id="firstName" 
                    required 
                    className="bg-background border-border focus:border-accent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm">Last Name *</Label>
                  <Input 
                    id="lastName" 
                    required 
                    className="bg-background border-border focus:border-accent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm">Email Address *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    required 
                    className="bg-background border-border focus:border-accent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm">Phone Number</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    className="bg-background border-border focus:border-accent"
                  />
                </div>
              </div>

              <div className="space-y-2 mt-6">
                <Label htmlFor="practiceArea" className="text-sm">Practice Area of Interest *</Label>
                <Select required>
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue placeholder="Select a practice area" />
                  </SelectTrigger>
                  <SelectContent>
                    {practiceAreas.map((area) => (
                      <SelectItem key={area} value={area.toLowerCase().replace(' ', '-')}>
                        {area}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 mt-6">
                <Label htmlFor="message" className="text-sm">Brief Description of Your Matter *</Label>
                <Textarea 
                  id="message" 
                  required 
                  rows={5}
                  placeholder="Please provide a brief overview of your legal matter. All communications are confidential."
                  className="bg-background border-border focus:border-accent resize-none"
                />
              </div>

              <div className="mt-8">
                <Button 
                  type="submit" 
                  className="w-full sm:w-auto px-8 py-6 text-base"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Request Consultation'}
                </Button>
              </div>

              <p className="mt-6 text-xs text-muted-foreground">
                By submitting this form, you agree to our privacy policy. 
                All consultations are confidential and protected by attorney-client privilege.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
