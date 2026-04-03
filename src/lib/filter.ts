import type { Restaurant, FilterState } from '@/types'

export function applyFilters(restaurants: Restaurant[], filters: FilterState): Restaurant[] {
  return restaurants.filter((r) => {
    const info = r.business_info

    // 지역
    if (filters.region !== 'all' && r.region !== filters.region) return false

    // 유형
    if (filters.category !== 'all' && r.category !== filters.category) return false

    // 프라이빗 룸
    if (filters.privateRoom === 'required' && !info.has_private_room) return false
    if (filters.privateRoom === 'available' && !info.has_private_room) return false

    // 주차
    if (filters.parking !== 'any' && info.parking_type !== filters.parking) return false

    // 콜키지
    if (filters.corkage === 'free' && !(info.corkage_available && info.corkage_fee === 0)) return false
    if (filters.corkage === 'paid' && !(info.corkage_available && (info.corkage_fee ?? 0) > 0)) return false
    if (filters.corkage === 'unavailable' && info.corkage_available) return false

    // 인원 (프라이빗 룸 기준)
    if (filters.partySize !== 'any' && info.has_private_room && info.private_room_max_people) {
      if (filters.partySize === 'small' && info.private_room_max_people < 2) return false
      if (filters.partySize === 'medium' && info.private_room_max_people < 5) return false
      if (filters.partySize === 'large' && info.private_room_max_people < 10) return false
    }

    // 예산
    if (filters.budget !== 'any') {
      const minPrice = r.price_per_person_min
      const maxPrice = r.price_per_person_max
      if (filters.budget === 'under5' && minPrice >= 50000) return false
      if (filters.budget === '5to10' && (maxPrice < 50000 || minPrice > 100000)) return false
      if (filters.budget === '10to20' && (maxPrice < 100000 || minPrice > 200000)) return false
      if (filters.budget === 'over20' && maxPrice < 200000) return false
    }

    return true
  })
}
