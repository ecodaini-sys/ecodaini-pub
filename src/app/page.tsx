import Link from 'next/link'
import { getTopRestaurants } from '@/lib/mock-data'
import RestaurantCard from '@/components/restaurant/RestaurantCard'
import { Search } from 'lucide-react'

const REGIONS = [
  { value: '강남서초', label: '강남/서초', emoji: '🏙️' },
  { value: '성수한남', label: '성수/한남', emoji: '🎨' },
  { value: '종로광화문', label: '종로/광화문', emoji: '🏛️' },
  { value: '여의도마포', label: '여의도/마포', emoji: '💼' },
  { value: '기타전국', label: '기타 전국', emoji: '🗺️' },
]

const CATEGORIES = [
  { value: '한식고급', label: '한식 고급', emoji: '🍱' },
  { value: '일식오마카세', label: '일식/오마카세', emoji: '🍣' },
  { value: '파인다이닝', label: '파인다이닝', emoji: '🍽️' },
  { value: '와인바비스트로', label: '와인바', emoji: '🍷' },
  { value: '호텔레스토랑', label: '호텔 레스토랑', emoji: '🏨' },
]

export default function HomePage() {
  const topRestaurants = getTopRestaurants(6)

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            Business Dining Curator
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight mb-4">
            비즈니스 접대에 실패하지 않는<br />
            <span className="text-accent">식당을 30초 안에</span> 찾아드립니다.
          </h1>
          <p className="text-white/60 text-sm mb-8">
            프라이빗 룸 · 주차 · 콜키지 · 예약 편의성 — 비즈니스 조건만 골라 필터링
          </p>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 bg-accent text-primary px-6 py-3 rounded-xl font-bold text-base hover:bg-accent-light transition-colors"
          >
            <Search size={18} />
            식당 검색하기
          </Link>
        </div>
      </section>

      {/* 지역 빠른 선택 */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-lg font-bold text-primary mb-4">지역으로 찾기</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {REGIONS.map((region) => (
            <Link
              key={region.value}
              href={`/search?region=${region.value}`}
              className="flex flex-col items-center gap-2 bg-white border border-surface-dark rounded-xl py-4 hover:border-accent hover:shadow-sm transition-all group"
            >
              <span className="text-2xl">{region.emoji}</span>
              <span className="text-sm font-medium text-primary group-hover:text-accent transition-colors">
                {region.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 음식 유형 */}
      <section className="max-w-6xl mx-auto px-4 pb-10">
        <h2 className="text-lg font-bold text-primary mb-4">음식 유형으로 찾기</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.value}
              href={`/search?category=${cat.value}`}
              className="flex flex-col items-center gap-2 bg-white border border-surface-dark rounded-xl py-4 hover:border-accent hover:shadow-sm transition-all group"
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-sm font-medium text-primary group-hover:text-accent transition-colors text-center px-2">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 추천 식당 */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-primary">
            비즈니스 적합도 <span className="text-accent">★★★</span> 식당
          </h2>
          <Link href="/search" className="text-sm text-muted hover:text-primary transition-colors">
            전체 보기 →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>
    </div>
  )
}
