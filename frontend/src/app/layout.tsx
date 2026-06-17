import type { Metadata } from 'next'
import { Poppins, Ramabhadra } from 'next/font/google'
import './globals.css'

// Fonte principal — corpo de texto (Brandbook KAMI CO.)
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

// Fonte de display — títulos e logo (Brandbook KAMI CO.)
const ramabhadra = Ramabhadra({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-ramabhadra',
})

export const metadata: Metadata = {
  title: 'KAMI CO.',
  description: 'Sistema interno KAMI CO.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${poppins.variable} ${ramabhadra.variable} font-sans bg-cream text-charcoal antialiased`}>
        {children}
      </body>
    </html>
  )
}
