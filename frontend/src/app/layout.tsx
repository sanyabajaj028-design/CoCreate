import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CoCreate | Connect Through Ideas',
  description: 'A platform where you connect based on collaborative ideas.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white min-h-screen text-gray-900">
        <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
           <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
              <span className="font-extrabold text-xl tracking-tight">CoCreate.</span>
           </div>
        </nav>
        <div className="pt-16">
            {children}
        </div>
      </body>
    </html>
  )
}
