import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";

const CustomerProfile = () => {
  const { user, login } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: user?.address || "",
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await axios.put(
        `http://localhost:3000/api/users/${user.id}`,
        form,
        { headers },
      );
      if (res.data.success) {
        login({ ...user, ...form }, localStorage.getItem("token"));
        setEditing(false);
      } else alert("Failed to update profile");
    } catch (err) {
      alert("An error occurred");
    } finally {
      setLoading(false);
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
    background: editing ? "white" : "#f8fafc",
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
          My Profile
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          View and update your profile details
        </p>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "2rem",
          maxWidth: "500px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
          border: "1px solid #e2e8f0",
        }}
      >
        {/* Avatar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0891b2, #10b981)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.75rem",
              fontWeight: "700",
              color: "white",
            }}
          >
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: "1.1rem",
                fontWeight: "700",
                color: "#0f172a",
              }}
            >
              {user?.name}
            </h2>
            <span
              style={{
                background: "#f0fdf4",
                color: "#16a34a",
                padding: "0.2rem 0.6rem",
                borderRadius: "6px",
                fontSize: "0.78rem",
                fontWeight: "700",
              }}
            >
              Customer
            </span>
          </div>
        </div>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            { label: "Name", key: "name", type: "text" },
            { label: "Email", key: "email", type: "email" },
            { label: "Address", key: "address", type: "text" },
          ].map(({ label, key, type }) => (
            <div key={key}>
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
                {label}
              </label>
              <input
                type={type}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                disabled={!editing}
                style={inputStyle}
                onFocus={(e) =>
                  editing && (e.target.style.borderColor = "#0891b2")
                }
                onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
              />
            </div>
          ))}

          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
            {editing ? (
              <>
                <button
                  onClick={handleSave}
                  disabled={loading}
                  style={{
                    flex: 1,
                    padding: "0.8rem",
                    background: "linear-gradient(135deg, #0891b2, #10b981)",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    boxShadow: "0 4px 12px rgba(8,145,178,0.3)",
                  }}
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  onClick={() => setEditing(false)}
                  style={{
                    flex: 1,
                    padding: "0.8rem",
                    background: "linear-gradient(135deg, #ef4444, #dc2626)",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setEditing(true)}
                style={{
                  flex: 1,
                  padding: "0.8rem",
                  background: "linear-gradient(135deg, #0891b2, #10b981)",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  boxShadow: "0 4px 12px rgba(8,145,178,0.3)",
                }}
              >
                ✎ Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
