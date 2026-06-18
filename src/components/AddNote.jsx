import { useState, useEffect } from 'react'

/**
 * AddNote — Form for creating a new note or editing an existing one.
 * Features: title, description, category picker, colour picker,
 * character counters, and submit / cancel buttons.
 */

const CATEGORIES = ['Study', 'Personal', 'Work', 'Important']

// Palette of card accent colours
const COLORS = [
  '#6c5ce7', // purple
  '#0984e3', // blue
  '#00b894', // green
  '#fdcb6e', // yellow
  '#e17055', // orange
  '#d63031', // red
  '#e84393', // pink
  '#00cec9', // teal
]

const MAX_TITLE = 100
const MAX_DESC  = 2000

function AddNote({ onAdd, onUpdate, editingNote, onCancel }) {
  const [title, setTitle]           = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory]     = useState('Personal')
  const [color, setColor]           = useState(COLORS[0])

  // Pre-fill form when editing
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title)
      setDescription(editingNote.description)
      setCategory(editingNote.category)
      setColor(editingNote.color)
    } else {
      setTitle('')
      setDescription('')
      setCategory('Personal')
      setColor(COLORS[0])
    }
  }, [editingNote])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return

    const payload = {
      title: title.trim(),
      description: description.trim(),
      category,
      color,
    }

    if (editingNote) {
      onUpdate({ ...payload, id: editingNote.id })
    } else {
      onAdd(payload)
    }
  }

  return (
    <form className="add-note-form" onSubmit={handleSubmit}>
      <h2 className="form-heading">{editingNote ? '✏️ Edit Note' : '✨ Create New Note'}</h2>

      {/* Title */}
      <div className="form-group">
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          type="text"
          className="form-input"
          placeholder="Give your note a title…"
          value={title}
          maxLength={MAX_TITLE}
          onChange={e => setTitle(e.target.value)}
        />
        <span className={`char-count ${title.length >= MAX_TITLE ? 'limit' : ''}`}>
          {title.length}/{MAX_TITLE}
        </span>
      </div>

      {/* Description */}
      <div className="form-group">
        <label htmlFor="note-desc">Description</label>
        <textarea
          id="note-desc"
          className="form-textarea"
          placeholder="Write your thoughts…"
          rows={5}
          value={description}
          maxLength={MAX_DESC}
          onChange={e => setDescription(e.target.value)}
        />
        <span className={`char-count ${description.length >= MAX_DESC ? 'limit' : ''}`}>
          {description.length}/{MAX_DESC}
        </span>
      </div>

      {/* Category & Colour pickers */}
      <div className="form-row">
        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <div className="category-selector">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                className={`cat-chip ${category === cat ? 'cat-chip-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Colour */}
        <div className="form-group">
          <label>Accent Colour</label>
          <div className="color-picker">
            {COLORS.map(c => (
              <button
                key={c}
                type="button"
                className={`color-dot ${color === c ? 'color-dot-active' : ''}`}
                style={{ background: c }}
                onClick={() => setColor(c)}
                aria-label={`Select colour ${c}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!title.trim() || !description.trim()}
        >
          {editingNote ? 'Save Changes' : 'Add Note'}
        </button>
      </div>
    </form>
  )
}

export default AddNote
