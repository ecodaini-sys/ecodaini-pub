export type Region =
  | '강남서초'
  | '성수한남'
  | '종로광화문'
  | '여의도마포'
  | '기타전국'

export type Category =
  | '한식고급'
  | '일식오마카세'
  | '파인다이닝'
  | '와인바비스트로'
  | '호텔레스토랑'

export type ParkingType = 'dedicated' | 'valet' | 'nearby' | 'none'

export type ReservationType = 'phone' | 'naver' | 'kakao' | 'walkin'

export type PrivateRoomFilter = 'required' | 'available' | 'any'
export type ParkingFilter = ParkingType | 'any'
export type CorkageFilter = 'free' | 'paid' | 'unavailable' | 'any'
export type PartySizeFilter = 'small' | 'medium' | 'large' | 'any'
export type BudgetFilter = 'under5' | '5to10' | '10to20' | 'over20' | 'any'

export interface RestaurantBusinessInfo {
  has_private_room: boolean
  private_room_count?: number
  private_room_min_people?: number
  private_room_max_people?: number
  private_room_min_spend?: number
  parking_type: ParkingType
  parking_capacity?: number
  corkage_available: boolean
  corkage_fee?: number // 0 = 무료
  corkage_note?: string
  reservation_required: boolean
  reservation_types: ReservationType[]
  dress_code: boolean
  dress_code_note?: string
  subway_station?: string
  subway_walk_minutes?: number
  business_score: number
  wine_selection?: string
}

export interface Restaurant {
  id: string
  name: string
  category: Category
  region: Region
  address: string
  phone: string
  business_hours: string
  closed_days: string
  price_per_person_min: number
  price_per_person_max: number
  naver_reservation_url?: string
  kakao_reservation_url?: string
  representative_menu?: string
  description?: string
  business_info: RestaurantBusinessInfo
}

export interface FilterState {
  region: Region | 'all'
  category: Category | 'all'
  privateRoom: PrivateRoomFilter
  parking: ParkingFilter
  corkage: CorkageFilter
  partySize: PartySizeFilter
  budget: BudgetFilter
}

export interface FavoriteItem {
  restaurantId: string
  listName: string
  memo?: string
  visitedAt?: string
  partySize?: number
  addedAt: string
}

export interface FavoritesState {
  favorites: FavoriteItem[]
  lists: string[]
}
