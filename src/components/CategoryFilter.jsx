
function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  return (
    <div className="category-filter">
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All Categories">All Categories</option>
        <option value="Technology">Technology</option>
        <option value="Education">Education</option>
        <option value="Lifestyle">Lifestyle</option>
        <option value="Travel">Travel</option>
      </select>
    </div>
  );
}

export default CategoryFilter;
