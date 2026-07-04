import type { Metadata } from 'next'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import { NextAuthProvider } from './providers'

export const metadata: Metadata = {
  title: 'Meditech HUB - Premium Medical Equipment',
  description: 'High-performance clinical tools and diagnostic machines for Indian healthcare professionals.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <NextAuthProvider>
          <Navbar />
          <main>{children}</main>
          <Chatbot />
          <Footer />
        </NextAuthProvider>
      </body>
    </html>
  )
}
