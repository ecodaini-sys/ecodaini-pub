import type { RestaurantBusinessInfo } from '@/types'

export function calculateBusinessScore(
  info: RestaurantBusinessInfo,
  naverUrl?: string,
  kakaoUrl?: string
): number {
  let score = 0
  if (info.has_private_room) score += 30
  if (info.parking_type === 'dedicated') score += 25
  else if (info.parking_type === 'valet' || info.parking_type === 'nearby') score += 15
  if (info.corkage_available) score += 20
  if (naverUrl || kakaoUrl) score += 15
  if (!info.dress_code) score += 10
  return score
}

export function getScoreGrade(score: number): '★★★' | '★★' | '★' {
  if (score >= 85) return '★★★'
  if (score >= 65) return '★★'
  return '★'
}

export function getScoreLabel(score: number): string {
  if (score >= 85) return '최우수'
  if (score >= 65) return '우수'
  return '보통'
}
