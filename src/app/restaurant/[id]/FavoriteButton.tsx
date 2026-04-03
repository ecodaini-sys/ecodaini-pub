'use client'

import { Heart } from 'lucide-react'
import { useFavoritesStore } from '@/store/favoritesStore'

interface Props {
  restaurantId: string
}

export default function FavoriteButton({ restaurantId }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore()
  const favorited = isFavorite(restaurantId)

  return (
    <button
      onClick={() => favorited ? removeFavorite(restaurantId) : addFavorite(restaurantId)}
      className={`flex-shrink-0 flex flex-col items-center gap-1 p-3 rounded-xl border transition-colors ${
        favorited
          ? 'border-accent bg-accent/10 text-accent'
          : 'border-surface-dark text-muted hover:border-accent hover:text-accent'
      }`}
      aria-label={favorited ? '즐겨찾기 해제' : '즐겨찾기 추가'}
    >
      <Heart size={20} className={favorited ? 'fill-accent' : ''} />
      <span className="text-xs">{favorited ? '저장됨' : '저장'}</span>
    </button>
  )
}
