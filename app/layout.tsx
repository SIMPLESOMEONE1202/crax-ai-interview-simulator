import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const metadata = {
  title: 'CRAX — Interview Simulator',
  description: 'Minimal Resume-Based Technical Interview Experience',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`
          ${inter.className}
          min-h-screen
          bg-gradient-to-b
          from-white
          via-gray-50
          to-gray-100
          text-gray-900
          antialiased
        `}
      >
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </body>
    </html>
  )
}