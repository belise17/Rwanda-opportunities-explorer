
function OpportunityFilters({
  search,
  setSearch,
  category,
  setCategory,
  availableOnly,
  setAvailableOnly,
  savedOnly,
  setSavedOnly,
  sortBy,
  setSortBy,
  onReset,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">

      {/* Search */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Search opportunities
        </label>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or city..."
          className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Category and Sorting */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-white"
          >
            <option value="All">All Categories</option>
            <option value="Workshops">Workshops</option>
            <option value="Career Events">Career Events</option>
            <option value="Community Activities">
              Community Activities
            </option>
            <option value="Short Courses">Short Courses</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Sort by
          </label>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-white"
          >
            <option value="date">Date</option>
            <option value="title">Title (A-Z)</option>
            <option value="seats">Available Seats</option>
          </select>
        </div>

      </div>

      {/* Checkbox Filters */}
      <div className="flex flex-wrap gap-6">

        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
            className="accent-emerald-600 w-4 h-4"
          />
          Available only
        </label>

        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(e) => setSavedOnly(e.target.checked)}
            className="accent-emerald-600 w-4 h-4"
          />
          Saved only
        </label>

      </div>

      {/* Reset */}
      <div className="flex justify-end">
        <button
          onClick={onReset}
          className="px-5 py-2 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition-colors"
        >
          Reset Filters
        </button>
      </div>

    </div>
  );
}

export default OpportunityFilters;
