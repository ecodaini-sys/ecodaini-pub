'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Plus, Trash2, Search } from 'lucide-react'
import { useFavoritesStore } from '@/store/favoritesStore'
import { getRestaurantById } from '@/lib/mock-data'
import RestaurantCard from '@/components/restaurant/RestaurantCard'
import Button from '@/components/ui/Button'

export default function FavoritesContent() {
  const { favorites, lists, addList, removeList, getFavoritesByList } = useFavoritesStore()
  const [activeList, setActiveList] = useState('기본')
  const [newListName, setNewListName] = useState('')
  const [showNewList, setShowNewList] = useState(false)

  const currentFavorites = getFavoritesByList(activeList)
  const currentRestaurants = currentFavorites
    .map((f) => getRestaurantById(f.restaurantId))
    .filter(Boolean)

  const handleAddList = () => {
    const name = newListName.trim()
    if (!name) return
    addList(name)
    setActiveList(name)
    setNewListName('')
    setShowNewList(false)
  }

  if (favorites.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <Heart size={48} className="mx-auto text-surface-dark mb-4" />
        <p className="font-semibold text-primary mb-2">즐겨찾기가 비어있습니다</p>
        <p className="text-sm text-muted mb-6">식당 상세 페이지에서 ♡를 눌러 저장하세요</p>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary-light transition-colors"
        >
          <Search size={16} />
          식당 찾아보기
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* 리스트 탭 */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        {lists.map((list) => (
          <button
            key={list}
            onClick={() => setActiveList(list)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeList === list
                ? 'bg-primary text-white'
                : 'bg-white border border-surface-dark text-primary hover:border-primary/40'
            }`}
          >
            {list}
            <span className="ml-1.5 text-xs opacity-60">
              {getFavoritesByList(list).length}
            </span>
          </button>
        ))}
        <button
          onClick={() => setShowNewList(true)}
          className="flex-shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm text-muted border border-dashed border-muted-light hover:border-primary hover:text-primary transition-colors"
        >
          <Plus size={14} />
          새 리스트
        </button>
      </div>

      {/* 새 리스트 입력 */}
      {showNewList && (
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddList()}
            placeholder="리스트 이름 (예: 강남 단골)"
            className="flex-1 px-3 py-2 text-sm border border-surface-dark rounded-lg focus:outline-none focus:border-accent"
            autoFocus
          />
          <Button size="sm" onClick={handleAddList}>추가</Button>
          <Button size="sm" variant="ghost" onClick={() => setShowNewList(false)}>취소</Button>
        </div>
      )}

      {/* 식당 목록 */}
      {currentRestaurants.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentRestaurants.map((restaurant) =>
            restaurant ? (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ) : null
          )}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted text-sm">이 리스트에 저장된 식당이 없습니다.</p>
        </div>
      )}
    </div>
  )
}
