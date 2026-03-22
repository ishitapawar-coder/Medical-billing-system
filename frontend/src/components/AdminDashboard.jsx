import { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          "http://localhost:3000/api/orders/dashboard-stats",
          { headers },
        );
        if (res.data.success) setStats(res.data);
      } catch (err) {
        alert("Error fetching dashboard stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading)
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "#94a3b8" }}>
        <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⏳</div>
        <p>Loading dashboard...</p>
      </div>
    );

  if (!stats) return null;

  const statCards = [
    {
      label: "Total Products",
      value: stats.totalProducts,
      background: "linear-gradient(135deg, #0891b2, #0e7490)",
      icon: "💊",
    },
    {
      label: "Total Stock",
      value: stats.totalStock,
      background: "linear-gradient(135deg, #10b981, #059669)",
      icon: "📦",
    },
    {
      label: "Orders Today",
      value: stats.ordersToday,
      background: "linear-gradient(135deg, #f59e0b, #d97706)",
      icon: "🛒",
    },
    {
      label: "Revenue",
      value: `₹${stats.revenue}`,
      background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
      icon: "💰",
    },
  ];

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
          Dashboard
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stat Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1.25rem",
          marginBottom: "1.5rem",
        }}
      >
        {statCards.map(({ label, value, background, icon }) => (
          <div
            key={label}
            style={{
              background,
              borderRadius: "16px",
              padding: "1.5rem",
              color: "white",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "0.75rem",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "0.85rem",
                  fontWeight: "500",
                  opacity: 0.9,
                }}
              >
                {label}
              </p>
              <span style={{ fontSize: "1.5rem" }}>{icon}</span>
            </div>
            <p style={{ margin: 0, fontSize: "1.75rem", fontWeight: "700" }}>
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "1.25rem",
        }}
      >
        {/* Out of Stock */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "1.5rem",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ fontSize: "1.2rem" }}>🚫</span>
            <h2
              style={{
                fontSize: "1rem",
                fontWeight: "700",
                color: "#0f172a",
                margin: 0,
              }}
            >
              Out of Stock Products
            </h2>
          </div>
          {stats.outOfStock.length === 0 ? (
            <p style={{ color: "#64748b", fontSize: "0.88rem", margin: 0 }}>
              No products out of stock.
            </p>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {stats.outOfStock.map((p) => (
                <div
                  key={p._id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.5rem 0.75rem",
                    background: "#fef2f2",
                    borderRadius: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: "600",
                      color: "#dc2626",
                    }}
                  >
                    {p.name}
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#ef4444",
                      fontWeight: "600",
                    }}
                  >
                    Out of Stock
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Highest Sale Product */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "1.5rem",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ fontSize: "1.2rem" }}>🏆</span>
            <h2
              style={{
                fontSize: "1rem",
                fontWeight: "700",
                color: "#0f172a",
                margin: 0,
              }}
            >
              Highest Sale Product
            </h2>
          </div>
          {!stats.highestSaleProduct ? (
            <p style={{ color: "#64748b", fontSize: "0.88rem", margin: 0 }}>
              No sales yet.
            </p>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}
            >
              {[
                { label: "Name", value: stats.highestSaleProduct.name },
                {
                  label: "Category",
                  value: stats.highestSaleProduct.category?.CategoryName || "—",
                },
                { label: "Price", value: `₹${stats.highestSaleProduct.price}` },
                {
                  label: "Total Units Sold",
                  value: stats.highestSaleProduct.sold,
                },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "0.4rem 0",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  <span style={{ fontSize: "0.85rem", color: "#64748b" }}>
                    {label}:
                  </span>
                  <span
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: "600",
                      color: "#0f172a",
                    }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Products */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "1.5rem",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ fontSize: "1.2rem" }}>⚠️</span>
            <h2
              style={{
                fontSize: "1rem",
                fontWeight: "700",
                color: "#0f172a",
                margin: 0,
              }}
            >
              Low Stock Products
            </h2>
          </div>
          {stats.lowStock.length === 0 ? (
            <p style={{ color: "#64748b", fontSize: "0.88rem", margin: 0 }}>
              All products are well stocked.
            </p>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {stats.lowStock.map((p) => (
                <div
                  key={p._id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.5rem 0.75rem",
                    background: "#fefce8",
                    borderRadius: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: "600",
                      color: "#92400e",
                    }}
                  >
                    {p.name}
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#d97706",
                      fontWeight: "600",
                    }}
                  >
                    {p.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
