'use client'

import { useState, type FormEvent } from 'react'

export default function LetterForm({ email, mode, ad = false }: { email: string; mode: 'contato' | 'newsletter'; ad?: boolean }) {
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const newsletter = mode === 'newsletter'
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const from = String(data.get('email') ?? '').trim()
    const subject = newsletter ? 'Inscrição na newsletter Info Central' : String(data.get('assunto'))
    const message = newsletter
      ? `Quero receber por e-mail as notícias da Info Central. Autorizo a inscrição do endereço ${from}.`
      : `${String(data.get('mensagem')).trim()}\n\nResposta para: ${from}`
    setCopied(false)
    setDraft(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`)
  }
  return <form className="letter-form" onSubmit={prepare}>
    <label>Seu e-mail<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
    {newsletter ? <label><input type="checkbox" name="consentimento" required /> Quero receber a newsletter por e-mail e li a <a href="/privacidade">Política de Privacidade</a>.</label> : <>
      <label>Assunto<select name="assunto" defaultValue={ad ? 'Publicidade' : 'Contato da redação'}><option>Contato da redação</option><option>Sugestão de pauta</option><option>Correção de matéria</option><option>Publicidade</option></select></label>
      <label>Mensagem<textarea name="mensagem" rows={6} required maxLength={1500} /></label>
    </>}
    <button type="submit">{newsletter ? 'Preparar pedido de inscrição' : 'Preparar mensagem'}</button>
    {draft && <div role="status">
      <p>Pedido preparado, mas ainda não enviado. Abra seu aplicativo de e-mail e confirme o envio.</p>
      <a href={draft}>Abrir rascunho no e-mail</a>{' · '}
      <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(new URL(draft).searchParams.get('body') ?? ''); setCopied(true) } catch { setCopied(false) } }}>{copied ? 'Texto copiado' : 'Copiar texto'}</button>
    </div>}
  </form>
}
