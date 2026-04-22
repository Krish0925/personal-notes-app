import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.log("Error fetching notes", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (err) {
      console.log("Delete failed", err.response?.data);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  if (loading) {
    return <p className="loading-text">Loading notes...</p>;
  }

  return (
    <div className="app-container">
      <Navbar />

      <div className="page-wrapper">
        <div className="notes-header">
          <div>
            <h1 className="page-title">Your Notes</h1>
            <p className="page-subtitle">
              Manage your personal notes in one place.
            </p>
          </div>
        </div>

        {notes.length === 0 ? (
          <div className="empty-state">
            <p>No notes found. Create your first note.</p>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={(id) => navigate(`/edit/${id}`)}
                onDelete={deleteNote}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;