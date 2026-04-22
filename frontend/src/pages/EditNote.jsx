import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function EditNote() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    category_id: ""
  });

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  const fetchNote = async () => {
    try {
      const res = await API.get(`/notes/${id}`);

      setForm({
        title: res.data.title,
        content: res.data.content,
        category_id: res.data.category_id
      });
    } catch (err) {
      console.log(err.response?.data);
      setError("Unable to load note.");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchNote();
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
      await API.put(`/notes/${id}`, form);
      navigate("/dashboard");
    } catch (err) {
      console.log(err.response?.data);
      setError("Update failed.");
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="form-page">
        <h2 className="page-title">Edit Note</h2>
        <p className="page-subtitle">
          Update your existing note details.
        </p>

        {error && <div className="message-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* TITLE */}
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              className="form-control"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter note title"
            />
          </div>

          {/* CONTENT */}
          <div className="form-group">
            <label className="form-label">Content</label>
            <textarea
              className="form-control"
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your note here"
            />
          </div>

          {/* CATEGORY */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-control"
              name="category_id"
              value={form.category_id}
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
              Update Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditNote;