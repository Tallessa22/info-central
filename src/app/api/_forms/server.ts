import 'server-only'

import { NextResponse } from 'next/server'
import { SUBJECTS, type FormMode } from './fields'

const MAX_BODY = 10 * 1024
const PROVIDER_TIMEOUT_MS = 7000
const EMAIL = /^[^\s@<>,";]+@[^\s@<>,";]+\.[^\s@<>,";]+$/
const HEADER_CONTROL = /[\u0000-\u001f\u007f]/
const MESSAGE_CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/

export function formEndpoint(mode: FormMode): URL | undefined {
  const configured = mode === 'contato'
    ? process.env.INFOCENTRAL_CONTACT_ENDPOINT
    : process.env.INFOCENTRAL_NEWSLETTER_ENDPOINT

  if (!configured) return undefined

  try {
    const endpoint = new URL(configured.trim())
    if (
      endpoint.origin === 'https://formspree.io'
      && /^\/f\/[a-z0-9]{6,40}$/i.test(endpoint.pathname)
      && !endpoint.username && !endpoint.password && !endpoint.search && !endpoint.hash
    ) return endpoint
  } catch {
    // Invalid configuration disables direct submission rather than exposing it.
  }
  return undefined
}

function reply(status: number, code: string) {
  return NextResponse.json({ ok: status === 200, code }, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

function sameOrigin(req: Request) {
  const site = req.headers.get('sec-fetch-site')
  if (site && !['same-origin', 'none'].includes(site)) return false

  const origin = req.headers.get('origin')
  if (!origin) return true

  const requestUrl = new URL(req.url)
  if (origin === requestUrl.origin) return true

  // Next may rebuild request.url using its internal hostname in development
  // or behind the deployment proxy. The browser cannot override the Host header.
  const host = req.headers.get('host')?.toLowerCase()
  if (!host || !/^[a-z0-9.:[\]-]+$/.test(host)) return false
  const forwardedProtocol = req.headers.get('x-forwarded-proto')
  const protocol = forwardedProtocol === 'http' || forwardedProtocol === 'https'
    ? forwardedProtocol + ':'
    : requestUrl.protocol
  return origin === `${protocol}//${host}`
}

class BodyTooLarge extends Error {}

async function readJsonBody(req: Request): Promise<unknown> {
  const reader = req.body?.getReader()
  if (!reader) return undefined
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let total = 0
  let raw = ''

  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > MAX_BODY) {
        void reader.cancel().catch(() => {})
        throw new BodyTooLarge()
      }
      raw += decoder.decode(value, { stream: true })
    }
    return JSON.parse(raw + decoder.decode())
  } finally {
    reader.releaseLock()
  }
}

function validFields(mode: FormMode, candidate: unknown): Record<string, string> | undefined {
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return undefined
  const { email, assunto, mensagem, consentimento, website } = candidate as Record<string, unknown>

  if (website !== undefined && website !== '') return undefined
  if (typeof email !== 'string' || HEADER_CONTROL.test(email)) return undefined
  const address = email.trim()
  if (address.length > 254 || !EMAIL.test(address)) return undefined

  if (mode === 'newsletter') {
    if (consentimento !== true) return undefined
    return {
      email: address,
      subject: 'Pedido de inscrição na newsletter Info Central',
      message: 'Pedido de inscrição com consentimento explícito informado no formulário.',
      consentimento: 'Aceitou receber a newsletter e declarou ter lido a Política de Privacidade',
    }
  }

  const subject = SUBJECTS.find((option) => option === assunto)
  if (!subject || typeof mensagem !== 'string' || MESSAGE_CONTROL.test(mensagem)) return undefined
  const message = mensagem.trim()
  if (!message || message.length > 1500) return undefined
  return { email: address, subject, message }
}

export async function forwardForm(req: Request, mode: FormMode) {
  if (!sameOrigin(req)) return reply(403, 'origin_not_allowed')

  const endpoint = formEndpoint(mode)
  if (!endpoint) return reply(503, 'not_configured')

  if (req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return reply(415, 'unsupported_content_type')
  if (Number(req.headers.get('content-length')) > MAX_BODY) return reply(413, 'payload_too_large')

  let data: unknown
  try {
    data = await readJsonBody(req)
  } catch (error) {
    return error instanceof BodyTooLarge ? reply(413, 'payload_too_large') : reply(400, 'invalid_submission')
  }
  const payload = validFields(mode, data)
  if (!payload) return reply(400, 'invalid_submission')

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    })
    if (response.status === 429) return reply(429, 'rate_limited')
    if (!response.ok || !response.headers.get('content-type')?.includes('application/json'))
      return reply(502, 'delivery_unconfirmed')
    const accepted = await response.json() as { ok?: boolean; error?: unknown; errors?: unknown[] } | null
    if (!accepted || typeof accepted !== 'object' || Array.isArray(accepted)
      || accepted.ok === false || accepted.error || accepted.errors?.length)
      return reply(502, 'delivery_unconfirmed')
    return reply(200, 'accepted')
  } catch (error) {
    return error instanceof Error && error.name === 'TimeoutError'
      ? reply(504, 'delivery_unconfirmed')
      : reply(502, 'delivery_unconfirmed')
  }
}
