import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import axios from "axios";

const stripePromise = loadStripe("pk_test_your_publishable_key_here");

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
      // create payment intent on backend
      const { data } = await axios.post(
        "http://localhost:3000/api/payment/create-payment-intent",
        { amount },
        { headers },
      );

      // confirm payment on frontend
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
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
      <div style={{ marginBottom: "1.5rem" }}>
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
          Card Details
        </p>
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

const StripePayment = ({
  amount,
  productName,
  quantity,
  onSuccess,
  onCancel,
}) => {
  return (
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
        {/* Header */}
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
            Secure Payment
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span style={{ fontSize: "0.75rem", color: "#64748b" }}>
              Powered by
            </span>
            <span
              style={{
                fontSize: "0.85rem",
                fontWeight: "700",
                color: "#6366f1",
              }}
            >
              Stripe
            </span>
          </div>
        </div>

        {/* Order Summary */}
        <div
          style={{
            background: "linear-gradient(135deg, #f0f9ff, #f0fdf4)",
            borderRadius: "12px",
            padding: "1rem",
            marginBottom: "1.5rem",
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
              {productName} × {quantity}
            </span>
            <span
              style={{
                fontSize: "0.88rem",
                fontWeight: "600",
                color: "#0f172a",
              }}
            >
              ₹{amount}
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
              ₹{amount}
            </span>
          </div>
        </div>

        <Elements stripe={stripePromise}>
          <CheckoutForm
            amount={amount}
            onSuccess={onSuccess}
            onCancel={onCancel}
          />
        </Elements>
      </div>
    </div>
  );
};

export default StripePayment;
