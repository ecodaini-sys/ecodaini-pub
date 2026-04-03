import SearchContent from './SearchContent'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string; category?: string }>
}) {
  const { region, category } = await searchParams

  return (
    <div>
      <div className="bg-primary py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-xl font-bold text-white">식당 검색</h1>
          <p className="text-white/50 text-sm mt-1">비즈니스 조건으로 필터링하세요</p>
        </div>
      </div>
      <SearchContent initialRegion={region} initialCategory={category} />
    </div>
  )
}
