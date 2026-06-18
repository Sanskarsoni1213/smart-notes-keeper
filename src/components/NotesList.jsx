import NoteCard from './NoteCard'

/**
 * NotesList — Renders the masonry-style notes grid or an
 * attractive empty state when no notes are available.
 */
function NotesList({ notes, onDelete, onEdit, onTogglePin, searchTerm }) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-illustration">
          <span className="empty-icon">📒</span>
        </div>
        <h2 className="empty-heading">
          {searchTerm ? 'No matching notes found' : 'No notes yet'}
        </h2>
        <p className="empty-sub">
          {searchTerm
            ? 'Try adjusting your search or filters.'
            : 'Click the "New Note" button above to create your first note!'}
        </p>
      </div>
    )
  }

  return (
    <div className="notes-grid">
      {notes.map(note => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
          onTogglePin={onTogglePin}
        />
      ))}
    </div>
  )
}

export default NotesList
