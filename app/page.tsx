import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { PracticeAreas } from '@/components/practice-areas'
import { Attorneys } from '@/components/attorneys'
import { Testimonials } from '@/components/testimonials'
import { FAQ } from '@/components/faq'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <PracticeAreas />
      <Attorneys />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
