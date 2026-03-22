import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe(
  "pk_test_51RuD4BGqwR1iezFZ7OpRHjfDvRYYxeYBkQLUHrjIWhAJIK3GAt09sgOxbMnlsi3Cqt1cpIhtpYSRbG8aNPKTNl8w00njGoxvR9",
);

const CheckoutForm = ({ amount, onSuccess, onCancel }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    setError("");
    try {
      const { data } = await axios.post(
        "http://localhost:3000/api/payment/create-payment-intent",
        { amount },
        { headers },
      );
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: { card: elements.getElement(CardElement) },
      });
      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
      } else if (result.paymentIntent.status === "succeeded") {
        onSuccess();
      }
    } catch (err) {
      setError("Payment failed. Please try again.");
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: "1.25rem" }}>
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
          Card Details
        </label>
        <div
          style={{
            padding: "0.85rem 1rem",
            border: "1.5px solid #e2e8f0",
            borderRadius: "10px",
            background: "#f8fafc",
          }}
        >
          <CardElement
            options={{
              hidePostalCode: true,
              style: {
                base: {
                  fontSize: "16px",
                  color: "#0f172a",
                  "::placeholder": { color: "#94a3b8" },
                },
                invalid: { color: "#ef4444" },
              },
            }}
          />
        </div>
        {error && (
          <p
            style={{
              color: "#ef4444",
              fontSize: "0.85rem",
              marginTop: "0.5rem",
            }}
          >
            {error}
          </p>
        )}
      </div>

      {/* Test card info */}
      <div
        style={{
          background: "#f0f9ff",
          borderRadius: "10px",
          padding: "0.75rem 1rem",
          marginBottom: "1.25rem",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.78rem",
            color: "#0891b2",
            fontWeight: "600",
          }}
        >
          Test Card: 4242 4242 4242 4242
        </p>
        <p
          style={{
            margin: "0.25rem 0 0",
            fontSize: "0.78rem",
            color: "#64748b",
          }}
        >
          Expiry: any future date | CVV: any 3 digits
        </p>
      </div>

      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button
          type="submit"
          disabled={!stripe || processing}
          style={{
            flex: 1,
            padding: "0.9rem",
            background: processing
              ? "#94a3b8"
              : "linear-gradient(135deg, #0891b2, #10b981)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "700",
            cursor: processing ? "not-allowed" : "pointer",
            fontSize: "1rem",
            boxShadow: "0 4px 12px rgba(8,145,178,0.3)",
          }}
        >
          {processing ? "Processing..." : `Pay ₹${amount}`}
        </button>
        <button
          type="button"
          onClick={onCancel}
          style={{
            flex: 1,
            padding: "0.9rem",
            background: "linear-gradient(135deg, #ef4444, #dc2626)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "700",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

const CustomerProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [orderModal, setOrderModal] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [showStripe, setShowStripe] = useState(false);
  const [cardForm, setCardForm] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    name: "",
  });
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [prodRes, catRes] = await Promise.all([
          axios.get("http://localhost:3000/api/products", { headers }),
          axios.get("http://localhost:3000/api/categories", { headers }),
        ]);
        if (prodRes.data.success) setProducts(prodRes.data.products);
        if (catRes.data.success) setCategories(catRes.data.categories);
      } catch (err) {
        alert("Error fetching data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleOrderClick = (product) => {
    setOrderModal(product);
    setQuantity(1);
    setShowPayment(false);
    setShowStripe(false);
  };

  const handleProceedToPayment = () => {
    if (quantity < 1 || quantity > orderModal.stock) return;
    setShowPayment(true);
  };

  const handleStripeSuccess = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/orders/place",
        { productId: orderModal._id, quantity },
        { headers },
      );
      if (res.data.success) {
        setShowStripe(false);
        setOrderModal(null);
        setShowPayment(false);
        navigate("/customer/dashboard/orders", {
          state: {
            newOrder: true,
            productName: orderModal.name,
            quantity,
            totalPrice: orderModal.price * quantity,
            paymentMethod: "card",
          },
        });
      }
    } catch (err) {
      alert("Order failed");
    }
  };

  const handlePayAndOrder = async () => {
    if (paymentMethod === "card") {
      setShowStripe(true);
      return;
    }
    if (paymentMethod === "upi") {
      if (!cardForm.upi) return alert("Please enter UPI ID");
    }
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    try {
      const res = await axios.post(
        "http://localhost:3000/api/orders/place",
        { productId: orderModal._id, quantity },
        { headers },
      );
      if (res.data.success) {
        setOrderModal(null);
        setShowPayment(false);
        navigate("/customer/dashboard/orders", {
          state: {
            newOrder: true,
            productName: orderModal.name,
            quantity,
            totalPrice: orderModal.price * quantity,
            paymentMethod,
          },
        });
      }
    } catch (err) {
      alert("An error occurred");
    } finally {
      setProcessing(false);
    }
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.name?.toLowerCase().startsWith(search.toLowerCase());
    const matchCategory = selectedCategory
      ? p.category?._id === selectedCategory
      : true;
    return matchSearch && matchCategory;
  });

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
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "1.75rem",
            fontWeight: "700",
            color: "#0f172a",
            margin: 0,
          }}
        >
          Products
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          Browse and order products
        </p>
      </div>

      {/* Filter + Search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1.5rem",
          gap: "1rem",
        }}
      >
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: "0.65rem 1rem",
            border: "1.5px solid #e2e8f0",
            borderRadius: "10px",
            fontSize: "0.9rem",
            outline: "none",
            color: "#0f172a",
            background: "white",
            width: "220px",
            cursor: "pointer",
          }}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.CategoryName}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "0.65rem 1rem",
            border: "1.5px solid #e2e8f0",
            borderRadius: "10px",
            fontSize: "0.9rem",
            outline: "none",
            background: "white",
            width: "250px",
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
        {loading ? (
          <div
            style={{ textAlign: "center", padding: "3rem", color: "#94a3b8" }}
          >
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
              No products found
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
                {["ID", "Name", "Category", "Price", "Stock", "Action"].map(
                  (h) => (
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
                  ),
                )}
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
                  <td style={{ padding: "0.85rem 1rem", color: "#64748b" }}>
                    {index + 1}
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
                    {p.category?.CategoryName || "—"}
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
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <button
                      onClick={() => handleOrderClick(p)}
                      disabled={p.stock === 0}
                      style={{
                        padding: "0.4rem 1.25rem",
                        background:
                          p.stock === 0
                            ? "#e2e8f0"
                            : "linear-gradient(135deg, #10b981, #059669)",
                        color: p.stock === 0 ? "#94a3b8" : "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: p.stock === 0 ? "not-allowed" : "pointer",
                        fontWeight: "600",
                        fontSize: "0.85rem",
                        boxShadow:
                          p.stock > 0
                            ? "0 2px 8px rgba(16,185,129,0.3)"
                            : "none",
                      }}
                    >
                      {p.stock === 0 ? "Out of Stock" : "Order"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Order Quantity Modal */}
      {orderModal && !showPayment && !showStripe && (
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
              maxWidth: "420px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
              }}
            >
              <h2
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "700",
                  color: "#0f172a",
                  margin: 0,
                }}
              >
                Place Order
              </h2>
              <button
                onClick={() => setOrderModal(null)}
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
            <div
              style={{
                background: "#f8fafc",
                borderRadius: "12px",
                padding: "1rem",
                marginBottom: "1.25rem",
              }}
            >
              {[
                { label: "Product", value: orderModal.name },
                { label: "Price per unit", value: `₹${orderModal.price}` },
                { label: "Available stock", value: orderModal.stock },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                  }}
                >
                  <span style={{ fontSize: "0.85rem", color: "#64748b" }}>
                    {label}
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
            <div style={{ marginBottom: "1rem" }}>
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
                Quantity
              </label>
              <input
                type="number"
                min="1"
                max={orderModal.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "0.75rem 0",
                borderTop: "1px solid #f1f5f9",
                marginBottom: "1.25rem",
              }}
            >
              <span
                style={{
                  fontSize: "1rem",
                  fontWeight: "700",
                  color: "#0f172a",
                }}
              >
                Total
              </span>
              <span
                style={{
                  fontSize: "1rem",
                  fontWeight: "700",
                  color: "#0891b2",
                }}
              >
                ₹{orderModal.price * quantity}
              </span>
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button
                onClick={handleProceedToPayment}
                disabled={quantity < 1 || quantity > orderModal.stock}
                style={{
                  flex: 1,
                  padding: "0.8rem",
                  background: "linear-gradient(135deg, #0891b2, #10b981)",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "0.95rem",
                }}
              >
                Proceed to Payment →
              </button>
              <button
                onClick={() => setOrderModal(null)}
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
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Method Modal */}
      {orderModal && showPayment && !showStripe && (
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
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
              }}
            >
              <h2
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "700",
                  color: "#0f172a",
                  margin: 0,
                }}
              >
                Payment
              </h2>
              <button
                onClick={() => setShowPayment(false)}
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
            <div
              style={{
                background: "linear-gradient(135deg, #f0f9ff, #f0fdf4)",
                borderRadius: "12px",
                padding: "1rem",
                marginBottom: "1.25rem",
              }}
            >
              <p
                style={{
                  margin: "0 0 0.5rem",
                  fontSize: "0.78rem",
                  fontWeight: "600",
                  color: "#64748b",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Order Summary
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.3rem",
                }}
              >
                <span style={{ fontSize: "0.88rem", color: "#64748b" }}>
                  {orderModal.name} × {quantity}
                </span>
                <span
                  style={{
                    fontSize: "0.88rem",
                    fontWeight: "600",
                    color: "#0f172a",
                  }}
                >
                  ₹{orderModal.price * quantity}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: "0.5rem",
                  borderTop: "1px solid #e2e8f0",
                }}
              >
                <span
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "700",
                    color: "#0f172a",
                  }}
                >
                  Total Amount
                </span>
                <span
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "700",
                    color: "#0891b2",
                  }}
                >
                  ₹{orderModal.price * quantity}
                </span>
              </div>
            </div>
            <div style={{ marginBottom: "1.25rem" }}>
              <p
                style={{
                  fontSize: "0.78rem",
                  fontWeight: "600",
                  color: "#64748b",
                  marginBottom: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Payment Method
              </p>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                {[
                  { value: "card", label: "💳 Stripe" },
                  { value: "upi", label: "📱 UPI" },
                  { value: "cash", label: "💵 Cash" },
                ].map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setPaymentMethod(value)}
                    style={{
                      flex: 1,
                      padding: "0.6rem",
                      border: `2px solid ${paymentMethod === value ? "#0891b2" : "#e2e8f0"}`,
                      borderRadius: "10px",
                      background: paymentMethod === value ? "#f0f9ff" : "white",
                      color: paymentMethod === value ? "#0891b2" : "#64748b",
                      fontWeight: "600",
                      cursor: "pointer",
                      fontSize: "0.85rem",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {paymentMethod === "upi" && (
              <div style={{ marginBottom: "1.25rem" }}>
                <input
                  type="text"
                  placeholder="Enter UPI ID (e.g. name@upi)"
                  onChange={(e) =>
                    setCardForm({ ...cardForm, upi: e.target.value })
                  }
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#0891b2")}
                  onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                />
              </div>
            )}
            {paymentMethod === "cash" && (
              <div
                style={{
                  background: "#f0fdf4",
                  borderRadius: "10px",
                  padding: "0.75rem 1rem",
                  marginBottom: "1.25rem",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.88rem",
                    color: "#16a34a",
                    fontWeight: "600",
                  }}
                >
                  💵 Pay ₹{orderModal.price * quantity} at the counter
                </p>
              </div>
            )}
            {paymentMethod === "card" && (
              <div
                style={{
                  background: "#f0f9ff",
                  borderRadius: "10px",
                  padding: "0.75rem 1rem",
                  marginBottom: "1.25rem",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.78rem",
                    color: "#0891b2",
                    fontWeight: "600",
                  }}
                >
                  🔒 Secured by Stripe — Click Pay to enter card details
                </p>
              </div>
            )}
            <button
              onClick={handlePayAndOrder}
              disabled={processing}
              style={{
                width: "100%",
                padding: "0.9rem",
                background: processing
                  ? "#94a3b8"
                  : "linear-gradient(135deg, #0891b2, #10b981)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontWeight: "700",
                cursor: processing ? "not-allowed" : "pointer",
                fontSize: "1rem",
                boxShadow: "0 4px 12px rgba(8,145,178,0.3)",
              }}
            >
              {processing
                ? "Processing..."
                : `Pay ₹${orderModal.price * quantity}`}
            </button>
          </div>
        </div>
      )}

      {/* Stripe Payment Modal */}
      {showStripe && orderModal && (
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
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "700",
                    color: "#0f172a",
                    margin: 0,
                  }}
                >
                  Secure Payment
                </h2>
                <p
                  style={{
                    margin: "0.2rem 0 0",
                    fontSize: "0.78rem",
                    color: "#64748b",
                  }}
                >
                  🔒 Powered by Stripe
                </p>
              </div>
              <button
                onClick={() => setShowStripe(false)}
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
            <div
              style={{
                background: "linear-gradient(135deg, #f0f9ff, #f0fdf4)",
                borderRadius: "12px",
                padding: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.3rem",
                }}
              >
                <span style={{ fontSize: "0.88rem", color: "#64748b" }}>
                  {orderModal.name} × {quantity}
                </span>
                <span
                  style={{
                    fontSize: "0.88rem",
                    fontWeight: "600",
                    color: "#0f172a",
                  }}
                >
                  ₹{orderModal.price * quantity}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: "0.5rem",
                  borderTop: "1px solid #e2e8f0",
                }}
              >
                <span
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "700",
                    color: "#0f172a",
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "700",
                    color: "#0891b2",
                  }}
                >
                  ₹{orderModal.price * quantity}
                </span>
              </div>
            </div>
            <Elements stripe={stripePromise}>
              <CheckoutForm
                amount={orderModal.price * quantity}
                onSuccess={handleStripeSuccess}
                onCancel={() => setShowStripe(false)}
              />
            </Elements>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerProducts;
