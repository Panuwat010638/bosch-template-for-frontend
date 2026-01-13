import type { Metadata } from 'next'
import {Noto_Sans_Thai } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/context/AuthContext'

const noto = Noto_Sans_Thai({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})


export const metadata: Metadata = {
  title: 'Istudio - ระบบจัดการสินค้า',
  description: 'ระบบ Login และแสดงรายการสินค้า',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="th">
      <body
        className={`${noto.className}  antialiased`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
