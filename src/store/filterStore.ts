'use client'

import { create } from 'zustand'
import type {
  FilterState,
  Region,
  Category,
  PrivateRoomFilter,
  ParkingFilter,
  CorkageFilter,
  PartySizeFilter,
  BudgetFilter,
} from '@/types'

const defaultFilter: FilterState = {
  region: 'all',
  category: 'all',
  privateRoom: 'any',
  parking: 'any',
  corkage: 'any',
  partySize: 'any',
  budget: 'any',
}

interface FilterStore {
  filters: FilterState
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  setFilters: (partial: Partial<FilterState>) => void
  resetFilter: () => void
  activeFilterCount: () => number
}

export const useFilterStore = create<FilterStore>((set, get) => ({
  filters: defaultFilter,

  setFilter: (key, value) =>
    set((state) => ({ filters: { ...state.filters, [key]: value } })),

  setFilters: (partial) =>
    set((state) => ({ filters: { ...state.filters, ...partial } })),

  resetFilter: () => set({ filters: defaultFilter }),

  activeFilterCount: () => {
    const { filters } = get()
    let count = 0
    if (filters.region !== 'all') count++
    if (filters.category !== 'all') count++
    if (filters.privateRoom !== 'any') count++
    if (filters.parking !== 'any') count++
    if (filters.corkage !== 'any') count++
    if (filters.partySize !== 'any') count++
    if (filters.budget !== 'any') count++
    return count
  },
}))
