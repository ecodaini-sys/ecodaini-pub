import type { Metadata } from 'next'
import { Noto_Sans_KR } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import MobileNav from '@/components/layout/MobileNav'

const notoSansKR = Noto_Sans_KR({
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-kr',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BizDining — 비즈니스 다이닝 큐레이터',
  description: '비즈니스 접대에 실패하지 않는 식당을 30초 안에 찾아드립니다. 프라이빗 룸, 주차, 콜키지 조건 필터링.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={notoSansKR.variable}>
      <body className="min-h-screen flex flex-col bg-surface">
        <Header />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <MobileNav />
      </body>
    </html>
  )
}
