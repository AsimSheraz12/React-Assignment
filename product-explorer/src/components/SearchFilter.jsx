export default function SearchFilter({ search, onSearch, categories, category, onCategory }) {
  return (
    <div className="row g-2 mb-4">
      <div className="col-md-8">
        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <div className="col-md-4">
        <select
          className="form-select text-capitalize"
          value={category}
          onChange={(e) => onCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
