/**
 * SearchBar — Combined toolbar with search input, category filter pills,
 * sort selector, and the "Add Note" button.
 */

const CATEGORIES = ['All', 'Study', 'Personal', 'Work', 'Important']

// Emoji icons for each category
const CATEGORY_ICONS = {
  All: '📋',
  Study: '📚',
  Personal: '👤',
  Work: '💼',
  Important: '⭐',
}

function SearchBar({
  searchTerm,
  setSearchTerm,
  activeCategory,
  setActiveCategory,
  categoryCounts,
  sortOrder,
  setSortOrder,
  showAddNote,
  setShowAddNote,
}) {
  return (
    <div className="toolbar">
      {/* Row 1: Search + Add button */}
      <div className="toolbar-top">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search notes by title or content…"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="search-clear" onClick={() => setSearchTerm('')} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>

        <button
          className={`btn btn-primary add-note-btn ${showAddNote ? 'active' : ''}`}
          onClick={setShowAddNote}
        >
          <span className="btn-icon">{showAddNote ? '✕' : '+'}</span>
          <span className="btn-label">{showAddNote ? 'Close' : 'New Note'}</span>
        </button>
      </div>

      {/* Row 2: Category pills + Sort */}
      <div className="toolbar-bottom">
        <div className="category-pills">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`pill ${activeCategory === cat ? 'pill-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              <span className="pill-icon">{CATEGORY_ICONS[cat]}</span>
              {cat}
              <span className="pill-count">{categoryCounts[cat]}</span>
            </button>
          ))}
        </div>

        <select
          className="sort-select"
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value)}
        >
          <option value="newest">⬇ Newest first</option>
          <option value="oldest">⬆ Oldest first</option>
        </select>
      </div>
    </div>
  )
}

export default SearchBar
