import React, { useState, useEffect } from "react";
import axios from "axios";

const Suppliers = () => {
  const [search, setSearch] = useState("");
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchSuppliers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:3000/api/suppliers", {
        headers,
      });
      if (res.data.success) setSuppliers(res.data.suppliers);
    } catch (err) {
      alert("Error fetching suppliers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleSubmit = async () => {
    try {
      if (editId) {
        const res = await axios.put(
          `http://localhost:3000/api/suppliers/${editId}`,
          form,
          { headers },
        );
        if (res.data.success) {
          closeModal();
          fetchSuppliers();
        } else alert("Failed to update supplier");
      } else {
        const res = await axios.post(
          "http://localhost:3000/api/suppliers/add",
          form,
          { headers },
        );
        if (res.data.success) {
          closeModal();
          fetchSuppliers();
        } else alert("Failed to add supplier");
      }
    } catch (err) {
      alert("An error occurred");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this supplier?")) return;
    try {
      const res = await axios.delete(
        `http://localhost:3000/api/suppliers/${id}`,
        { headers },
      );
      if (res.data.success) fetchSuppliers();
      else alert(res.data.message);
    } catch (err) {
      const message = err.response?.data?.message || "An error occurred";
      alert(message);
    }
  };

  const handleEditClick = (supplier) => {
    setEditId(supplier._id);
    setForm({
      name: supplier.name,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setForm({ name: "", email: "", phone: "", address: "" });
  };

  const filtered = suppliers.filter((s) =>
    s.name?.toLowerCase().startsWith(search.toLowerCase()),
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
          Supplier Management
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          Manage your suppliers and their details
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
          placeholder="Search suppliers..."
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
          + Add Supplier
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
            All Suppliers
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
            <p>Loading suppliers...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 1rem",
              color: "#94a3b8",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>🚚</div>
            <p
              style={{
                fontSize: "0.95rem",
                fontWeight: "600",
                color: "#64748b",
              }}
            >
              No suppliers yet
            </p>
            <p style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>
              Click "Add Supplier" to get started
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
                  "Supplier Name",
                  "Email",
                  "Phone Number",
                  "Address",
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
              {filtered.map((s, index) => (
                <tr
                  key={s._id}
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
                    {s.name}
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {s.email}
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {s.phone}
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {s.address}
                  </td>
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        alignItems: "center",
                      }}
                    >
                      <button
                        onClick={() => handleEditClick(s)}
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
                        onClick={() => handleDelete(s._id)}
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
                {editId ? "Edit Supplier" : "Add Supplier"}
              </h2>
              <button
                onClick={closeModal}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.2rem",
                  cursor: "pointer",
                  color: "#94a3b8",
                  padding: "0.25rem",
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              {[
                { key: "name", placeholder: "Supplier Name" },
                { key: "email", placeholder: "Supplier Email" },
                { key: "phone", placeholder: "Supplier Phone Number" },
                { key: "address", placeholder: "Supplier Address" },
              ].map(({ key, placeholder }) => (
                <input
                  key={key}
                  type="text"
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                  onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                />
              ))}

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
                  {editId ? "Save Changes" : "Add Supplier"}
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

export default Suppliers;
