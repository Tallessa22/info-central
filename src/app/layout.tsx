import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { adSensePublisherId } from '@/lib/adsense'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

const publisherId = adSensePublisherId()

export const metadata: Metadata = {
  metadataBase: new URL('https://info-central.vercel.app'),
  title: { default: 'Info Central — Informação que importa', template: '%s | Info Central' },
  description: 'Notícias e conteúdos relevantes sobre política, dinheiro público, Congresso, STF e esporte. Informação clara, objetiva e atualizada.',
  openGraph: { title: 'Info Central — Informação que importa', description: 'Notícias e conteúdos relevantes com clareza e contexto.', url: 'https://info-central.vercel.app', siteName: 'Info Central', locale: 'pt_BR', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Info Central — Informação que importa', description: 'Informação confiável, impactante e atualizada.' },
  robots: { index: true, follow: true },
  ...(publisherId ? { other: { 'google-adsense-account': `ca-${publisherId}` } } : {}),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className={inter.variable}>{children}</body></html>
}

