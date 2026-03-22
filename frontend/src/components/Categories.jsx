import React, { useState, useEffect } from "react";
import axios from "axios";

const btn = {
  base: {
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "0.85rem",
    padding: "0.45rem 1.1rem",
    transition: "all 0.2s",
  },
  edit: {
    background: "linear-gradient(135deg, #3b82f6, #6366f1)",
    color: "white",
    boxShadow: "0 2px 8px rgba(99,102,241,0.3)",
  },
  delete: {
    background: "linear-gradient(135deg, #ef4444, #f97316)",
    color: "white",
    boxShadow: "0 2px 8px rgba(239,68,68,0.3)",
  },
  save: {
    background: "linear-gradient(135deg, #10b981, #059669)",
    color: "white",
    boxShadow: "0 2px 8px rgba(16,185,129,0.3)",
    flex: 1,
    padding: "0.75rem",
  },
  cancel: {
    background: "linear-gradient(135deg, #ef4444, #dc2626)",
    color: "white",
    boxShadow: "0 2px 8px rgba(239,68,68,0.3)",
    flex: 1,
    padding: "0.75rem",
  },
  add: {
    background: "linear-gradient(135deg, #0891b2, #10b981)",
    color: "white",
    boxShadow: "0 4px 14px rgba(8,145,178,0.35)",
    padding: "0.85rem",
    width: "100%",
    fontSize: "0.95rem",
  },
};

