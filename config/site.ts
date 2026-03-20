export const siteConfig = {

  // ── FIRM IDENTITY ──────────────────────────────────────────
  name: "Sterling Law Group",
  tagline: "Excellence in Legal Representation",
  established: "1988",
  locations: "New York · London · Chicago",

  // ── CONTACT INFO ───────────────────────────────────────────
  phone: "(212) 555-0100",
  email: "consult@sterlinglawgroup.com",
  address: "1 World Trade Center, Suite 8500, New York, NY 10007",
  hours: "Monday – Friday · 8:30 AM – 6:00 PM EST",

  // ── EMAIL ROUTING ──────────────────────────────────────────
  notifyEmail: process.env.NOTIFY_EMAIL!,
  fromEmail: process.env.FROM_EMAIL!,

  // ── THEME ──────────────────────────────────────────────────
  // Options: "prestige" | "minimal" | "modern" | "dark" |
  //          "forest" | "ivory" | "slate" | "burgundy"
  defaultTheme: "prestige",

  // ── STATS (hero section) ───────────────────────────────────
  stats: {
    recovered: "$2.8B+",
    recoveredLabel: "Recovered for Clients",
    years: "35+",
    yearsLabel: "Years of Excellence",
    successRate: "98%",
    successRateLabel: "Success Rate",
  },

  // ── SOCIAL LINKS ───────────────────────────────────────────
  social: {
    linkedin: "https://linkedin.com/company/sterling-law-group",
    facebook: "https://facebook.com/sterlinglawgroup",
    twitter: "",  // leave empty to hide
  },

  // ── ATTORNEYS ──────────────────────────────────────────────
  attorneys: [
    {
      name: "Richard Sterling",
      title: "Founding Partner",
      specialty: "Corporate Law & M&A",
      bio: "Richard founded Sterling Law Group in 1988 after serving as General Counsel at a Fortune 100 company. With over 35 years of experience, he has led some of the most complex corporate transactions in the firm's history.",
      education: "J.D., Harvard Law School · B.A., Yale University",
      admissions: ["New York State Bar", "U.S. Supreme Court", "Second Circuit Court"],
      recognition: ["Best Lawyers in America 2010–2024", "Chambers USA Band 1"],
      linkedin: "https://linkedin.com/in/richard-sterling",
      email: "rsterling@sterlinglawgroup.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
    },
    {
      name: "Margaret Holloway",
      title: "Senior Partner",
      specialty: "Litigation & Trial Practice",
      bio: "Margaret is one of the firm's most accomplished trial attorneys, having secured over $1.2 billion in verdicts and settlements for her clients. She is consistently recognized as one of the top litigators in the country.",
      education: "J.D., Columbia Law School · B.S., Georgetown University",
      admissions: ["New York State Bar", "New Jersey Bar", "Southern District of NY"],
      recognition: ["Super Lawyers Top 100", "National Trial Lawyers Top 40 Under 40"],
      linkedin: "https://linkedin.com/in/margaret-holloway",
      email: "mholloway@sterlinglawgroup.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
    },
    {
      name: "James Caldwell",
      title: "Partner",
      specialty: "Real Estate & Development",
      bio: "James has dedicated his career to real estate law, representing developers, investors, and financial institutions in transactions totaling over $8 billion.",
      education: "J.D., NYU School of Law · B.A., Cornell University",
      admissions: ["New York State Bar", "Connecticut Bar"],
      recognition: ["Real Estate Finance Journal Top Attorney", "Who's Who in Real Estate Law"],
      linkedin: "https://linkedin.com/in/james-caldwell",
      email: "jcaldwell@sterlinglawgroup.com",
      image: "https://images.unsplash.com/photo-1642257834579-eee89ff3e9fd?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=olawale-munna-oXzyPakqsA0-unsplash.jpg",
    },
    {
      name: "Elena Vasquez",
      title: "Partner",
      specialty: "Employment & Labor Law",
      bio: "Elena is a fierce advocate for workplace justice, representing both individuals and companies in high-stakes employment matters.",
      education: "J.D., Stanford Law School · B.A., University of California, Berkeley",
      admissions: ["New York State Bar", "California Bar", "D.C. Bar"],
      recognition: ["Employment Law Alliance Member", "Latinx Lawyers Association Top 25"],
      linkedin: "https://linkedin.com/in/elena-vasquez",
      email: "evasquez@sterlinglawgroup.com",
      image: "https://images.unsplash.com/photo-1662104935883-e9dd0619eaba?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=nussbaum-law-IOvsEAEjnDE-unsplash.jpg",
    },
  ],

  // ── TESTIMONIALS ───────────────────────────────────────────
  testimonials: [
    {
      quote: "Sterling Law Group transformed what seemed like an impossible situation into a favorable outcome. Their strategic approach and attention to detail were nothing short of extraordinary.",
      author: "Robert Hartley",
      title: "CEO, Hartley Industries",
      case: "Corporate Acquisition",
      rating: 5,
    },
    {
      quote: "During the most difficult time in my life, the attorneys at Sterling provided not just legal expertise, but genuine compassion. They guided me through my divorce with dignity and achieved results beyond my expectations.",
      author: "Margaret Chen",
      title: "Private Client",
      case: "Family Law Matter",
      rating: 5,
    },
    {
      quote: "The estate planning team at Sterling helped us create a comprehensive strategy that will protect our family for generations. Their knowledge and professionalism are unmatched.",
      author: "William & Sarah Thompson",
      title: "Business Owners",
      case: "Estate Planning",
      rating: 5,
    },
    {
      quote: "When we faced a complex commercial litigation that threatened our company, Sterling Law Group assembled a brilliant team that fought for us every step of the way.",
      author: "David Morrison",
      title: "Founder, Morrison Tech",
      case: "Commercial Litigation",
      rating: 5,
    },
  ],

  // ── IMAGES ─────────────────────────────────────────────────
  images: {
    hero: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80",
    about: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800&q=80",
  },

  // ── SEO ────────────────────────────────────────────────────
  seo: {
    title: "Sterling Law Group — Excellence in Legal Representation",
    description: "Sterling Law Group provides sophisticated legal counsel to individuals, families, and businesses. Trusted by clients for over three decades.",
    keywords: "law firm, attorney, corporate law, litigation, New York lawyer",
  },
}