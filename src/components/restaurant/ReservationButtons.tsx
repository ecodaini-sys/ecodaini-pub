'use client'

import { useState } from 'react'
import { Phone, ExternalLink, ClipboardList, X } from 'lucide-react'
import type { Restaurant } from '@/types'
import Button from '@/components/ui/Button'

interface Props {
  restaurant: Restaurant
}

const CHECKLIST = [
  '프라이빗 룸 지정 요청 (룸 번호 또는 인원 기준)',
  '콜키지 사전 고지 (반입 주류 종류 및 병수)',
  '주차 예약 또는 발렛 이용 여부 확인',
  '최소 주문 금액 / 선입금 여부 확인',
  '식사 목적 및 특별 요청 사항 안내',
]

export default function ReservationButtons({ restaurant }: Props) {
  const [showChecklist, setShowChecklist] = useState(false)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {restaurant.naver_reservation_url && (
          <a
            href={restaurant.naver_reservation_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#03C75A] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <ExternalLink size={15} />
            네이버 예약
          </a>
        )}
        {restaurant.kakao_reservation_url && (
          <a
            href={restaurant.kakao_reservation_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FEE500] text-[#3A1D1D] text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <ExternalLink size={15} />
            카카오 예약
          </a>
        )}
        {restaurant.business_info.reservation_types.includes('phone') && (
          <a
            href={`tel:${restaurant.phone}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-primary/20 text-primary text-sm font-medium hover:bg-surface-dark transition-colors"
          >
            <Phone size={15} />
            {restaurant.phone}
          </a>
        )}
      </div>

      <button
        onClick={() => setShowChecklist(true)}
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-primary transition-colors"
      >
        <ClipboardList size={15} />
        예약 전 체크리스트 확인
      </button>

      {showChecklist && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-primary">예약 전 체크리스트</h3>
              <button
                onClick={() => setShowChecklist(false)}
                className="text-muted hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>
            <ul className="space-y-3">
              {CHECKLIST.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-primary">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 border-accent flex items-center justify-center text-accent text-xs font-bold">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Button
              className="w-full mt-5"
              onClick={() => setShowChecklist(false)}
            >
              확인했습니다
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
