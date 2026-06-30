interface LoadingSkeletonProps {
  rows?: number
  type?: 'table' | 'card' | 'text'
}

export default function LoadingSkeleton({ rows = 5, type = 'table' }: LoadingSkeletonProps) {
  if (type === 'card') {
    return (
      <div className="animate-fade-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-gray-200 shimmer-bg" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-16 rounded bg-gray-200 shimmer-bg" />
                <div className="h-5 w-10 rounded bg-gray-200 shimmer-bg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (type === 'table') {
    return (
      <div className="animate-fade-in bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-100">
          <div className="px-4 py-3 bg-gray-50/50 flex gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-3 w-16 rounded bg-gray-200 shimmer-bg" />
            ))}
          </div>
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="px-4 py-3 flex items-center gap-4">
              <div className="w-4 h-4 rounded bg-gray-200 shimmer-bg" />
              <div className="flex-1 h-4 rounded bg-gray-200 shimmer-bg" />
              <div className="h-4 w-20 rounded bg-gray-200 shimmer-bg" />
              <div className="h-5 w-14 rounded-full bg-gray-200 shimmer-bg" />
              <div className="h-4 w-24 rounded bg-gray-200 shimmer-bg" />
              <div className="h-4 w-24 rounded bg-gray-200 shimmer-bg" />
              <div className="flex gap-1">
                <div className="w-7 h-7 rounded-lg bg-gray-200 shimmer-bg" />
                <div className="w-7 h-7 rounded-lg bg-gray-200 shimmer-bg" />
                <div className="w-7 h-7 rounded-lg bg-gray-200 shimmer-bg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-4 rounded bg-gray-200 shimmer-bg" style={{ width: `${85 - i * 7}%` }} />
      ))}
    </div>
  )
}
