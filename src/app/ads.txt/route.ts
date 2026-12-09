import { adSensePublisherId } from '@/lib/adsense'

export const dynamic = 'force-static'

export function GET() {
  const publisherId = adSensePublisherId()
  const headers = { 'Content-Type': 'text/plain; charset=utf-8' }

  if (!publisherId) return new Response('Nenhum vendedor autorizado foi configurado.\n', { status: 404, headers })

  return new Response(`google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`, { headers })
}
