/**
 * ThemeToggle — Animated toggle switch for dark / light mode.
 */
function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      className="theme-toggle"
      onClick={() => setDarkMode(prev => !prev)}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={darkMode ? 'Light mode' : 'Dark mode'}
    >
      <span className={`theme-toggle-track ${darkMode ? 'dark' : 'light'}`}>
        <span className="theme-toggle-thumb">
          {darkMode ? '🌙' : '☀️'}
        </span>
      </span>
    </button>
  )
}

export default ThemeToggle
