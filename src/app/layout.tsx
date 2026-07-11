import type { Metadata } from 'next'
import Script from 'next/script'
import { Sora, Space_Mono } from 'next/font/google'
import { site } from '@/lib/site'
import { NavBar } from '@/components/nav-bar'
import { Footer } from '@/components/footer'
import { SiteBackground } from '@/components/site-background'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: ['视觉设计', '品牌识别', '作品集', '平面设计', site.name],
  authors: [{ name: site.name }],
  openGraph: {
    type: 'website',
    locale: site.locale,
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" data-theme="dark" suppressHydrationWarning>
      <body className={`${sora.variable} ${spaceMono.variable} antialiased`}>
        <SiteBackground />
        <NavBar />
        <main className="pt-16">{children}</main>
        <Footer />
        <Script
          id="dify-chatbot-config"
          strategy="beforeInteractive"
        >{`window.difyChatbotConfig={token:'SRfNs5g8znfCAerE',inputs:{},systemVariables:{},userVariables:{}}`}</Script>
        <Script
          src="https://udify.app/embed.min.js"
          id="SRfNs5g8znfCAerE"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
