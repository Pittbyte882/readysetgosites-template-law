"use client"

import { useState, useEffect } from "react"
import { Menu, X, Scale } from "lucide-react"
import { useTheme } from "@/lib/theme-context"

const navLinks = [
  { href: "#practice-areas", label: "Practice Areas" },
  { href: "#attorneys", label: "Our Attorneys" },
  { href: "#testimonials", label: "Results" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { isDark } = useTheme()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: isScrolled
          ? isDark ? "rgba(12,10,8,0.96)" : "rgba(255,255,255,0.96)"
          : "transparent",
        backdropFilter: isScrolled ? "blur(20px)" : "none",
        borderBottom: isScrolled ? "1px solid var(--border)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <Scale className="w-5 h-5" style={{ color: "var(--gold)" }} />
          <div>
            <p
              className="text-xl font-semibold leading-none tracking-wide"
              style={{
                color: isScrolled ? "var(--foreground)" : "#ffffff",
                fontFamily: "var(--font-serif)",
              }}
            >
              Sterling Law Group
            </p>
            <p
              className="text-xs tracking-[0.2em] uppercase"
              style={{
                color: isScrolled ? "var(--gold)" : "rgba(212,175,55,0.8)",
                fontFamily: "var(--font-sans)",
              }}
            >
              Attorneys at Law
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide transition-all hover:opacity-60"
              style={{
                color: isScrolled ? "var(--foreground)" : "#ffffff",
                fontFamily: "var(--font-sans)",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#contact"
            className="px-6 py-3 text-sm font-semibold tracking-wider uppercase transition-all hover:opacity-90"
            style={{
              background: "var(--gold)",
              color: "#ffffff",
              fontFamily: "var(--font-sans)",
              letterSpacing: "0.1em",
            }}
          >
            Free Consultation
          </a>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          style={{ color: isScrolled ? "var(--foreground)" : "#ffffff" }}
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {isMobileOpen && (
        <div
          className="md:hidden border-t px-6 py-6 space-y-4"
          style={{
            background: isDark ? "rgba(12,10,8,0.98)" : "rgba(255,255,255,0.98)",
            borderColor: "var(--border)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-sm font-medium py-2 tracking-wide"
              style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}
              onClick={() => setIsMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block w-full text-center py-3 text-sm font-semibold uppercase tracking-wider"
            style={{ background: "var(--gold)", color: "#ffffff", fontFamily: "var(--font-sans)" }}
          >
            Free Consultation
          </a>
        </div>
      )}
    </header>
  )
}