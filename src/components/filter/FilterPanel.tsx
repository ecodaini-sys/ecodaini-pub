'use client'

import { useFilterStore } from '@/store/filterStore'
import type { FilterState, Region, Category } from '@/types'
import Button from '@/components/ui/Button'

const REGIONS: { value: Region | 'all'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: '강남서초', label: '강남/서초' },
  { value: '성수한남', label: '성수/한남' },
  { value: '종로광화문', label: '종로/광화문' },
  { value: '여의도마포', label: '여의도/마포' },
  { value: '기타전국', label: '기타 전국' },
]

const CATEGORIES: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: '한식고급', label: '한식 고급' },
  { value: '일식오마카세', label: '일식/오마카세' },
  { value: '파인다이닝', label: '파인다이닝' },
  { value: '와인바비스트로', label: '와인바/비스트로' },
  { value: '호텔레스토랑', label: '호텔 레스토랑' },
]

type SelectGroupProps<T extends string> = {
  label: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

function SelectGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: SelectGroupProps<T>) {
  return (
    <div>
      <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-2">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              value === opt.value
                ? 'bg-primary text-white'
                : 'bg-surface border border-surface-dark text-primary hover:border-primary/40'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

interface Props {
  className?: string
}

export default function FilterPanel({ className }: Props) {
  const { filters, setFilter, resetFilter, activeFilterCount } = useFilterStore()
  const count = activeFilterCount()

  return (
    <div className={`bg-white rounded-2xl border border-surface-dark p-5 space-y-5 ${className ?? ''}`}>
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-primary">필터</h2>
        {count > 0 && (
          <Button variant="ghost" size="sm" onClick={resetFilter} className="text-muted text-xs">
            초기화
          </Button>
        )}
      </div>

      <SelectGroup
        label="지역"
        options={REGIONS}
        value={filters.region}
        onChange={(v) => setFilter('region', v)}
      />

      <SelectGroup
        label="음식 유형"
        options={CATEGORIES}
        value={filters.category}
        onChange={(v) => setFilter('category', v)}
      />

      <SelectGroup
        label="프라이빗 룸"
        options={[
          { value: 'any', label: '무관' },
          { value: 'required', label: '필수' },
          { value: 'available', label: '있으면 좋음' },
        ]}
        value={filters.privateRoom}
        onChange={(v) => setFilter('privateRoom', v)}
      />

      <SelectGroup
        label="주차"
        options={[
          { value: 'any', label: '무관' },
          { value: 'dedicated', label: '전용주차' },
          { value: 'valet', label: '발렛' },
          { value: 'nearby', label: '인근주차' },
        ]}
        value={filters.parking}
        onChange={(v) => setFilter('parking', v)}
      />

      <SelectGroup
        label="콜키지"
        options={[
          { value: 'any', label: '무관' },
          { value: 'free', label: '무료' },
          { value: 'paid', label: '유료 가능' },
          { value: 'unavailable', label: '불가' },
        ]}
        value={filters.corkage}
        onChange={(v) => setFilter('corkage', v)}
      />

      <SelectGroup
        label="인원"
        options={[
          { value: 'any', label: '무관' },
          { value: 'small', label: '2~4인' },
          { value: 'medium', label: '5~10인' },
          { value: 'large', label: '10인 이상' },
        ]}
        value={filters.partySize}
        onChange={(v) => setFilter('partySize', v)}
      />

      <SelectGroup
        label="예산 (인당)"
        options={[
          { value: 'any', label: '무관' },
          { value: 'under5', label: '5만원 이하' },
          { value: '5to10', label: '5~10만원' },
          { value: '10to20', label: '10~20만원' },
          { value: 'over20', label: '20만원 이상' },
        ]}
        value={filters.budget}
        onChange={(v) => setFilter('budget', v)}
      />
    </div>
  )
}
