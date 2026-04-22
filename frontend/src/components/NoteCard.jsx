function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="note-card">
      <h3 className="note-title">{note.title}</h3>

      <p className="note-content">
        {note.content}
      </p>

      <div className="note-actions">
        <button
          className="btn btn-primary"
          onClick={() => onEdit(note.id)}
        >
          Edit
        </button>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(note.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;