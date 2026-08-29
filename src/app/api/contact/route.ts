import {NextRequest, NextResponse} from 'next/server'
import {Resend} from 'resend'
import {sanityWriteClient} from '@/lib/sanity.write'
import {checkRateLimit} from '@/lib/rateLimit'

const resend = new Resend(process.env.RESEND_API_KEY)

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {name, email, message, company} = body as {
      name?: string
      email?: string
      message?: string
      company?: string // honeypot field — real visitors never fill this in
    }

    // ── Honeypot ──
    // The public form has a hidden field named "company" that's
    // invisible to real visitors (styled off-screen) but that bots
    // filling every field will populate. If it's filled, silently
    // pretend success — don't tell the bot why it failed.
    if (company && company.trim().length > 0) {
      return NextResponse.json({ok: true})
    }

    // ── Basic validation ──
    if (!name || !email || !message) {
      return NextResponse.json({ok: false, error: 'Missing required fields.'}, {status: 400})
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ok: false, error: 'Invalid email address.'}, {status: 400})
    }
    if (message.length > 5000) {
      return NextResponse.json({ok: false, error: 'Message too long.'}, {status: 400})
    }

    // ── Rate limit by IP ──
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    const {allowed} = checkRateLimit(ip)
    if (!allowed) {
      return NextResponse.json({ok: false, error: 'Too many requests. Try again later.'}, {status: 429})
    }

    // Strip anything that looks like email header injection attempts
    // (newlines in a "name" or "email" field are a classic exploit
    // for smuggling extra headers into outgoing mail).
    const sanitize = (s: string) => s.replace(/[\r\n]+/g, ' ').trim()
    const cleanName = sanitize(name)
    const cleanEmail = sanitize(email)
    const cleanMessage = message.trim()

    // ── Store in Sanity ──
    await sanityWriteClient.create({
      _type: 'contactSubmission',
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      submittedAt: new Date().toISOString(),
      status: 'new',
    })

    // ── Email notification ──
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: process.env.CONTACT_NOTIFY_FROM || 'notifications@yourdomain.com',
        to: process.env.CONTACT_NOTIFY_TO || '[email protected]',
        subject: `New inquiry from ${cleanName}`,
        replyTo: cleanEmail,
        text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
      })
    }

    return NextResponse.json({ok: true})
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json({ok: false, error: 'Something went wrong.'}, {status: 500})
  }
}
