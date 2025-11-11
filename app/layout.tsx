import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Apple - Think Different',
  description: 'Experience innovation at its finest',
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
