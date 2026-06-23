import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ClimbLDN',
  description: 'Bouldering events across London'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
