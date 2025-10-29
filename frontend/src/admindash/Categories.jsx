import React, { useState, useEffect, useMemo } from "react";

export default function Categories() {
  const [form, setForm] = useState({ category: "" });
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Table controls
  const [search, setSearch] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  // const API_BASE = "http://127.0.0.1:8000";
  // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
  const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    try {
      const res = await fetch(`${API_BASE}/purchase/category/`);
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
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
        await fetchCategories();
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
        // optionally show a message
      } else {
        alert("Failed to delete");
      }
    } catch (err) {
      console.error(err);
      alert("Unexpected error");
    }
  }

  // Filtered categories by search
  const filteredCategories = useMemo(() => {
    return categories.filter((c) =>
      (c.category || "").toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

  // Pagination logic
  const totalEntries = filteredCategories.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage) || 1;
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const currentData = filteredCategories.slice(startIndex, endIndex);

  useEffect(() => {
    // Ensure currentPage is within bounds when entries or filtered results change
    if (currentPage > totalPages) setCurrentPage(totalPages);
    if (currentPage < 1) setCurrentPage(1);
  }, [totalPages, currentPage]);

  return (
    <div style={{ padding: 20 }}>
      <nav className="navbar justify-content-between px-3 mb-1 ps-0">
        <h3 className="fw-semibold">Categories</h3>
        <button
          onClick={() => setShowModal(true)}
          className="btn btn-success text-white px-4 py-2 shadow-sm fw-medium"
        >
          + Add Category
        </button>
      </nav>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="p-4 bg-white rounded-xl shadow-lg w-96 p-6 relative">
            <h2 className="text-xl font-semibold mb-4 text-center">Add Category</h2>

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

      <div className="card p-3 mt-3 shadow-sm">
        {/* Top Controls */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          {/* Left - Entries Selector */}
          <div className="d-flex align-items-center gap-2">
            <label htmlFor="entries" className="form-label mb-0">
              Show
            </label>
            <select
              id="entries"
              className="form-select form-select-sm w-auto"
              value={entriesPerPage}
              onChange={(e) => {
                setEntriesPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span>entries</span>
          </div>

          {/* Right - Search */}
          <div>
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              style={{ width: "200px" }}
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="table table-hover table-success table-striped align-middle text-center">
            <thead>
              <tr>
                <th>S.NO</th>
                <th>Category Name</th>
                <th>Created Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentData.length === 0 ? (
                <tr>
                  <td colSpan={4}>No Categories Found</td>
                </tr>
              ) : (
                currentData.map((c, i) => (
                  <tr key={c.id ?? i}>
                    <td>{startIndex + i + 1}</td>
                    <td>{c.category}</td>
                    <td>{c.created_at ? new Date(c.created_at).toLocaleDateString() : "-"}</td>
                    <td>
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Controls */}
        <div className="d-flex justify-content-between align-items-center mt-2">
          {/* Left - Entries Info */}
          <small className="text-muted">
            Showing {totalEntries === 0 ? 0 : startIndex + 1} to{" "}
            {Math.min(endIndex, totalEntries)} of {totalEntries} entries
          </small>

          {/* Right - Pagination */}
          <nav>
            <ul className="pagination pagination-sm mb-0">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </button>
              </li>
              {Array.from({ length: totalPages }, (_, i) => (
                <li
                  key={i}
                  className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                >
                  <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                    {i + 1}
                  </button>
                </li>
              ))}
              <li
                className={`page-item ${
                  currentPage === totalPages || totalEntries === 0 ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

