import { useState, useEffect, useCallback } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import AddNote from './components/AddNote'
import NotesList from './components/NotesList'
import Toast from './components/Toast'
import ConfirmDialog from './components/ConfirmDialog'

/**
 * App — Root component for Smart Notes Keeper.
 * Manages global state: notes, theme, search, filters, sorting,
 * toast notifications, and the confirmation dialog.
 */
function App() {
  // ─── Theme ──────────────────────────────────────────────
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('smartnotes-theme')
    return saved ? saved === 'dark' : true          // default dark
  })

  // ─── Notes ──────────────────────────────────────────────
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('smartnotes-data')
    return saved ? JSON.parse(saved) : []
  })

  // ─── UI state ───────────────────────────────────────────
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')    // newest | oldest
  const [editingNote, setEditingNote] = useState(null)
  const [showAddNote, setShowAddNote] = useState(false)

  // ─── Toast notifications ───────────────────────────────
  const [toasts, setToasts] = useState([])

  // ─── Confirm dialog ────────────────────────────────────
  const [confirmDialog, setConfirmDialog] = useState({ open: false, noteId: null })

  // ─── Persist notes & theme ─────────────────────────────
  useEffect(() => {
    localStorage.setItem('smartnotes-data', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem('smartnotes-theme', darkMode ? 'dark' : 'light')
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  // ─── Toast helper ──────────────────────────────────────
  const pushToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  // ─── CRUD helpers ──────────────────────────────────────
  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      pinned: false,
    }
    setNotes(prev => [newNote, ...prev])
    setShowAddNote(false)
    pushToast('Note added successfully!')
  }

  const updateNote = (updated) => {
    setNotes(prev => prev.map(n => (n.id === updated.id ? { ...n, ...updated } : n)))
    setEditingNote(null)
    setShowAddNote(false)
    pushToast('Note updated!', 'info')
  }

  const requestDelete = (id) => {
    setConfirmDialog({ open: true, noteId: id })
  }

  const confirmDelete = () => {
    setNotes(prev => prev.filter(n => n.id !== confirmDialog.noteId))
    setConfirmDialog({ open: false, noteId: null })
    pushToast('Note deleted', 'error')
  }

  const cancelDelete = () => setConfirmDialog({ open: false, noteId: null })

  const togglePin = (id) => {
    setNotes(prev => prev.map(n => (n.id === id ? { ...n, pinned: !n.pinned } : n)))
  }

  const startEdit = (note) => {
    setEditingNote(note)
    setShowAddNote(true)
    // Scroll to top so the form is visible
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ─── Filter, search & sort ────────────────────────────
  const filteredNotes = notes
    .filter(n => {
      const matchesSearch =
        n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCat = activeCategory === 'All' || n.category === activeCategory
      return matchesSearch && matchesCat
    })
    .sort((a, b) => {
      // Pinned notes always first
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
      const da = new Date(a.createdAt)
      const db = new Date(b.createdAt)
      return sortOrder === 'newest' ? db - da : da - db
    })

  // ─── Counts for category badges ───────────────────────
  const categoryCounts = {
    All: notes.length,
    Study: notes.filter(n => n.category === 'Study').length,
    Personal: notes.filter(n => n.category === 'Personal').length,
    Work: notes.filter(n => n.category === 'Work').length,
    Important: notes.filter(n => n.category === 'Important').length,
  }

  // ─── Render ────────────────────────────────────────────
  return (
    <div className="app">
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        totalNotes={notes.length}
      />

      <main className="main-content">
        {/* Toolbar: Search + Filters + Sort */}
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          categoryCounts={categoryCounts}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          showAddNote={showAddNote}
          setShowAddNote={() => {
            setEditingNote(null)
            setShowAddNote(prev => !prev)
          }}
        />

        {/* Add / Edit form (collapsible) */}
        {showAddNote && (
          <AddNote
            onAdd={addNote}
            onUpdate={updateNote}
            editingNote={editingNote}
            onCancel={() => { setShowAddNote(false); setEditingNote(null) }}
          />
        )}

        {/* Notes grid */}
        <NotesList
          notes={filteredNotes}
          onDelete={requestDelete}
          onEdit={startEdit}
          onTogglePin={togglePin}
          searchTerm={searchTerm}
        />
      </main>

      {/* Toast container */}
      <div className="toast-container">
        {toasts.map(t => (
          <Toast key={t.id} message={t.message} type={t.type} />
        ))}
      </div>

      {/* Delete confirmation */}
      {confirmDialog.open && (
        <ConfirmDialog
          message="Are you sure you want to delete this note? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  )
}

export default App
