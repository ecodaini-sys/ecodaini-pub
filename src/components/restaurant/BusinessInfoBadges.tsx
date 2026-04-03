import type { RestaurantBusinessInfo } from '@/types'

interface Props {
  info: RestaurantBusinessInfo
  compact?: boolean
}

export default function BusinessInfoBadges({ info, compact = false }: Props) {
  const parkingLabel = () => {
    switch (info.parking_type) {
      case 'dedicated':
        return info.parking_capacity
          ? `전용주차 ${info.parking_capacity}대`
          : '전용주차'
      case 'valet':
        return '발렛파킹'
      case 'nearby':
        return '인근주차'
      case 'none':
        return '주차 없음'
    }
  }

  const corkageLabel = () => {
    if (!info.corkage_available) return '콜키지 불가'
    if (info.corkage_fee === 0) return '콜키지 무료'
    if (info.corkage_fee) return `콜키지 ${info.corkage_fee.toLocaleString()}원/병`
    return '콜키지 가능'
  }

  const reservationLabel = () => {
    const types = info.reservation_types
    if (types.includes('naver') || types.includes('kakao')) return '온라인 예약'
    if (types.includes('phone')) return '전화 예약'
    return '현장 방문'
  }

  const items = [
    {
      icon: '🚪',
      label: info.has_private_room
        ? info.private_room_max_people
          ? `프라이빗 룸 (최대 ${info.private_room_max_people}인)`
          : '프라이빗 룸 있음'
        : '프라이빗 룸 없음',
      ok: info.has_private_room,
    },
    {
      icon: '🚗',
      label: parkingLabel(),
      ok: info.parking_type !== 'none',
    },
    {
      icon: '🍷',
      label: corkageLabel(),
      ok: info.corkage_available,
    },
    {
      icon: '📅',
      label: reservationLabel(),
      ok: true,
    },
  ]

  if (compact) {
    return (
      <div className="space-y-1">
        {items.map((item) => (
          <div key={item.icon} className="flex items-center gap-1.5 text-xs text-muted">
            <span>{item.icon}</span>
            <span className={item.ok ? 'text-primary' : 'text-muted line-through'}>{item.label}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-2">
      {items.map((item) => (
        <div
          key={item.icon}
          className="flex items-center gap-2 text-sm"
        >
          <span className="text-base">{item.icon}</span>
          <span className={item.ok ? 'text-primary font-medium' : 'text-muted'}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  )
}
