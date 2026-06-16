import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CSM Master Analyzer',
  description: 'Analyze players, discover hidden gems and get tactical recommendations.',
  keywords: ['Club Soccer Manager', 'CSM', 'Player Analysis', 'Hidden Gems', 'Football Analytics'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-secondary">
        {children}
      </body>
    </html>
  )
}
