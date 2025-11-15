import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '3D White Knight',
  description: '3D model of a white-haired knight',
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
