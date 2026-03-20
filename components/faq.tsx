'use client'

import * as React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'What should I expect during my initial consultation?',
    answer: 'Your initial consultation is a confidential meeting where we discuss your legal matter in detail. We will review the facts of your case, explain your legal options, outline potential strategies, and provide a clear understanding of the process ahead. This meeting typically lasts 45-60 minutes and helps us determine how we can best serve your needs.',
  },
  {
    question: 'How does your billing structure work?',
    answer: 'We offer flexible billing arrangements tailored to each client\'s situation. Depending on your case type, we may work on an hourly basis, flat fee, or contingency fee. During your consultation, we will discuss all fee structures transparently, provide written fee agreements, and ensure you understand all costs before we proceed.',
  },
  {
    question: 'How long will my case take to resolve?',
    answer: 'The timeline varies significantly depending on the nature and complexity of your legal matter. Simple transactions may be completed in weeks, while complex litigation could take months or years. During your consultation, we will provide a realistic timeline estimate based on our experience with similar cases and keep you informed of progress throughout.',
  },
  {
    question: 'Will my case go to trial?',
    answer: 'While we prepare every case as if it will go to trial, the majority of legal matters are resolved through negotiation, mediation, or settlement. Our attorneys are skilled negotiators who often achieve favorable outcomes without the need for trial. However, if trial becomes necessary, we have extensive courtroom experience and will advocate vigorously on your behalf.',
  },
  {
    question: 'How will you keep me informed about my case?',
    answer: 'Communication is a cornerstone of our practice. You will have direct access to your attorney and receive regular updates on case developments. We respond to client communications within 24 hours and schedule periodic review meetings to discuss strategy and progress. Our client portal also provides 24/7 access to your case documents.',
  },
  {
    question: 'Do you handle cases outside your primary practice areas?',
    answer: 'Our firm focuses on our core practice areas to ensure exceptional expertise and outcomes. However, we maintain relationships with trusted colleagues across various legal specialties. If your matter falls outside our areas of focus, we will provide a referral to an attorney who can best serve your needs.',
  },
  {
    question: 'What sets Sterling Law Group apart from other firms?',
    answer: 'Our distinction lies in our combination of sophisticated legal expertise, personalized service, and genuine commitment to client outcomes. We limit our caseload to ensure each client receives dedicated attention from experienced attorneys. Our track record of success, ethical standards, and client relationships spanning decades speak to the quality of our representation.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent text-sm tracking-[0.2em] uppercase font-medium">
            Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mt-4 mb-6 text-balance">
            Frequently Asked
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg leading-relaxed">
            Find answers to common questions about working with Sterling Law Group. 
            For specific inquiries, please contact us directly.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border bg-card px-6 data-[state=open]:border-accent/30 transition-colors duration-300"
            >
              <AccordionTrigger className="text-left font-serif text-lg hover:text-accent hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Have a question not answered here?
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center text-accent hover:underline underline-offset-4 font-medium"
          >
            Contact us for a confidential consultation →
          </a>
        </div>
      </div>
    </section>
  )
}
