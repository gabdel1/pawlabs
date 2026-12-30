/**
 * The two emails visitors get: a welcome after the newsletter box, and the
 * result after the Breed Match quiz. Sent through Brevo from contact@pawlabs.org.
 *
 * Anyone can type any address into those forms, so nothing a visitor writes is
 * ever put in an email, each address gets at most two a day, and the site stops at
 * DAILY_MAX so the server's own alerts keep room in Brevo's free 300 a day.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'
import { brevo } from './brevo'

const SITE = 'https://pawlabs.org'
const DAILY_MAX = 200
const PER_ADDRESS_MAX = 2

export interface Mail {
  subject: string
  html: string
  text: string
}
export interface MailBreed {
  name: string
  slug: string
  shortDescription?: string
  imageFilename?: string | null
}

const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

const P = 'margin:0 0 16px;font-size:16px;line-height:1.55;color:#3c4654'
const LINK = 'color:#1f6b52;font-weight:bold'
const button = (href: string, label: string) =>
  `<p style="margin:4px 0 24px"><a href="${href}" style="display:inline-block;padding:13px 24px;border-radius:99px;background:#0a0f1a;color:#ffffff;font-size:16px;font-weight:bold;text-decoration:none">${esc(label)}</a></p>`

function wrap(title: string, body: string, why: string, unsubscribe: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#eef3f1"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px;font-family:Helvetica,Arial,sans-serif"><tr><td style="padding:28px 28px 20px">
<p style="margin:0 0 24px"><a href="${SITE}/"><img src="${SITE}/email/logo.png" width="148" height="30" alt="PawLabs" style="display:block;border:0"></a></p>
<h1 style="margin:0 0 14px;font-size:26px;line-height:1.2;color:#0a0f1a">${esc(title)}</h1>
${body}
<p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #dfe6e3;font-size:13px;line-height:1.5;color:#64707d">${esc(why)} <a href="${unsubscribe}" style="color:#64707d">Unsubscribe</a> · <a href="${SITE}/privacy" style="color:#64707d">Privacy</a></p>
</td></tr></table></td></tr></table></body></html>`
}

export function welcomeMail(unsubscribe: string): Mail {
  const title = 'Welcome to PawLabs'
  const why = 'You got this because this address was entered in the newsletter box on pawlabs.org.'
  const starts: [string, string, string][] = [
    ['/quiz', 'Breed Match quiz', 'ten questions about your home and your week, then the breeds that fit.'],
    ['/guides/puppy-first-year-plan', "Your puppy's first year", 'a free six-page plan to print.'],
    ['/games/guess-the-breed', 'Guess the Breed', 'five dog shadows to name, new every day.'],
  ]
  const intro = "Thanks for signing up. We'll write now and then, when there are new breed profiles or comparisons to read. No spam."
  return {
    subject: title,
    html: wrap(
      title,
      `<p style="${P}">${esc(intro)}</p><p style="${P}">Three places to start:</p>` +
        starts
          .map(([href, name, about]) => `<p style="${P}"><a href="${SITE}${href}?from=email" style="${LINK}">${esc(name)}</a>: ${esc(about)}</p>`)
          .join('') +
        `<p style="${P}">Have a question about a breed? Just reply. A person reads it.</p>`,
      why,
      unsubscribe,
    ),
    text: `${title}\n\n${intro}\n\nThree places to start:\n\n${starts.map(([href, name, about]) => `${name}: ${about}\n${SITE}${href}?from=email`).join('\n\n')}\n\nHave a question about a breed? Just reply. A person reads it.\n\n${why}\nUnsubscribe: ${unsubscribe}`,
  }
}

export function matchMail(breeds: MailBreed[], unsubscribe: string): Mail {
  const [top, ...others] = breeds
  const title = `Your best match: ${top.name}`
  const why = 'You got this because this address was entered in the Breed Match quiz on pawlabs.org. We also write now and then with new breed profiles.'
  const url = (b: MailBreed) => `${SITE}/breeds/${b.slug}?from=email`
  const picture = top.imageFilename
    ? `<p style="margin:0 0 18px"><img src="${SITE}/media/${encodeURIComponent(top.imageFilename)}" width="504" alt="${esc(top.name)}" style="display:block;width:100%;height:auto;border:0;border-radius:14px"></p>`
    : ''
  const advice = 'No quiz can know your life, so spend time with grown dogs of the breed before you decide. If you do bring a puppy home, our free first-year plan covers meals, vet visits and training.'
  const plan = `${SITE}/guides/puppy-first-year-plan?from=email`
  return {
    subject: title,
    html: wrap(
      title,
      picture +
        (top.shortDescription ? `<p style="${P}">${esc(top.shortDescription)}</p>` : '') +
        button(url(top), `Read the ${top.name} profile`) +
        (others.length
          ? `<p style="${P}">Also a good fit: ${others.map((b) => `<a href="${url(b)}" style="${LINK}">${esc(b.name)}</a>`).join(' and ')}.</p>`
          : '') +
        `<p style="${P}">${esc(advice)}</p><p style="${P}"><a href="${plan}" style="${LINK}">Get the puppy plan</a></p>`,
      why,
      unsubscribe,
    ),
    text: `${title}\n\n${top.shortDescription ?? ''}\n\nRead the profile: ${url(top)}\n\n${others.length ? `Also a good fit:\n${others.map((b) => `${b.name}: ${url(b)}`).join('\n')}\n\n` : ''}${advice}\n${plan}\n\n${why}\nUnsubscribe: ${unsubscribe}`,
  }
}

// ── Unsubscribe links: a contact number and a signature, never the address ──
const sign = (id: string) =>
  createHmac('sha256', process.env.PAYLOAD_SECRET || 'dev-secret-change-me').update(`unsubscribe:${id}`).digest('hex').slice(0, 32)

export const unsubscribeUrl = (id: number) => `${SITE}/api/unsubscribe?c=${id}&t=${sign(String(id))}`

export function validUnsubscribe(id: string, token: string): boolean {
  if (!/^\d{1,12}$/.test(id) || !/^[0-9a-f]{32}$/.test(token)) return false
  return timingSafeEqual(Buffer.from(sign(id)), Buffer.from(token))
}

export async function unsubscribe(id: string): Promise<boolean> {
  const res = await brevo('PUT', `/contacts/${id}?identifierType=contact_id`, { emailBlacklisted: true })
  if (!res.ok) console.error('[brevo] Unsubscribe error:', res.status)
  return res.ok
}

// ── Sending ──
let day = ''
let total = 0
const perAddress = new Map<string, number>()

function allowed(email: string): boolean {
  const today = new Date().toISOString().slice(0, 10)
  if (today !== day) {
    day = today
    total = 0
    perAddress.clear()
  }
  const n = perAddress.get(email) ?? 0
  if (total >= DAILY_MAX || n >= PER_ADDRESS_MAX) return false
  total++
  perAddress.set(email, n + 1)
  return true
}

/** Send to someone already on the list. Never throws: a failed email must not cost a visitor their result. */
export async function sendMail(address: string, build: (unsubscribe: string) => Mail): Promise<boolean> {
  try {
    const email = address.trim().toLowerCase()
    const found = await brevo('GET', `/contacts/${encodeURIComponent(email)}`)
    const contact = found.data as { id?: number; emailBlacklisted?: boolean }
    if (!found.ok || !contact.id || contact.emailBlacklisted || !allowed(email)) return false
    const link = unsubscribeUrl(contact.id)
    const mail = build(link)
    const res = await brevo('POST', '/smtp/email', {
      sender: { name: 'PawLabs', email: 'contact@pawlabs.org' },
      to: [{ email }],
      subject: mail.subject,
      htmlContent: mail.html,
      textContent: mail.text,
      headers: { 'List-Unsubscribe': `<${link}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    })
    if (!res.ok) console.error('[brevo] Send error:', res.status)
    return res.ok
  } catch (err) {
    console.error('[brevo] Send failed:', (err as Error).message)
    return false
  }
}

export const unsubscribePage = (message: string, form = false) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Unsubscribe | PawLabs</title></head>
<body style="margin:0;background:#eef3f1;font-family:Helvetica,Arial,sans-serif;color:#0a0f1a"><main style="max-width:30rem;margin:12vh auto;padding:2rem;background:#fff;border-radius:20px">
<h1 style="margin:0 0 .8rem;font-size:1.6rem">${message}</h1>
${form ? '<form method="post"><button style="padding:.9rem 1.6rem;border:0;border-radius:99px;background:#0a0f1a;color:#fff;font-size:1rem;font-weight:bold;cursor:pointer">Unsubscribe</button></form><script>document.forms[0].submit()</script>' : `<p><a href="${SITE}/" style="${LINK}">Back to PawLabs</a></p>`}
</main></body></html>`
