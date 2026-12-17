import "./courses-filter.css";

function CoursesFilter({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  isSpecialFilter,
  setIsSpecialFilter,
}) {
  const isDefaultFilters =
    search === "" && typeFilter === "all" && isSpecialFilter === false;

  function resetFilters() {
    setSearch("");
    setTypeFilter("all");
    setIsSpecialFilter(false);
  }

  return (
    <div className="courses-search">
      <label className="courses-search-label" htmlFor="search">
        Search Courses
      </label>

      <div className="courses-search-controls">
        <input
          className="courses-search-input"
          type="text"
          id="search"
          placeholder="Enter Course Title"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          className="courses-search-select"
          aria-label="Filter Courses By Price"
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="all">All Courses</option>
          <option value="free">Free Courses</option>
          <option value="paid">Paid Courses</option>
        </select>

        <label htmlFor="special-filter" className="courses-special-filter">
          <input
            type="checkbox"
            name=""
            id="special-filter"
            checked={isSpecialFilter}
            onChange={(e) => setIsSpecialFilter(e.target.checked)}
          />
          Special Courses Only
        </label>

        <button
          className="courses-reset"
          type="reset"
          disabled={isDefaultFilters}
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default CoursesFilter;
