import { useState, useEffect } from "react";
import axios from "axios";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:3000/api/orders/all", {
          headers,
        });
        if (res.data.success) setOrders(res.data.orders);
      } catch (err) {
        alert("Error fetching orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const filtered = orders.filter(
    (o) =>
      o.user?.name?.toLowerCase().startsWith(search.toLowerCase()) ||
      o.user?.email?.toLowerCase().startsWith(search.toLowerCase()),
  );

  return (
    <div style={{ padding: "2rem", background: "#f1f5f9", minHeight: "100vh" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "1.75rem",
            fontWeight: "700",
            color: "#0f172a",
            margin: 0,
          }}
        >
          Orders Management
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          All orders placed by customers
        </p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: "1.5rem" }}>
        <input
          type="text"
          placeholder="Search by customer name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "0.65rem 1rem",
            border: "1.5px solid #e2e8f0",
            borderRadius: "10px",
            fontSize: "0.9rem",
            outline: "none",
            background: "white",
            width: "320px",
            boxSizing: "border-box",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
          onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
        />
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
            All Orders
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
            <p>Loading orders...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 1rem",
              color: "#94a3b8",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>📦</div>
            <p
              style={{
                fontSize: "0.95rem",
                fontWeight: "600",
                color: "#64748b",
              }}
            >
              No orders yet
            </p>
            <p style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>
              Orders placed by customers will appear here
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
                  "Customer",
                  "Email",
                  "Product",
                  "Qty",
                  "Total",
                  "Date",
                  "Time",
                  "Status",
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
              {filtered.map((order, index) => (
                <tr
                  key={order._id}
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
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                      }}
                    >
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg, #0891b2, #10b981)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                          fontSize: "0.8rem",
                          fontWeight: "700",
                          flexShrink: 0,
                        }}
                      >
                        {order.user?.name?.charAt(0).toUpperCase()}
                      </div>
                      <span style={{ color: "#0f172a", fontWeight: "600" }}>
                        {order.user?.name || "—"}
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {order.user?.email || "—"}
                  </td>
                  <td
                    style={{
                      padding: "0.85rem 1rem",
                      color: "#0f172a",
                      fontWeight: "600",
                    }}
                  >
                    {order.productName || "—"} {/* ← fixed */}
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {order.quantity}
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
                      ₹{order.totalPrice}
                    </span>
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {new Date(order.createdAt).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <span
                      style={{
                        background: "#f0fdf4",
                        color: "#16a34a",
                        padding: "0.2rem 0.75rem",
                        borderRadius: "20px",
                        fontSize: "0.82rem",
                        fontWeight: "700",
                      }}
                    >
                      ✓ {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
