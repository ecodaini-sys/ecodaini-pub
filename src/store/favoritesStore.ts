'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { FavoriteItem } from '@/types'

interface FavoritesStore {
  favorites: FavoriteItem[]
  lists: string[]
  addFavorite: (restaurantId: string, listName?: string, memo?: string) => void
  removeFavorite: (restaurantId: string) => void
  updateFavorite: (restaurantId: string, updates: Partial<FavoriteItem>) => void
  isFavorite: (restaurantId: string) => boolean
  getFavoritesByList: (listName: string) => FavoriteItem[]
  addList: (listName: string) => void
  removeList: (listName: string) => void
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      lists: ['기본'],

      addFavorite: (restaurantId, listName = '기본', memo) => {
        if (get().isFavorite(restaurantId)) return
        set((state) => ({
          favorites: [
            ...state.favorites,
            {
              restaurantId,
              listName,
              memo,
              addedAt: new Date().toISOString(),
            },
          ],
        }))
      },

      removeFavorite: (restaurantId) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.restaurantId !== restaurantId),
        })),

      updateFavorite: (restaurantId, updates) =>
        set((state) => ({
          favorites: state.favorites.map((f) =>
            f.restaurantId === restaurantId ? { ...f, ...updates } : f
          ),
        })),

      isFavorite: (restaurantId) =>
        get().favorites.some((f) => f.restaurantId === restaurantId),

      getFavoritesByList: (listName) =>
        get().favorites.filter((f) => f.listName === listName),

      addList: (listName) =>
        set((state) => ({
          lists: state.lists.includes(listName)
            ? state.lists
            : [...state.lists, listName],
        })),

      removeList: (listName) =>
        set((state) => ({
          lists: state.lists.filter((l) => l !== listName),
          favorites: state.favorites.map((f) =>
            f.listName === listName ? { ...f, listName: '기본' } : f
          ),
        })),
    }),
    {
      name: 'biz-dining-favorites',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
