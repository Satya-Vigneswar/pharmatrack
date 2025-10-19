import React, { useState, useEffect } from "react";

export default function Categories() {
  const [form, setForm] = useState({ category: "" });
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const API_BASE = 'http://127.0.0.1:8000';
  // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    try {
      const res = await fetch(`${API_BASE}/purchase/category/`);
      const data = await res.json();
      //console.log(data); // Add this line to inspect the data
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/purchase/category/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setForm({ category: "" });
        setShowModal(false);
        fetchCategories();
      } else {
        alert("Failed to add category");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding category");
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure?")) return;
    try {
      const res = await fetch(`${API_BASE}/purchase/category/${id}/`, { method: "DELETE" });
      if (res.ok) {
        await fetchCategories();
        alert("user deleted");
      } else {
        alert("Failed to delete");
      }
    } catch (err) {
      console.error(err);
      alert("Unexpected error");
    }
  }


  return (
    <div style={{ padding: 20 }}>
      <nav className="navbar justify-content-between px-3 mb-1 ps-0">
        <h3 className="fw-semibold">Categories</h3>
        <button
          onClick={() => setShowModal(true)}
          className="btn btn-success text-white px-4 py-2 shadow-sm fw-medium">+ Add Category
        </button>
      </nav>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="p-4 bg-white rounded-xl shadow-lg w-96 p-6 relative">
            <h2 className="text-xl font-semibold mb-4 text-center">
              Add Category
            </h2>

            <form onSubmit={handleSubmit}>
              <input
                name="category"
                type="text"
                value={form.category}
                onChange={handleChange}
                placeholder="Enter category name..."
                className="form-control mb-4 border-2 border-gray-200 focus:border-success focus:ring-0 rounded-lg px-3 py-2 transition duration-200"
                required
              />

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-light border px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-success text-white px-4 py-2 rounded-lg shadow-sm"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <small>Dashboard / Categories</small>

      <div className="mt-3 overflow-x-auto">
        <table className="table table-hover table-success table-striped mt-3 align-middle">
          <thead>
            <tr>
              <th>S.NO</th>
              <th>Category Name</th>
              <th>Created Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan={4}>No Categories</td>
              </tr>
            ) : (
              categories.map((c, i) => (
                <tr key={c.id}>
                  <td>{i + 1}</td>
                  <td>{c.category}</td>
                  <td>{new Date(c.created_at).toLocaleDateString()}</td>
                  <td><button key={c.id} onClick={() => handleDelete(c.id)} className="btn btn-danger">Delete</button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

