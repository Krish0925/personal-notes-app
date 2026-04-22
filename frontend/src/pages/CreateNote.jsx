import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function CreateNote() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    category_id: ""
  });

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/categories");
        setCategories(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title || !form.content || !form.category_id) {
      setError("All fields are required");
      return;
    }

    try {
      await API.post("/notes", form);
      navigate("/dashboard");
    } catch (err) {
      console.log(err.response?.data);
      setError("Error creating note");
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="form-page">
        <h2 className="page-title">Create Note</h2>
        <p className="page-subtitle">Add a new note to your collection.</p>

        {error && <div className="message-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* TITLE */}
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              className="form-control"
              name="title"
              placeholder="Enter note title"
              onChange={handleChange}
            />
          </div>

          {/* CONTENT */}
          <div className="form-group">
            <label className="form-label">Content</label>
            <textarea
              className="form-control"
              name="content"
              placeholder="Write your note here"
              onChange={handleChange}
            />
          </div>

          {/* CATEGORY */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-control"
              name="category_id"
              onChange={handleChange}
            >
              <option value="">Select Category</option>

              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" type="submit">
              Save Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateNote;