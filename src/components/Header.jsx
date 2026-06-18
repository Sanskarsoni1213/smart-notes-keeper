import ThemeToggle from './ThemeToggle'

/**
 * Header — Top navigation bar.
 * Shows the app brand, note count, and the dark/light toggle.
 */
function Header({ darkMode, setDarkMode, totalNotes }) {
  return (
    <header className="header">
      <div className="header-inner">
        {/* Brand */}
        <div className="header-brand">
          <span className="header-icon">📝</span>
          <div>
            <h1 className="header-title">Smart Notes</h1>
            <p className="header-subtitle">
              {totalNotes === 0
                ? 'Start capturing your ideas'
                : `${totalNotes} note${totalNotes !== 1 ? 's' : ''} saved`}
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="header-actions">
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>
      </div>
    </header>
  )
}

export default Header
