'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import type { Restaurant } from '@/types'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'
import BusinessInfoBadges from './BusinessInfoBadges'
import { useFavoritesStore } from '@/store/favoritesStore'

const CATEGORY_LABELS: Record<string, string> = {
  한식고급: '한식',
  일식오마카세: '오마카세',
  파인다이닝: '파인다이닝',
  와인바비스트로: '와인바',
  호텔레스토랑: '호텔',
}

const REGION_LABELS: Record<string, string> = {
  강남서초: '강남/서초',
  성수한남: '성수/한남',
  종로광화문: '종로/광화문',
  여의도마포: '여의도/마포',
  기타전국: '기타',
}

interface Props {
  restaurant: Restaurant
}

export default function RestaurantCard({ restaurant }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore()
  const favorited = isFavorite(restaurant.id)

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    if (favorited) {
      removeFavorite(restaurant.id)
    } else {
      addFavorite(restaurant.id)
    }
  }

  const priceRange = `${(restaurant.price_per_person_min / 10000).toFixed(0)}~${(restaurant.price_per_person_max / 10000).toFixed(0)}만원`

  return (
    <div className="bg-white rounded-2xl border border-surface-dark shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <Link href={`/restaurant/${restaurant.id}`} className="block p-5">
        {/* 상단: 이름, 유형, 점수 */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <Badge variant="default">{CATEGORY_LABELS[restaurant.category] ?? restaurant.category}</Badge>
              <StarRating score={restaurant.business_info.business_score} size="sm" />
            </div>
            <h3 className="text-base font-bold text-primary truncate">{restaurant.name}</h3>
          </div>
          <button
            onClick={toggleFavorite}
            className="flex-shrink-0 p-1.5 rounded-full hover:bg-surface transition-colors"
            aria-label={favorited ? '즐겨찾기 해제' : '즐겨찾기 추가'}
          >
            <Heart
              size={20}
              className={favorited ? 'fill-accent text-accent' : 'text-muted'}
            />
          </button>
        </div>

        {/* 지역 · 가격 */}
        <p className="text-xs text-muted mb-3">
          {REGION_LABELS[restaurant.region] ?? restaurant.region} · 인당 {priceRange}
        </p>

        {/* 비즈니스 조건 */}
        <div className="border-t border-surface-dark pt-3">
          <BusinessInfoBadges info={restaurant.business_info} compact />
        </div>
      </Link>

      <div className="px-5 pb-4">
        <Link
          href={`/restaurant/${restaurant.id}`}
          className="block w-full text-center py-2 rounded-lg border border-primary/20 text-primary text-sm font-medium hover:bg-surface transition-colors"
        >
          상세보기
        </Link>
      </div>
    </div>
  )
}
