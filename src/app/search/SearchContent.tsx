'use client'

import { useEffect, useState, useCallback } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { useFilterStore } from '@/store/filterStore'
import { mockRestaurants } from '@/lib/mock-data'
import { applyFilters } from '@/lib/filter'
import RestaurantCard from '@/components/restaurant/RestaurantCard'
import FilterPanel from '@/components/filter/FilterPanel'
import FilterBottomSheet from '@/components/filter/FilterBottomSheet'
import type { FilterState } from '@/types'

interface Props {
  initialRegion?: string
  initialCategory?: string
}

export default function SearchContent({ initialRegion, initialCategory }: Props) {
  const { filters, setFilters, activeFilterCount } = useFilterStore()
  const [showSheet, setShowSheet] = useState(false)
  const [results, setResults] = useState(mockRestaurants)

  // 초기 URL params로 필터 설정
  useEffect(() => {
    const partial: Partial<FilterState> = {}
    if (initialRegion) partial.region = initialRegion as FilterState['region']
    if (initialCategory) partial.category = initialCategory as FilterState['category']
    if (Object.keys(partial).length > 0) setFilters(partial)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // 필터 변경 시 결과 업데이트 (debounce 300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setResults(applyFilters(mockRestaurants, filters))
    }, 300)
    return () => clearTimeout(timer)
  }, [filters])

  const count = activeFilterCount()

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* 모바일: 필터 버튼 */}
      <div className="md:hidden mb-4 flex items-center gap-3">
        <button
          onClick={() => setShowSheet(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/20 text-sm font-medium text-primary bg-white hover:bg-surface transition-colors"
        >
          <SlidersHorizontal size={16} />
          필터{count > 0 && <span className="bg-accent text-primary text-xs px-1.5 py-0.5 rounded-full font-bold">{count}</span>}
        </button>
        <p className="text-sm text-muted">총 {results.length}개 식당</p>
      </div>

      <div className="flex gap-6">
        {/* 데스크탑: 좌측 필터 패널 */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <FilterPanel className="sticky top-20" />
        </aside>

        {/* 결과 목록 */}
        <div className="flex-1 min-w-0">
          <div className="hidden md:flex items-center justify-between mb-4">
            <p className="text-sm text-muted">
              총 <span className="font-semibold text-primary">{results.length}</span>개 식당
            </p>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {results.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-4xl mb-4">🔍</p>
              <p className="font-semibold text-primary mb-2">조건에 맞는 식당이 없습니다</p>
              <p className="text-sm text-muted">필터를 조정해보세요.</p>
            </div>
          )}
        </div>
      </div>

      {/* 모바일 필터 바텀시트 */}
      <FilterBottomSheet open={showSheet} onClose={() => setShowSheet(false)} />
    </div>
  )
}
