export const siteConfig = {
  name: "Sterling Law Group",
  tagline: "Excellence in Legal Representation",
  phone: "(212) 555-0100",
  email: "consult@sterlinglawgroup.com",
  address: "1 World Trade Center, Suite 8500, New York, NY 10007",
  notifyEmail: process.env.NOTIFY_EMAIL!,
  fromEmail: process.env.FROM_EMAIL!,

  // ── IMAGES ── swap these when delivering to a client
  images: {
    hero: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80",
    about: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800&q=80",
    attorneys: {
      richard: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
      margaret: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
      james: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
      elena: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
    },
   
  },
}