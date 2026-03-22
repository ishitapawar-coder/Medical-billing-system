import React, { useState, useEffect } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    supplier: "",
  });

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:3000/api/products", {
        headers,
      });
      if (res.data.success) setProducts(res.data.products);
    } catch (err) {
      alert("Error fetching products");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/categories", {
        headers,
      });
      if (res.data.success) setCategories(res.data.categories);
    } catch (err) {}
  };

  const fetchSuppliers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/suppliers", {
        headers,
      });
      if (res.data.success) setSuppliers(res.data.suppliers);
    } catch (err) {}
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchSuppliers();
  }, []);

  const handleSubmit = async () => {
    // ← validation
    if (!form.name.trim()) return alert("Product name is required");
    if (!form.price || Number(form.price) <= 0)
      return alert("Price must be greater than 0");
    if (form.stock === "" || Number(form.stock) < 0)
      return alert("Stock cannot be negative");
    if (!form.category) return alert("Please select a category");
    if (!form.supplier) return alert("Please select a supplier");

    try {
      if (editId) {
        const res = await axios.put(
          `http://localhost:3000/api/products/${editId}`,
          form,
          { headers },
        );
        if (res.data.success) {
          closeModal();
          fetchProducts();
        } else alert("Failed to update product");
      } else {
        const res = await axios.post(
          "http://localhost:3000/api/products/add",
          form,
          { headers },
        );
        if (res.data.success) {
          closeModal();
          fetchProducts();
        } else alert("Failed to add product");
      }
    } catch (err) {
      alert("An error occurred");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      const res = await axios.delete(
        `http://localhost:3000/api/products/${id}`,
        { headers },
      );
      if (res.data.success) fetchProducts();
      else alert("Failed to delete product");
    } catch (err) {
      alert("An error occurred");
    }
  };

  const handleEditClick = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category?._id || "",
      supplier: product.supplier?._id || "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "",
      supplier: "",
    });
  };

  const filtered = products.filter((p) =>
    p.name?.toLowerCase().startsWith(search.toLowerCase()),
  );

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
  };

  return (
    <div style={{ padding: "2rem", background: "#f1f5f9", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "1.75rem",
            fontWeight: "700",
            color: "#0f172a",
            margin: 0,
          }}
        >
          Product Management
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          Manage your medical store products
        </p>
      </div>

      {/* Search + Add */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1.5rem",
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            ...inputStyle,
            width: "280px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
          onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
        />
        <button
          onClick={() => setShowModal(true)}
          style={{
            padding: "0.65rem 1.5rem",
            background: "linear-gradient(135deg, #0891b2, #10b981)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "600",
            fontSize: "0.9rem",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(8,145,178,0.3)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-1px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          + Add Product
        </button>
      </div>

      {/* Table */}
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
            justifyContent: "space-between",
            alignItems: "center",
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
            All Products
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
            {filtered.length} total
          </span>
        </div>

        {loading ? (
          <div
            style={{ textAlign: "center", padding: "3rem", color: "#94a3b8" }}
          >
            <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>⏳</div>
            <p>Loading products...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 1rem",
              color: "#94a3b8",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>💊</div>
            <p
              style={{
                fontSize: "0.95rem",
                fontWeight: "600",
                color: "#64748b",
              }}
            >
              No products yet
            </p>
            <p style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>
              Click "Add Product" to get started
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
                {[
                  "S No",
                  "Product Name",
                  "Description",
                  "Price",
                  "Stock",
                  "Category",
                  "Supplier",
                  "Action",
                ].map((h) => (
                  <th
                    key={h}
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
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, index) => (
                <tr
                  key={p._id}
                  style={{ borderBottom: "1px solid #f1f5f9" }}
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
                        background: "linear-gradient(135deg, #e0f2fe, #d1fae5)",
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
                    {p.name}
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {p.description || "—"}
                  </td>
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <span
                      style={{
                        background: "#f0fdf4",
                        color: "#16a34a",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "6px",
                        fontSize: "0.82rem",
                        fontWeight: "700",
                      }}
                    >
                      ₹{p.price}
                    </span>
                  </td>
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <span
                      style={{
                        background: p.stock < 10 ? "#fef2f2" : "#f0fdf4",
                        color: p.stock < 10 ? "#dc2626" : "#16a34a",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "6px",
                        fontSize: "0.82rem",
                        fontWeight: "700",
                      }}
                    >
                      {p.stock}
                    </span>
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {p.category?.CategoryName || "—"}
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {p.supplier?.name || "—"}
                  </td>
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        onClick={() => handleEditClick(p)}
                        style={{
                          padding: "0.4rem 1rem",
                          background:
                            "linear-gradient(135deg, #3b82f6, #6366f1)",
                          color: "white",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontWeight: "600",
                          fontSize: "0.82rem",
                          boxShadow: "0 2px 8px rgba(99,102,241,0.3)",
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
                        onClick={() => handleDelete(p._id)}
                        style={{
                          padding: "0.4rem 1rem",
                          background:
                            "linear-gradient(135deg, #ef4444, #f97316)",
                          color: "white",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontWeight: "600",
                          fontSize: "0.82rem",
                          boxShadow: "0 2px 8px rgba(239,68,68,0.3)",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform = "translateY(-1px)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = "translateY(0)")
                        }
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "2rem",
              width: "100%",
              maxWidth: "480px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "1.5rem",
              }}
            >
              <h2
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "700",
                  color: "#0f172a",
                  margin: 0,
                }}
              >
                {editId ? "Edit Product" : "Add Product"}
              </h2>
              <button
                onClick={closeModal}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.2rem",
                  cursor: "pointer",
                  color: "#94a3b8",
                }}
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <input
                type="text"
                placeholder="Product Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
              />
              <input
                type="text"
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
              />
              <input
                type="number"
                placeholder="Enter Price"
                min="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
              />
              <input
                type="number"
                placeholder="Enter Stock"
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
              />
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                style={{ ...inputStyle, cursor: "pointer" }}
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.CategoryName}
                  </option>
                ))}
              </select>
              <select
                value={form.supplier}
                onChange={(e) => setForm({ ...form, supplier: e.target.value })}
                style={{ ...inputStyle, cursor: "pointer" }}
              >
                <option value="">Select Supplier</option>
                {suppliers.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <div
                style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}
              >
                <button
                  onClick={handleSubmit}
                  style={{
                    flex: 1,
                    padding: "0.8rem",
                    background: "linear-gradient(135deg, #10b981, #059669)",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontSize: "0.95rem",
                    boxShadow: "0 4px 12px rgba(16,185,129,0.3)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-1px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  {editId ? "Save Changes" : "Add Product"}
                </button>
                <button
                  onClick={closeModal}
                  style={{
                    flex: 1,
                    padding: "0.8rem",
                    background: "linear-gradient(135deg, #ef4444, #dc2626)",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontSize: "0.95rem",
                    boxShadow: "0 4px 12px rgba(239,68,68,0.3)",
                  }}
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
