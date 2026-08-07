import type { VercelRequest, VercelResponse } from '@vercel/node'

type Enquiry = { name?: string; email?: string; phone?: string; company?: string; service?: string; plan?: string; message?: string }

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const body = (req.body ?? {}) as Enquiry
  if (!body.name || !body.email || !body.message || !/^\S+@\S+\.\S+$/.test(body.email)) return res.status(400).json({ error: 'Name, valid email and message are required.' })
  const enquiry = { ...body, receivedAt: new Date().toISOString() }
  if (process.env.RESEND_API_KEY) {
    const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: 'CST Website <onboarding@resend.dev>', to: ['info@cyberspacetechnologiesinc.com'], subject: `New CST enquiry from ${body.name}`, reply_to: body.email, text: Object.entries(enquiry).map(([key, value]) => `${key}: ${value ?? ''}`).join('\n') }) })
    if (!response.ok) return res.status(502).json({ error: 'Unable to send enquiry right now.' })
  } else {
    console.info('CST enquiry received', enquiry)
  }
  return res.status(200).json({ ok: true })
}
