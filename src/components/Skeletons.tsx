export function KpiSkeleton() {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div className="skeleton h-11 w-11 rounded-xl" />
        <div className="skeleton h-5 w-16 rounded" />
      </div>
      <div className="skeleton h-8 w-24 mt-4 rounded" />
      <div className="skeleton h-4 w-32 mt-2 rounded" />
      <div className="skeleton h-3 w-24 mt-1 rounded" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="card p-5">
      <div className="skeleton h-5 w-40 mb-4 rounded" />
      <div className="skeleton h-48 w-full rounded" />
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="card p-5">
      <div className="skeleton h-5 w-40 mb-4 rounded" />
      {[...Array(5)].map((_, i) => (
        <div key={i} className="skeleton h-12 w-full mb-2 rounded" />
      ))}
    </div>
  );
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="card p-5">
          <div className="flex items-start justify-between">
            <div className="skeleton h-5 w-3/4 rounded" />
            <div className="skeleton h-6 w-16 rounded-full" />
          </div>
          <div className="skeleton h-3 w-20 mt-2 rounded" />
          <div className="skeleton h-12 w-full mt-3 rounded" />
          <div className="skeleton h-9 w-32 mt-4 rounded-lg" />
        </div>
      ))}
    </div>
  );
}
