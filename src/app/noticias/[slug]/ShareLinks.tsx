'use client'

import { useRef, useState } from 'react'
import { Check, Facebook, Link2, MessageCircle } from 'lucide-react'
import styles from './article.module.css'

export default function ShareLinks({ title, url }: { title: string; url: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle')
  const input = useRef<HTMLInputElement>(null)
  const whatsapp = 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url)
  const facebook = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setState('copied')
    } catch {
      setState('manual')
      requestAnimationFrame(() => {
        input.current?.focus()
        input.current?.select()
      })
    }
  }

  return (
    <section className={styles.sharing} aria-label="Compartilhar matéria">
      <p className={styles.shareLabel}>Compartilhe esta matéria</p>
      <div className={styles.shareButtons}>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no WhatsApp (nova aba)"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
        <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no Facebook (nova aba)"><Facebook size={16} aria-hidden="true" /> Facebook</a>
        <button type="button" onClick={copyLink}>
          {state === 'copied' ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}
          {state === 'copied' ? 'Copiado' : 'Copiar link'}
        </button>
      </div>
      <p className={styles.shareFeedback} role="status" aria-live="polite">
        {state === 'copied' ? 'Link copiado.' : state === 'manual' ? 'Selecione e copie o endereço abaixo.' : ''}
      </p>
      {state === 'manual' && <input className={styles.manualShare} ref={input} aria-label="Endereço da matéria para copiar" readOnly value={url} />}
    </section>
  )
}
