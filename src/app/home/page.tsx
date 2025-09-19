export default function DashboardPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-6">
        Dashboard
      </h1>
      <div className="flex gap-2">
        {[...new Array(4)].map((_, idx) => (
          <div
            key={'dashboard-cards-' + idx}
            className="h-20 w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"
          ></div>
        ))}
      </div>
      <div className="flex flex-1 gap-2 mt-4">
        {[...new Array(2)].map((_, idx) => (
          <div
            key={'dashboard-content-' + idx}
            className="h-full w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"
          ></div>
        ))}
      </div>
    </>
  )
}