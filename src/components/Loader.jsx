const LoaderCard = () => (
  <div className="overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-4 shadow-soft">
    <div className="skeleton h-52 w-full" />
    <div className="mt-4 space-y-3">
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-5/6" />
      <div className="mt-4 flex justify-between">
        <div className="skeleton h-6 w-20 rounded-full" />
        <div className="skeleton h-4 w-24" />
      </div>
    </div>
  </div>
)

const Loader = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <LoaderCard key={index} />
      ))}
    </div>
  )
}

export default Loader
