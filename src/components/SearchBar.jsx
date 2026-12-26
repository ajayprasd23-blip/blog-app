
function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search blogs by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {searchTerm && (
        <button onClick={() => setSearchTerm("")}>
          Clear Search
        </button>
      )}
    </div>
  );
}

export default SearchBar;
