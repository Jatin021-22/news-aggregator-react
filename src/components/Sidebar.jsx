const Sidebar = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <aside className="glass-panel sticky top-24 hidden h-fit w-60 shrink-0 rounded-3xl p-4 lg:block">
      <h2 className="px-2 pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        Categories
      </h2>
      <div className="space-y-1.5">
        {categories.map((category) => (
          <button
            key={category.value}
            type="button"
            onClick={() => onCategoryChange(category.value)}
            className={`w-full rounded-2xl px-3 py-2.5 text-left text-sm transition-all duration-200 ${
              activeCategory === category.value
                ? 'bg-gradient-to-r from-indigo-100 to-violet-100 font-medium text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar
