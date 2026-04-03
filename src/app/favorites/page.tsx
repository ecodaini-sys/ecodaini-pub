import FavoritesContent from './FavoritesContent'

export default function FavoritesPage() {
  return (
    <div>
      <div className="bg-primary py-6 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-xl font-bold text-white">즐겨찾기</h1>
          <p className="text-white/50 text-sm mt-1">나만의 비즈니스 다이닝 리스트</p>
        </div>
      </div>
      <FavoritesContent />
    </div>
  )
}
