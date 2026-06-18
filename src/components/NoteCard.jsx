/**
 * NoteCard — Individual note card with accent colour stripe,
 * pin toggle, edit/delete actions, and metadata badges.
 */
function NoteCard({ note, onDelete, onEdit, onTogglePin }) {
  const { id, title, description, category, color, createdAt, pinned } = note

  // Format the creation date
  const dateObj = new Date(createdAt)
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  const formattedTime = dateObj.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  // Emoji for category
  const catIcons = { Study: '📚', Personal: '👤', Work: '💼', Important: '⭐' }

  return (
    <article
      className={`note-card ${pinned ? 'note-card-pinned' : ''}`}
      style={{ '--accent': color }}
    >
      {/* Accent stripe at top */}
      <div className="note-accent" style={{ background: color }} />

      {/* Header row */}
      <div className="note-header">
        <h3 className="note-title">{title}</h3>
        <button
          className={`pin-btn ${pinned ? 'pinned' : ''}`}
          onClick={() => onTogglePin(id)}
          aria-label={pinned ? 'Unpin note' : 'Pin note'}
          title={pinned ? 'Unpin' : 'Pin to top'}
        >
          📌
        </button>
      </div>

      {/* Body */}
      <p className="note-body">{description}</p>

      {/* Meta row */}
      <div className="note-meta">
        <span className="note-category" style={{ background: `${color}22`, color }}>
          {catIcons[category] || '📋'} {category}
        </span>
        <span className="note-date">
          🕐 {formattedDate} · {formattedTime}
        </span>
      </div>

      {/* Actions */}
      <div className="note-actions">
        <button className="action-btn edit-btn" onClick={() => onEdit(note)} title="Edit">
          ✏️ Edit
        </button>
        <button className="action-btn delete-btn" onClick={() => onDelete(id)} title="Delete">
          🗑️ Delete
        </button>
      </div>
    </article>
  )
}

export default NoteCard
