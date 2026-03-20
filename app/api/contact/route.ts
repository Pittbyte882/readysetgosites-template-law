import { NextResponse } from "next/server"
import { siteConfig } from "@/config/site"

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const { name, email, phone, practiceArea, urgency, message } = data

    const ownerEmail = `
NEW CONSULTATION REQUEST — ${siteConfig.name}
==============================================

CLIENT INFORMATION
Name:           ${name}
Email:          ${email}
Phone:          ${phone || "Not provided"}

MATTER DETAILS
Practice Area:  ${practiceArea}
Urgency:        ${urgency || "Not specified"}

DESCRIPTION
${message}

==============================================
Respond within one business day per firm policy.
    `

    const clientEmail = `
Dear ${name},

Thank you for contacting ${siteConfig.name}.

We have received your consultation request and a member of our team
will be in touch within one business day to schedule your confidential
consultation with one of our attorneys.

YOUR REQUEST SUMMARY
---------------------
Practice Area:  ${practiceArea}
Urgency:        ${urgency || "Standard"}

IMPORTANT NOTICE
----------------
This acknowledgment does not constitute legal advice or create an
attorney-client relationship. An attorney-client relationship is only
formed upon the execution of a formal engagement letter.

For immediate assistance, please call our main office directly:
${siteConfig.phone}

Respectfully,

${siteConfig.name}
${siteConfig.address}
${siteConfig.phone}
    `

    await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
        body: JSON.stringify({
          from: `${siteConfig.name} <${siteConfig.fromEmail}>`,
          to: siteConfig.notifyEmail,
          subject: `Consultation Request — ${name} · ${practiceArea} · ${urgency || "Standard"}`,
          text: ownerEmail,
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
        body: JSON.stringify({
          from: `${siteConfig.name} <${siteConfig.fromEmail}>`,
          reply_to: siteConfig.email,
          to: email,
          subject: `Your Consultation Request — ${siteConfig.name}`,
          text: clientEmail,
        }),
      }),
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact error:", error)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}