const Categories = () => {
  const [CategoryName, setCategoryName] = useState("");
  const [CategoryDescription, setCategoryDescription] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/api/categories", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) setCategories(response.data.categories);
    } catch (err) {
      alert("An error occurred while fetching categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/categories/add",
        { CategoryName, CategoryDescription },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        },
      );
      if (response.data.success) {
        setCategoryName("");
        setCategoryDescription("");
        fetchCategories();
      } else alert("Failed to add category");
    } catch (err) {
      alert("An error occurred");
    }
  };

  const handleDelete = async (categoryId) => {
    if (!window.confirm("Are you sure you want to delete this category?"))
      return;
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/categories/${categoryId}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        },
      );
      if (response.data.success) fetchCategories();
      else alert("Failed to delete category");
    } catch (err) {
      alert("An error occurred");
    }
  };

  const handleEditClick = (cat) => {
    setEditId(cat._id);
    setEditName(cat.CategoryName);
    setEditDescription(cat.CategoryDescription);
  };

  const handleEditSave = async () => {
    try {
      const response = await axios.put(
        `http://localhost:3000/api/categories/${editId}`,
        { CategoryName: editName, CategoryDescription: editDescription },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        },
      );
      if (response.data.success) {
        setEditId(null);
        fetchCategories();
      } else alert("Failed to update category");
    } catch (err) {
      alert("An error occurred");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "0.75rem 1rem",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "0.9rem",
    outline: "none",
    color: "#0f172a",
    background: "#f8fafc",
    boxSizing: "border-box",
    transition: "border 0.2s",
  };

  return (
    <div style={{ padding: "2rem", background: "#f1f5f9", minHeight: "100vh" }}>
      {/* Page Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "1.75rem",
            fontWeight: "700",
            color: "#0f172a",
            margin: 0,
          }}
        >
          Category Management
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          Add, edit and manage your product categories
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "1.5rem",
          alignItems: "start",
        }}
      >
        {/* Form Card */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "1.75rem",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            border: "1px solid #e2e8f0",
          }}
        >
          {/* Card Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.5rem",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                background: editId
                  ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                  : "linear-gradient(135deg, #0891b2, #10b981)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "1.2rem",
                boxShadow: editId
                  ? "0 4px 12px rgba(99,102,241,0.3)"
                  : "0 4px 12px rgba(8,145,178,0.3)",
              }}
            >
              {editId ? "✎" : "+"}
            </div>
            <div>
              <h2
                style={{
                  fontSize: "1rem",
                  fontWeight: "700",
                  color: "#0f172a",
                  margin: 0,
                }}
              >
                {editId ? "Edit Category" : "Add Category"}
              </h2>
              <p style={{ fontSize: "0.78rem", color: "#94a3b8", margin: 0 }}>
                {editId
                  ? "Update category details"
                  : "Fill in the details below"}
              </p>
            </div>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.78rem",
                  fontWeight: "600",
                  color: "#64748b",
                  marginBottom: "0.4rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                }}
              >
                Category Name
              </label>
              <input
                type="text"
                placeholder="e.g. Antibiotics"
                value={editId ? editName : CategoryName}
                onChange={(e) =>
                  editId
                    ? setEditName(e.target.value)
                    : setCategoryName(e.target.value)
                }
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.78rem",
                  fontWeight: "600",
                  color: "#64748b",
                  marginBottom: "0.4rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                }}
              >
                Description
              </label>
              <input
                type="text"
                placeholder="Brief description..."
                value={editId ? editDescription : CategoryDescription}
                onChange={(e) =>
                  editId
                    ? setEditDescription(e.target.value)
                    : setCategoryDescription(e.target.value)
                }
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
              />
            </div>

            {editId ? (
              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  marginTop: "0.25rem",
                }}
              >
                <button
                  onClick={handleEditSave}
                  style={{ ...btn.base, ...btn.save }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-1px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditId(null)}
                  style={{ ...btn.base, ...btn.cancel }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-1px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={handleSubmit}
                style={{ ...btn.base, ...btn.add }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-2px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                + Add Category
              </button>
            )}
          </div>
        </div>

        {/* Table Card */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "1.75rem",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.25rem",
            }}
          >
            <h2
              style={{
                fontSize: "1rem",
                fontWeight: "700",
                color: "#0f172a",
                margin: 0,
              }}
            >
              All Categories
            </h2>
            <span
              style={{
                background: "linear-gradient(135deg, #0891b2, #10b981)",
                color: "white",
                fontSize: "0.78rem",
                fontWeight: "600",
                padding: "0.25rem 0.75rem",
                borderRadius: "20px",
              }}
            >
              {categories.length} total
            </span>
          </div>

          {loading ? (
            <div
              style={{ textAlign: "center", padding: "3rem", color: "#94a3b8" }}
            >
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
                ⏳
              </div>
              <p>Loading categories...</p>
            </div>
          ) : categories.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "3rem 1rem",
                color: "#94a3b8",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>
                📦
              </div>
              <p
                style={{
                  fontSize: "0.95rem",
                  fontWeight: "600",
                  color: "#64748b",
                }}
              >
                No categories yet
              </p>
              <p style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>
                Add your first category to get started
              </p>
            </div>
          ) : (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "0.88rem",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "linear-gradient(135deg, #f0f9ff, #f0fdf4)",
                  }}
                >
                  <th
                    style={{
                      padding: "0.85rem 1rem",
                      textAlign: "left",
                      color: "#64748b",
                      fontWeight: "700",
                      borderBottom: "2px solid #e2e8f0",
                      fontSize: "0.78rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    S No
                  </th>
                  <th
                    style={{
                      padding: "0.85rem 1rem",
                      textAlign: "left",
                      color: "#64748b",
                      fontWeight: "700",
                      borderBottom: "2px solid #e2e8f0",
                      fontSize: "0.78rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    Category Name
                  </th>
                  <th
                    style={{
                      padding: "0.85rem 1rem",
                      textAlign: "center",
                      color: "#64748b",
                      fontWeight: "700",
                      borderBottom: "2px solid #e2e8f0",
                      fontSize: "0.78rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, index) => (
                  <tr
                    key={cat._id}
                    style={{
                      borderBottom: "1px solid #f1f5f9",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#f8fafc")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <td style={{ padding: "0.85rem 1rem" }}>
                      <span
                        style={{
                          background:
                            "linear-gradient(135deg, #e0f2fe, #d1fae5)",
                          color: "#0891b2",
                          fontWeight: "700",
                          fontSize: "0.8rem",
                          padding: "0.2rem 0.6rem",
                          borderRadius: "6px",
                        }}
                      >
                        {index + 1}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "0.85rem 1rem",
                        color: "#0f172a",
                        fontWeight: "600",
                      }}
                    >
                      {cat.CategoryName}
                    </td>
                    <td
                      style={{ padding: "0.85rem 1rem", textAlign: "center" }}
                    >
                      <button
                        onClick={() => handleEditClick(cat)}
                        style={{
                          ...btn.base,
                          ...btn.edit,
                          marginRight: "0.5rem",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform = "translateY(-1px)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = "translateY(0)")
                        }
                      >
                        ✎ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat._id)}
                        style={{ ...btn.base, ...btn.delete }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform = "translateY(-1px)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = "translateY(0)")
                        }
                      >
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Categories;
