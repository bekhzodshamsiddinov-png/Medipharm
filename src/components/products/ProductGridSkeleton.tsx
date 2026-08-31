export function ProductGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-xl border border-brand-border bg-white">
          <div className="aspect-[4/3] w-full bg-brand-gray" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-1/3 rounded bg-brand-gray" />
            <div className="h-4 w-4/5 rounded bg-brand-gray" />
            <div className="h-3 w-full rounded bg-brand-gray" />
            <div className="h-3 w-2/3 rounded bg-brand-gray" />
          </div>
        </div>
      ))}
    </div>
  );
}
