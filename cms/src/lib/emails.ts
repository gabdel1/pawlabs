/**
 * The emails visitors get: a welcome after the newsletter box, the result after
 * the Breed Match quiz, and then SERIES, one at a time, from
 * scripts/send-series.ts. Sent through Brevo from contact@pawlabs.org.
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

/** Sent at once when someone leaves a puppy's birth date. The rest is in src/lib/puppy-reminders.ts. */
export const puppyMail = (unsubscribe: string): Mail =>
  letterMail(
    {
      subject: 'Your puppy reminders are on',
      paragraphs: [
        "We'll email you when something changes for your puppy: meals, vaccines, training and what to ask the vet. The last one comes on its first birthday.",
        'The first comes within a day or two, or when your puppy is 8 weeks old if that is later.',
        'Until then, here is the whole first year on six pages to print.',
      ],
      button: ['/guides/puppy-first-year-plan#download', 'Get the puppy plan'],
      after: 'Got the date wrong? Enter it again on the same page and we will use the new one.',
    },
    PUPPY_WHY,
    'puppy-start',
    unsubscribe,
  )

export const PUPPY_WHY = 'You got this because puppy reminders were requested for this address on pawlabs.org.'

// ── The series: the same six emails for everyone, in this order ──
// Every fact is on the page the button opens, with its source. Keep them true in
// any month: no dates, seasons or "this year". Add new ones at the end only, since
// each subscriber's place is stored as a number.
export interface Letter {
  subject: string
  paragraphs: string[]
  /** Headed lists, after the paragraphs. */
  lists?: [heading: string, items: string[]][]
  button: [path: string, label: string]
  after?: string
  image?: [file: string, alt: string]
}

export const SERIES: (Letter & { /** Days after signing up. */ day: number })[] = [
  {
    day: 4,
    subject: 'Can you name these four dogs?',
    image: ['shadows.jpg', 'The shadows of four dogs of different shapes'],
    paragraphs: [
      'All four are in our daily game. You get five shadows a day, four names for each, and a hint if you are stuck.',
      'Look at the legs, the ears and the tail first. A tail curled over the back is typical of the northern spitz breeds, such as the Keeshond.',
    ],
    button: ['/games/guess-the-breed', "Play today's five"],
  },
  {
    day: 14,
    subject: 'What to do right after a loud bang',
    paragraphs: [
      'When a firework goes off, give your dog a treat or start a game straight away. Do it after every bang.',
      'In a survey of 1,225 owners, 694 had tried this and over 70% of them said it helped. No other method on the list scored higher.',
      'If your dog panics, talk to your vet well before the next noisy night. Some dogs need medicine as well.',
    ],
    button: ['/guides/dogs-and-fireworks', 'Read what else helped'],
  },
  {
    day: 28,
    subject: "Your dog isn't seven times its age",
    paragraphs: [
      'A one-year-old dog is closer to 15 in human years, and a two-year-old is around 24.',
      'After that, each year adds between four and seven, depending on size. Big dogs age faster than small ones.',
    ],
    button: ['/tools/dog-age-calculator', "Work out your dog's age"],
  },
  {
    day: 45,
    subject: 'Only four breeds have been No. 1 since 1970',
    paragraphs: [
      "The Poodle was America's most popular dog until 1982, then the Cocker Spaniel until 1990. The Labrador held first place for the next 31 years, until the French Bulldog took over in 2022.",
      'We turned the American Kennel Club figures into a one-minute video. You can also look up the top ten for the year you were born, if that was 1970 or later.',
    ],
    button: ['/guides/most-popular-dog-breeds-by-year', 'Watch the race'],
  },
  {
    day: 65,
    subject: 'One to keep: chocolate and dogs',
    paragraphs: [
      'How dangerous it is depends on the kind of chocolate more than the amount. Cocoa powder is nearly thirteen times as strong as milk chocolate, and a 70% dark bar nearly five times.',
      'If your dog eats any, call your vet or a pet poison line straight away. Our calculator shows how serious the amount is and lists the numbers to call.',
    ],
    button: ['/tools/dog-chocolate-toxicity-calculator', 'Open the calculator'],
    after: 'Keep this email, so you can find it in a hurry.',
  },
  {
    day: 90,
    subject: 'Which two breeds should we compare?',
    paragraphs: [
      'Torn between two breeds, or just curious? Reply with their names. We read every reply, and yours may become our next comparison.',
      'Your two may be there already.',
    ],
    button: ['/compare', 'See the comparisons'],
  },
]

export const seriesMail = (step: number, unsubscribe: string): Mail =>
  letterMail(SERIES[step], 'You got this because you signed up for emails on pawlabs.org.', `email-${step + 1}`, unsubscribe)

export function letterMail(l: Letter, why: string, from: string, unsubscribe: string): Mail {
  const [path, anchor] = l.button[0].split('#')
  const url = `${SITE}${path}?from=${from}${anchor ? `#${anchor}` : ''}`
  const lists = l.lists ?? []
  const picture = l.image
    ? `<p style="margin:0 0 18px"><a href="${url}"><img src="${SITE}/email/${l.image[0]}" width="504" alt="${esc(l.image[1])}" style="display:block;width:100%;height:auto;border:0;border-radius:14px"></a></p>`
    : ''
  return {
    subject: l.subject,
    html: wrap(
      l.subject,
      picture +
        l.paragraphs.map((p) => `<p style="${P}">${esc(p)}</p>`).join('') +
        lists
          .map(([h, items]) => `<p style="${P};margin-bottom:6px;font-weight:bold;color:#0a0f1a">${esc(h)}</p><ul style="${P};padding-left:22px">${items.map((i) => `<li style="margin-bottom:4px">${esc(i)}</li>`).join('')}</ul>`)
          .join('') +
        button(url, l.button[1]) +
        (l.after ? `<p style="${P}">${esc(l.after)}</p>` : ''),
      why,
      unsubscribe,
    ),
    text: `${l.subject}\n\n${l.paragraphs.join('\n\n')}\n\n${lists.map(([h, items]) => `${h}:\n${items.map((i) => `- ${i}`).join('\n')}\n\n`).join('')}${l.button[1]}: ${url}\n\n${l.after ? `${l.after}\n\n` : ''}${why}\nUnsubscribe: ${unsubscribe}`,
  }
}

/** Which letter is due, if any. A week always passes between two of them. */
export function dueLetter(now: number, joined: string, step: number, last?: string): number | null {
  const days = (from: string) => (now - Date.parse(from)) / 864e5
  if (!SERIES[step] || days(joined) < SERIES[step].day) return null
  if (last && days(last) < 7) return null
  return step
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
