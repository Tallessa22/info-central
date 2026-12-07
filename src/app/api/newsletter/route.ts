import { forwardForm } from '../_forms/server'

export const runtime = 'nodejs'

export function POST(request: Request) {
  return forwardForm(request, 'newsletter')
}
