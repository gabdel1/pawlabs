/**
 * The one place the CMS talks to Claude.
 *
 * Every AI feature here — breed profiles, comparisons, roundups, quiz
 * questions, quiz matching, the photo identifier — asks for one JSON object
 * and gets it back, so they share this single call. It uses structured
 * outputs: the response is constrained to the JSON schema each caller passes,
 * which is why none of them strip code fences or guard a JSON.parse any more.
 *
 * Things that hold for every call, and why:
 *
 *   - Streaming, then `finalMessage()`. A 1,500-word article with thinking can
 *     run well past a minute; a streamed request does not hit HTTP timeouts.
 *   - `max_tokens` covers thinking as well as the answer. On Claude Opus 5.5
 *     thinking cannot be turned off, so the limits passed in are generous and
 *     `effort` is what controls how long a call takes and costs.
 *   - `stop_reason` is checked before the content is read. A refusal or a
 *     truncated answer is an error here, never a half-parsed article.
 *   - Refusal fallback is on (`fallbacks: "default"`): if the model declines a
 *     request for policy reasons, the API retries it on its default fallback
 *     model inside the same call. Dog breeds are an unlikely trigger; the
 *     photo identifier takes arbitrary uploads, which is where it could matter.
 *
 * The model is CLAUDE_MODEL from the environment, so it can be changed without
 * a deploy; callers may override it per call.
 */

import Anthropic from '@anthropic-ai/sdk'

export const CLAUDE_MODEL = process.env.CLAUDE_MODEL || 'claude-opus-5-5'

export type Effort = 'low' | 'medium' | 'high' | 'xhigh' | 'max'

/** The model declined the request, and so did its fallback. */
export class ClaudeRefusalError extends Error {
  constructor(readonly category: string | null) {
    super(`Claude declined the request${category ? ` (${category})` : ''}`)
  }
}

export function claudeConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY)
}

let client: Anthropic | null = null

function getClient(): Anthropic {
  if (!claudeConfigured()) {
    throw new Error('ANTHROPIC_API_KEY is not configured. Add it to cms/.env')
  }
  // The SDK reads ANTHROPIC_API_KEY itself; nothing is passed in by hand.
  return (client ??= new Anthropic())
}

export interface ClaudeJsonRequest {
  system: string | Anthropic.Beta.BetaTextBlockParam[]
  /** Text, or content blocks when the request carries an image. */
  user: string | Anthropic.Beta.BetaContentBlockParam[]
  /** JSON schema of the answer. Every object needs additionalProperties: false and all keys required. */
  schema: Record<string, unknown>
  /** Ceiling for thinking and answer together. */
  maxTokens: number
  effort: Effort
  timeoutMs?: number
  /** Extra attempts on 429, 5xx and connection errors. */
  maxRetries?: number
  model?: string
}

export interface ClaudeJsonResult<T> {
  data: T
  /** The model that answered — differs from the one asked if a fallback ran. */
  model: string
  usage: { inputTokens: number; outputTokens: number }
}

export async function claudeJson<T>(request: ClaudeJsonRequest): Promise<ClaudeJsonResult<T>> {
  const stream = getClient().beta.messages.stream(
    {
      model: request.model ?? CLAUDE_MODEL,
      max_tokens: request.maxTokens,
      system: request.system,
      messages: [{ role: 'user', content: request.user }],
      output_config: {
        effort: request.effort,
        format: { type: 'json_schema', schema: request.schema },
      },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
    },
    { timeout: request.timeoutMs ?? 180_000, maxRetries: request.maxRetries ?? 1 },
  )

  const message = await stream.finalMessage()

  if (message.stop_reason === 'refusal') {
    throw new ClaudeRefusalError(message.stop_details?.category ?? null)
  }
  if (message.stop_reason === 'max_tokens') {
    throw new Error(`Claude ran out of room (max_tokens ${request.maxTokens}) before finishing its answer`)
  }

  const text = message.content
    .filter((block): block is Anthropic.Beta.BetaTextBlock => block.type === 'text')
    .map((block) => block.text)
    .join('')
  if (!text) throw new Error(`Claude returned no text (stop_reason: ${message.stop_reason})`)

  return {
    data: JSON.parse(text) as T,
    model: message.model,
    usage: { inputTokens: message.usage.input_tokens, outputTokens: message.usage.output_tokens },
  }
}

/** A short description of an SDK error for logs — status and message, never the key. */
export function describeClaudeError(error: unknown): string {
  if (error instanceof Anthropic.APIError) return `Claude API error ${error.status ?? ''}: ${error.message}`.trim()
  return error instanceof Error ? error.message : String(error)
}

/* ── Schema helpers ─────────────────────────────────────────────────── */

/** An object schema with every listed property required and nothing else allowed. */
export function objectSchema(properties: Record<string, unknown>): Record<string, unknown> {
  return { type: 'object', properties, required: Object.keys(properties), additionalProperties: false }
}

export const stringField = (description?: string) => (description ? { type: 'string', description } : { type: 'string' })
export const integerField = (description?: string) => (description ? { type: 'integer', description } : { type: 'integer' })
export const enumField = (values: readonly string[]) => ({ type: 'string', enum: [...values] })
export const arrayOf = (items: unknown) => ({ type: 'array', items })
