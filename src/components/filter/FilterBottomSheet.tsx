'use client'

import { X } from 'lucide-react'
import FilterPanel from './FilterPanel'
import Button from '@/components/ui/Button'
import { useFilterStore } from '@/store/filterStore'

interface Props {
  open: boolean
  onClose: () => void
}

export default function FilterBottomSheet({ open, onClose }: Props) {
  const { activeFilterCount } = useFilterStore()
  const count = activeFilterCount()

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-surface rounded-t-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface border-b border-surface-dark px-5 py-4 flex items-center justify-between">
          <h2 className="font-bold text-primary">필터 설정</h2>
          <button onClick={onClose} className="text-muted hover:text-primary">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 pb-6">
          <FilterPanel />
        </div>

        <div className="sticky bottom-0 bg-surface border-t border-surface-dark p-4">
          <Button className="w-full" onClick={onClose}>
            {count > 0 ? `필터 ${count}개 적용하기` : '결과 보기'}
          </Button>
        </div>
      </div>
    </div>
  )
}
