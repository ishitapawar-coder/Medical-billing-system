import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const newOrder = location.state?.newOrder;
  const productName = location.state?.productName;
  const newQuantity = location.state?.quantity;
  const newTotalPrice = location.state?.totalPrice;
  const paymentMethod = location.state?.paymentMethod;

  const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          "http://localhost:3000/api/orders/my-orders",
          { headers },
        );
        if (res.data.success) setOrders(res.data.orders);
      } catch (err) {
        alert("Error fetching orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getPaymentLabel = (method) => {
    if (method === "card") return "💳 Card";
    if (method === "upi") return "📱 UPI";
    if (method === "cash") return "💵 Cash";
    return "—";
  };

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
          My Orders
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          All your placed orders
        </p>
      </div>

      {/* Bill Receipt */}
      {newOrder && (
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "1.5rem 2rem",
            marginBottom: "1.5rem",
            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            border: "1px solid #86efac",
          }}
        >
          {/* Bill Header */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "1.25rem",
              paddingBottom: "1rem",
              borderBottom: "2px dashed #e2e8f0",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #10b981, #059669)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "1.5rem",
                margin: "0 auto 0.75rem",
              }}
            >
              ✓
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: "1.1rem",
                fontWeight: "700",
                color: "#0f172a",
              }}
            >
              Payment Successful!
            </h2>
            <p
              style={{
                margin: "0.25rem 0 0",
                color: "#64748b",
                fontSize: "0.85rem",
              }}
            >
              Your order has been placed successfully
            </p>
          </div>

          {/* Bill Details */}
          <div style={{ marginBottom: "1rem" }}>
            <p
              style={{
                margin: "0 0 0.75rem",
                fontSize: "0.78rem",
                fontWeight: "700",
                color: "#64748b",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Receipt
            </p>
            {[
              { label: "Product", value: productName },
              { label: "Quantity", value: newQuantity },
              {
                label: "Price per unit",
                value: `₹${Math.round(newTotalPrice / newQuantity)}`,
              },
              {
                label: "Payment Method",
                value: getPaymentLabel(paymentMethod),
              },
              {
                label: "Date",
                value: new Date().toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                }),
              },
              {
                label: "Time",
                value: new Date().toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              },
              { label: "Status", value: "✓ Delivered" },
            ].map(({ label, value }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "0.5rem 0",
                  borderBottom: "1px solid #f1f5f9",
                }}
              >
                <span style={{ fontSize: "0.88rem", color: "#64748b" }}>
                  {label}
                </span>
                <span
                  style={{
                    fontSize: "0.88rem",
                    fontWeight: "600",
                    color: label === "Status" ? "#16a34a" : "#0f172a",
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "0.75rem 0",
              borderTop: "2px dashed #e2e8f0",
            }}
          >
            <span
              style={{ fontSize: "1rem", fontWeight: "700", color: "#0f172a" }}
            >
              Total Paid
            </span>
            <span
              style={{
                fontSize: "1.1rem",
                fontWeight: "700",
                color: "#16a34a",
              }}
            >
              ₹{newTotalPrice}
            </span>
          </div>
        </div>
      )}

      {/* Orders Table */}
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
            {orders.length} total
          </span>
        </div>

        {loading ? (
          <div
            style={{ textAlign: "center", padding: "3rem", color: "#94a3b8" }}
          >
            <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>⏳</div>
            <p>Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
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
              Go to Products page and place an order!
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
                  "Product",
                  "Quantity",
                  "Total Price",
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
              {orders.map((order, index) => (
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
                  <td
                    style={{
                      padding: "0.85rem 1rem",
                      color: "#0f172a",
                      fontWeight: "600",
                    }}
                  >
                    {order.productName || "—"}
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

export default CustomerOrders;
