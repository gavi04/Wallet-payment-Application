import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'HDFC Bank - NetBanking',
  description: 'Mock HDFC Bank NetBanking Interface',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
} 