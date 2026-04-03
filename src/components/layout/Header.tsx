'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, Search } from 'lucide-react'

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 bg-primary shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-accent font-bold text-lg tracking-tight">BizDining</span>
          <span className="text-white/50 text-xs hidden sm:block">비즈니스 다이닝 큐레이터</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/search"
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
              pathname === '/search'
                ? 'bg-white/10 text-white'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Search size={15} />
            식당 검색
          </Link>
          <Link
            href="/favorites"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
              pathname === '/favorites'
                ? 'bg-white/10 text-white'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Heart size={15} />
            <span className="hidden md:block">즐겨찾기</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
