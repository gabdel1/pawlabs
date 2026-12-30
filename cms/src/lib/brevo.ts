/**
 * Brevo contact subscription, shared by the newsletter endpoint and the
 * Breed Match quiz.
 */

/** One call to Brevo's API with our key. */
export async function brevo(method: string, path: string, body?: unknown): Promise<{ ok: boolean; status: number; data: unknown }> {
  const res = await fetch(`https://api.brevo.com/v3${path}`, {
    method,
    headers: { 'api-key': process.env.BREVO_API_KEY ?? '', 'Content-Type': 'application/json', Accept: 'application/json' },
    ...(body !== undefined && { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(10000),
  })
  return { ok: res.ok, status: res.status, data: await res.json().catch(() => ({})) }
}

export interface SubscribeResult {
  ok: boolean
  /** True when the address was not on the list before. */
  created?: boolean
  existing?: boolean
  /** Message safe to show a visitor. */
  error?: string
  /** Suggested HTTP status when surfacing this as a response. */
  status: number
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email) && email.length <= 254
}

export async function subscribeToBrevo(
  email: string,
  attributes: Record<string, string | number | boolean> = {},
): Promise<SubscribeResult> {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) {
    return { ok: false, error: 'Email service not configured', status: 500 }
  }

  const normalized = email.trim().toLowerCase()
  if (!isValidEmail(normalized)) {
    return { ok: false, error: 'A valid email address is required', status: 400 }
  }

  try {
    const res = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ email: normalized, attributes, updateEnabled: true }),
      signal: AbortSignal.timeout(10000),
    })

    if (res.status === 201 || res.status === 204) {
      return { ok: true, created: res.status === 201, status: 200 }
    }

    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (
      res.status === 400 &&
      typeof data.message === 'string' &&
      data.message.toLowerCase().includes('already exist')
    ) {
      return { ok: true, existing: true, status: 200 }
    }

    console.error('[brevo] Subscribe error:', res.status, data)
    return { ok: false, error: 'Subscription failed. Please try again.', status: 502 }
  } catch (err) {
    console.error('[brevo] Network error:', err)
    return { ok: false, error: 'Service unavailable. Please try again later.', status: 503 }
  }
}

/** Days since a yyyy-mm-dd birth date, or null when it is not a date. */
function ageInDays(born: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(born)) return null
  const at = Date.parse(born)
  return Number.isNaN(at) || new Date(at).toISOString().slice(0, 10) !== born ? null : (Date.now() - at) / 864e5
}

/**
 * Puppy reminders: store the birth date. Someone new gets the reminders only
 * (PUPPY_ONLY), not the general series. `fresh` is false when nothing changed.
 */
export async function subscribePuppy(email: string, born: string, source: string): Promise<SubscribeResult & { fresh?: boolean }> {
  const age = ageInDays(born)
  // One day of slack: it may already be tomorrow where the visitor is.
  if (age === null || age < -1) return { ok: false, error: "Please check the birth date.", status: 400 }
  if (age >= 364) return { ok: false, error: 'These emails stop at the first birthday, and your dog is already past it.', status: 400 }
  const normalized = email.trim().toLowerCase()
  if (!isValidEmail(normalized)) return { ok: false, error: 'A valid email address is required', status: 400 }

  const known = await brevo('GET', `/contacts/${encodeURIComponent(normalized)}`).catch(() => null)
  if (!known || (!known.ok && known.status !== 404)) return { ok: false, error: 'Service unavailable. Please try again later.', status: 503 }
  const before = (known.data as { attributes?: { PUPPY_BORN?: string } }).attributes
  if (known.ok && before?.PUPPY_BORN === born) return { ok: true, fresh: false, status: 200 }
  const result = await subscribeToBrevo(normalized, {
    PUPPY_BORN: born,
    PUPPY_STEP: 0,
    ...(!known.ok && { SOURCE: source, PUPPY_ONLY: true }),
  })
  return { ...result, fresh: true }
}
