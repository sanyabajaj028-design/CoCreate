import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
              document.documentElement.classList.add('dark')
            } else {
              document.documentElement.classList.remove('dark')
            }
          } catch (_) {}
        `}} />
      </head>
      <body className="bg-background min-h-screen text-textMain flex transition-colors duration-300">
        <Sidebar />
        <div className="flex-1 ml-64 min-h-screen transition-all duration-300">
            {children}
        </div>
      </body>
    </html>
  )
}
