'use client'

import { useRef, useState, type FormEvent } from 'react'
import { SUBJECTS, type FormMode } from '@/app/api/_forms/fields'

type Props = { email: string; mode: FormMode; ad?: boolean; direct?: boolean }

export default function LetterForm({ email, mode, ad = false, direct = false }: Props) {
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [fallback, setFallback] = useState('')
  const busy = useRef(false)
  const newsletter = mode === 'newsletter'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return

    const form = event.currentTarget
    const data = new FormData(form)
    const from = String(data.get('email') ?? '').trim()
    const subject = newsletter ? 'Inscrição na newsletter Info Central' : String(data.get('assunto'))
    const text = String(data.get('mensagem') ?? '').trim()
    const message = newsletter
      ? `Quero receber por e-mail as notícias da Info Central. Autorizo a inscrição do endereço ${from}.`
      : `${text}\n\nResposta para: ${from}`
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
    setCopied(false)
    setError('')
    setSent(false)
    setDraft('')
    setFallback('')

    if (!direct) {
      setDraft(mailto)
      return
    }
    if (!newsletter && !text) {
      setError('Digite uma mensagem antes de enviar.')
      return
    }

    busy.current = true
    setPending(true)
    const controller = new AbortController()
    const deadline = window.setTimeout(() => controller.abort(), 12000)
    try {
      const payload = newsletter
        ? { email: from, consentimento: data.get('consentimento') === 'on', website: String(data.get('website') ?? '') }
        : { email: from, assunto: subject, mensagem: text, website: String(data.get('website') ?? '') }
      const response = await fetch('/api/' + mode, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
      const result = await response.json()
      if (response.ok && result.ok === true) {
        setSent(true)
        form.reset()
      } else if (response.status === 400 || response.status === 413) {
        setError('Confira os campos do formulário e tente novamente.')
      } else {
        setError(response.status === 429
          ? 'Há muitos envios no momento. Aguarde um pouco antes de tentar de novo.'
          : 'Não foi possível confirmar o envio.')
        setFallback(mailto)
      }
    } catch {
      setError('Não foi possível confirmar o envio.')
      setFallback(mailto)
    } finally {
      window.clearTimeout(deadline)
      busy.current = false
      setPending(false)
    }
  }

  return <form className="letter-form" onSubmit={submit} aria-busy={pending}>
    <label>Seu e-mail<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
    {newsletter ? <label><input type="checkbox" name="consentimento" required /> Quero receber a newsletter por e-mail e li a <a href="/privacidade">Política de Privacidade</a>.</label> : <>
      <label>Assunto<select name="assunto" defaultValue={ad ? 'Publicidade' : 'Contato da redação'}>{SUBJECTS.map((subject) => <option key={subject}>{subject}</option>)}</select></label>
      <label>Mensagem<textarea name="mensagem" rows={6} required maxLength={1500} /></label>
    </>}
    {direct && <div hidden aria-hidden="true"><label>Não preencha este campo<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>}
    <button type="submit" disabled={pending}>{pending ? 'Enviando…' : newsletter
      ? (direct ? 'Enviar pedido de inscrição' : 'Preparar pedido de inscrição')
      : (direct ? 'Enviar mensagem' : 'Preparar mensagem')}</button>
    {sent && <p role="status">{newsletter
      ? 'Pedido recebido pelo serviço de formulários. A inscrição depende da confirmação da redação.'
      : 'Mensagem recebida pelo serviço de formulários da redação.'}</p>}
    {error && <p role="alert">{error}</p>}
    {fallback && !draft && <button type="button" onClick={() => { setDraft(fallback); setFallback('') }}>Preparar e-mail como alternativa</button>}
    {draft && <div role="status">
      <p>Pedido preparado, mas ainda não enviado por e-mail. Abra seu aplicativo de e-mail e confirme o envio.</p>
      <a href={draft}>Abrir rascunho no e-mail</a>{' · '}
      <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(new URL(draft).searchParams.get('body') ?? ''); setCopied(true) } catch { setCopied(false) } }}>{copied ? 'Texto copiado' : 'Copiar texto'}</button>
    </div>}
  </form>
}
