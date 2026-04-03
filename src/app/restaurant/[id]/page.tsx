import { notFound } from 'next/navigation'
import { MapPin, Clock, Calendar } from 'lucide-react'
import { getRestaurantById } from '@/lib/mock-data'
import { getScoreGrade } from '@/lib/scoring'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'
import BusinessInfoBadges from '@/components/restaurant/BusinessInfoBadges'
import ReservationButtons from '@/components/restaurant/ReservationButtons'
import FavoriteButton from './FavoriteButton'

const CATEGORY_LABELS: Record<string, string> = {
  한식고급: '한식 고급',
  일식오마카세: '일식/오마카세',
  파인다이닝: '파인다이닝',
  와인바비스트로: '와인바/비스트로',
  호텔레스토랑: '호텔 레스토랑',
}

const REGION_LABELS: Record<string, string> = {
  강남서초: '강남/서초',
  성수한남: '성수/한남',
  종로광화문: '종로/광화문',
  여의도마포: '여의도/마포',
  기타전국: '기타 전국',
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const restaurant = getRestaurantById(id)

  if (!restaurant) notFound()

  const info = restaurant.business_info
  const priceRange = `${(restaurant.price_per_person_min / 10000).toFixed(0)}~${(restaurant.price_per_person_max / 10000).toFixed(0)}만원`

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      {/* 헤더 */}
      <div className="bg-white rounded-2xl border border-surface-dark p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <Badge variant="default">{CATEGORY_LABELS[restaurant.category] ?? restaurant.category}</Badge>
              <Badge variant="muted">{REGION_LABELS[restaurant.region] ?? restaurant.region}</Badge>
            </div>
            <h1 className="text-2xl font-bold text-primary mb-1">{restaurant.name}</h1>
            {restaurant.description && (
              <p className="text-sm text-muted leading-relaxed">{restaurant.description}</p>
            )}
          </div>
          <FavoriteButton restaurantId={restaurant.id} />
        </div>

        <div className="mt-4 pt-4 border-t border-surface-dark grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-muted mb-0.5">인당 가격</p>
            <p className="font-semibold text-primary">{priceRange}</p>
          </div>
          {restaurant.representative_menu && (
            <div>
              <p className="text-xs text-muted mb-0.5">대표 메뉴</p>
              <p className="font-medium text-primary">{restaurant.representative_menu}</p>
            </div>
          )}
        </div>
      </div>

      {/* 비즈니스 적합도 */}
      <div className="bg-primary rounded-2xl p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs mb-1">비즈니스 적합도</p>
            <div className="flex items-center gap-3">
              <span className="text-accent text-2xl font-bold">
                {getScoreGrade(info.business_score)}
              </span>
              <span className="text-white font-bold text-xl">{info.business_score}점</span>
            </div>
          </div>
          <div className="text-right text-xs text-white/50 space-y-1">
            <p>프라이빗 룸: {info.has_private_room ? '+30' : '+0'}</p>
            <p>주차: {info.parking_type === 'dedicated' ? '+25' : (info.parking_type !== 'none' ? '+15' : '+0')}</p>
            <p>콜키지: {info.corkage_available ? '+20' : '+0'}</p>
            <p>온라인 예약: {(restaurant.naver_reservation_url || restaurant.kakao_reservation_url) ? '+15' : '+0'}</p>
            <p>드레스코드 없음: {!info.dress_code ? '+10' : '+0'}</p>
          </div>
        </div>
      </div>

      {/* 비즈니스 접대 핵심 정보 */}
      <div className="bg-white rounded-2xl border border-surface-dark p-5">
        <h2 className="font-bold text-primary mb-4 flex items-center gap-2">
          <span className="text-accent">★</span> 비즈니스 접대 핵심 정보
        </h2>

        <div className="space-y-4">
          {/* 프라이빗 룸 */}
          <div className="border-b border-surface-dark pb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🚪</span>
              <span className="font-semibold text-primary">프라이빗 룸</span>
            </div>
            {info.has_private_room ? (
              <div className="text-sm text-muted space-y-1 pl-7">
                {info.private_room_count && <p>룸 수: {info.private_room_count}개</p>}
                {info.private_room_min_people && info.private_room_max_people && (
                  <p>수용 인원: {info.private_room_min_people}~{info.private_room_max_people}인</p>
                )}
                {info.private_room_min_spend && (
                  <p>최소 주문: {info.private_room_min_spend.toLocaleString()}원</p>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted pl-7">프라이빗 룸 없음</p>
            )}
          </div>

          {/* 주차 */}
          <div className="border-b border-surface-dark pb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🚗</span>
              <span className="font-semibold text-primary">주차</span>
            </div>
            <div className="text-sm text-muted pl-7 space-y-1">
              {info.parking_type === 'dedicated' && (
                <p>전용 주차장 {info.parking_capacity ? `${info.parking_capacity}대` : ''}</p>
              )}
              {info.parking_type === 'valet' && <p>발렛파킹 가능</p>}
              {info.parking_type === 'nearby' && <p>인근 공영주차장 이용</p>}
              {info.parking_type === 'none' && <p>주차 불가</p>}
            </div>
          </div>

          {/* 콜키지 */}
          <div className="border-b border-surface-dark pb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🍷</span>
              <span className="font-semibold text-primary">콜키지</span>
            </div>
            <div className="text-sm text-muted pl-7 space-y-1">
              {info.corkage_available ? (
                <>
                  <p>{info.corkage_fee === 0 ? '무료' : info.corkage_fee ? `병당 ${info.corkage_fee.toLocaleString()}원` : '가능'}</p>
                  {info.corkage_note && <p>{info.corkage_note}</p>}
                </>
              ) : (
                <p>콜키지 불가</p>
              )}
            </div>
          </div>

          {/* 드레스코드 */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">👔</span>
              <span className="font-semibold text-primary">드레스코드</span>
            </div>
            <div className="text-sm text-muted pl-7">
              {info.dress_code ? (
                <p>{info.dress_code_note ?? '드레스코드 있음'}</p>
              ) : (
                <p>드레스코드 없음</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 기본 정보 */}
      <div className="bg-white rounded-2xl border border-surface-dark p-5">
        <h2 className="font-bold text-primary mb-4">기본 정보</h2>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3">
            <MapPin size={16} className="text-muted flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-primary">{restaurant.address}</p>
              {info.subway_station && (
                <p className="text-muted mt-0.5">
                  {info.subway_station} 도보 {info.subway_walk_minutes}분
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <Clock size={16} className="text-muted flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-primary">{restaurant.business_hours}</p>
              <p className="text-muted mt-0.5">휴무: {restaurant.closed_days}</p>
            </div>
          </div>
          {restaurant.business_info.reservation_required && (
            <div className="flex gap-3">
              <Calendar size={16} className="text-muted flex-shrink-0 mt-0.5" />
              <p className="text-primary">예약 필수</p>
            </div>
          )}
        </div>
      </div>

      {/* 예약 */}
      <div className="bg-white rounded-2xl border border-surface-dark p-5">
        <h2 className="font-bold text-primary mb-4">예약하기</h2>
        <ReservationButtons restaurant={restaurant} />
      </div>
    </div>
  )
}
