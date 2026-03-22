import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const AdminProfile = () => {
  const { user, login } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: user?.address || "",
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswordSection, setShowPasswordSection] = useState(false);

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
        alert("Profile updated successfully!");
      } else alert("Failed to update profile");
    } catch (err) {
      alert("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      address: user?.address || "",
    });
    setEditing(false);
  };

  const inputStyle = (editable) => ({
    width: "100%",
    padding: "0.75rem 1rem",
    border: `1.5px solid ${editable ? "#e2e8f0" : "#f1f5f9"}`,
    borderRadius: "10px",
    fontSize: "0.9rem",
    outline: "none",
    color: editable ? "#0f172a" : "#64748b",
    background: editable ? "#f8fafc" : "#f8fafc",
    boxSizing: "border-box",
    cursor: editable ? "text" : "default",
  });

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
          My Profile
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          Manage your admin profile details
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
        {/* Left Card — Avatar + Info */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "2rem",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            border: "1px solid #e2e8f0",
            textAlign: "center",
          }}
        >
          {/* Avatar */}
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0891b2, #10b981)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              fontWeight: "700",
              color: "white",
              margin: "0 auto 1rem",
            }}
          >
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <h2
            style={{
              fontSize: "1.1rem",
              fontWeight: "700",
              color: "#0f172a",
              margin: "0 0 0.25rem",
            }}
          >
            {user?.name}
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: "0.85rem",
              margin: "0 0 1rem",
            }}
          >
            {user?.email}
          </p>

          {/* Role badge */}
          <span
            style={{
              background: "linear-gradient(135deg, #0891b2, #10b981)",
              color: "white",
              padding: "0.3rem 1rem",
              borderRadius: "20px",
              fontSize: "0.82rem",
              fontWeight: "700",
            }}
          >
            Admin
          </span>

          {/* Stats */}
          <div
            style={{
              marginTop: "1.5rem",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.75rem",
            }}
          >
            {[
              { label: "Role", value: "Admin" },
              { label: "Status", value: "Active" },
            ].map(({ label, value }) => (
              <div
                key={label}
                style={{
                  background: "#f8fafc",
                  borderRadius: "10px",
                  padding: "0.75rem",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.72rem",
                    color: "#64748b",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    margin: "0.25rem 0 0",
                    fontSize: "0.9rem",
                    fontWeight: "700",
                    color: "#0f172a",
                  }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card — Edit Form */}
        <div
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          {/* Profile Details */}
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
                marginBottom: "1.5rem",
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: "1rem",
                    fontWeight: "700",
                    color: "#0f172a",
                    margin: 0,
                  }}
                >
                  Profile Details
                </h2>
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "#94a3b8",
                    margin: "0.25rem 0 0",
                  }}
                >
                  {editing
                    ? "Edit your information below"
                    : "Click Edit to update your info"}
                </p>
              </div>
              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  style={{
                    padding: "0.5rem 1.25rem",
                    background: "linear-gradient(135deg, #0891b2, #10b981)",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    boxShadow: "0 2px 8px rgba(8,145,178,0.3)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-1px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  ✎ Edit Profile
                </button>
              )}
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              {[
                {
                  label: "Full Name",
                  key: "name",
                  type: "text",
                  placeholder: "Enter your name",
                },
                {
                  label: "Email Address",
                  key: "email",
                  type: "email",
                  placeholder: "Enter your email",
                },
                {
                  label: "Address",
                  key: "address",
                  type: "text",
                  placeholder: "Enter your address",
                },
              ].map(({ label, key, type, placeholder }) => (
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
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) =>
                      editing && setForm({ ...form, [key]: e.target.value })
                    }
                    disabled={!editing}
                    style={inputStyle(editing)}
                    onFocus={(e) =>
                      editing && (e.target.style.borderColor = "#0891b2")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = editing
                        ? "#e2e8f0"
                        : "#f1f5f9")
                    }
                  />
                </div>
              ))}

              {editing && (
                <div
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    marginTop: "0.5rem",
                  }}
                >
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    style={{
                      flex: 1,
                      padding: "0.8rem",
                      background: "linear-gradient(135deg, #10b981, #059669)",
                      color: "white",
                      border: "none",
                      borderRadius: "10px",
                      fontWeight: "600",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                      boxShadow: "0 4px 12px rgba(16,185,129,0.3)",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "translateY(-1px)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "translateY(0)")
                    }
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                  <button
                    onClick={handleCancel}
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
              )}
            </div>
          </div>

          {/* Change Password Section */}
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
                marginBottom: showPasswordSection ? "1.5rem" : 0,
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: "1rem",
                    fontWeight: "700",
                    color: "#0f172a",
                    margin: 0,
                  }}
                >
                  Change Password
                </h2>
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "#94a3b8",
                    margin: "0.25rem 0 0",
                  }}
                >
                  Update your account password
                </p>
              </div>
              <button
                onClick={() => setShowPasswordSection(!showPasswordSection)}
                style={{
                  padding: "0.5rem 1.25rem",
                  background: showPasswordSection
                    ? "linear-gradient(135deg, #ef4444, #dc2626)"
                    : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                }}
              >
                {showPasswordSection ? "Cancel" : "Change Password"}
              </button>
            </div>

            {showPasswordSection && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                {[
                  { label: "Current Password", key: "currentPassword" },
                  { label: "New Password", key: "newPassword" },
                  { label: "Confirm New Password", key: "confirmPassword" },
                ].map(({ label, key }) => (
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
                      type="password"
                      placeholder={`Enter ${label.toLowerCase()}`}
                      value={passwordForm[key]}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          [key]: e.target.value,
                        })
                      }
                      style={inputStyle(true)}
                      onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                      onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                    />
                  </div>
                ))}
                <button
                  onClick={() => {
                    if (
                      passwordForm.newPassword !== passwordForm.confirmPassword
                    ) {
                      alert("New passwords do not match!");
                      return;
                    }
                    if (passwordForm.newPassword.length < 6) {
                      alert("Password must be at least 6 characters!");
                      return;
                    }
                    alert("Password change feature coming soon!");
                  }}
                  style={{
                    padding: "0.8rem",
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    boxShadow: "0 4px 12px rgba(99,102,241,0.3)",
                    marginTop: "0.5rem",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-1px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  Update Password
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
