const Navbar = ({
  categories,
  activeCategory,
  searchValue,
  onSearchInput,
  onSearchSubmit,
  onCategoryChange,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 md:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-700">
            <span className="font-bold">N</span>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Real-Time</p>
            <h1 className="text-lg font-semibold text-ink">News Portal</h1>
          </div>
        </div>

        <nav className="hidden flex-wrap items-center gap-2 xl:flex">
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              onClick={() => onCategoryChange(category.value)}
              className={`rounded-full px-3 py-1.5 text-sm transition-all duration-200 ${
                activeCategory === category.value
                  ? 'bg-gradient-to-r from-indigo-100 to-violet-100 text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:bg-white hover:text-slate-900'
              }`}
            >
              {category.label}
            </button>
          ))}
        </nav>

        <form onSubmit={onSearchSubmit} className="glass-panel flex w-full max-w-lg items-center gap-2 rounded-2xl p-2">
          <span className="pl-2 text-slate-400">🔎</span>
          <input
            value={searchValue}
            onChange={(event) => onSearchInput(event.target.value)}
            placeholder="Search stories, companies, topics..."
            className="w-full bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2.5 text-sm font-medium text-white transition duration-200 hover:shadow-md"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  )
}

export default Navbar
