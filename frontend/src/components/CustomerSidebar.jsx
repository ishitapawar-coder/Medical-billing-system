import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { MdPerson, MdShoppingCart, MdLogout } from "react-icons/md";

import { FaBoxOpen } from "react-icons/fa";

const menuItems = [
  { label: "My Profile", path: "/customer/dashboard", icon: <MdPerson /> },
  {
    label: "Products",
    path: "/customer/dashboard/products",
    icon: <FaBoxOpen />,
  },
  {
    label: "Orders",
    path: "/customer/dashboard/orders",
    icon: <MdShoppingCart />,
  },
];

const CustomerSidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        width: "240px",
        background: "#111827",
        color: "white",
        padding: "1.25rem",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo */}
      <div style={{ marginBottom: "2rem", padding: "0.5rem" }}>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: "700",
            margin: 0,
            color: "white",
          }}
        >
          Medical Store
        </h2>
        <p
          style={{
            fontSize: "0.72rem",
            color: "#6b7280",
            margin: "0.25rem 0 0 0",
          }}
        >
          Customer Portal
        </p>
      </div>

      {/* User info */}
      <div
        style={{
          background: "#1f2937",
          borderRadius: "10px",
          padding: "0.75rem 1rem",
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #0891b2, #10b981)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1rem",
            fontWeight: "700",
            color: "white",
          }}
        >
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p
            style={{
              margin: 0,
              fontSize: "0.85rem",
              fontWeight: "600",
              color: "white",
            }}
          >
            {user?.name}
          </p>
          <p style={{ margin: 0, fontSize: "0.72rem", color: "#6b7280" }}>
            Customer
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.25rem",
          flex: 1,
        }}
      >
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                color: isActive ? "white" : "#9ca3af",
                textDecoration: "none",
                padding: "0.65rem 1rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                display: "flex",
                alignItems: "center",
                gap: "0.85rem",
                background: isActive ? "#1f2937" : "transparent",
                fontWeight: isActive ? "600" : "400",
                borderLeft: isActive
                  ? "3px solid #0891b2"
                  : "3px solid transparent",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#1f2937")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = isActive
                  ? "#1f2937"
                  : "transparent")
              }
            >
              <span
                style={{
                  fontSize: "1.1rem",
                  color: isActive ? "#0891b2" : "#6b7280",
                }}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        style={{
          color: "#9ca3af",
          background: "none",
          border: "none",
          padding: "0.65rem 1rem",
          textAlign: "left",
          cursor: "pointer",
          fontSize: "0.9rem",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
          borderLeft: "3px solid transparent",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#1f2937";
          e.currentTarget.style.color = "white";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "#9ca3af";
        }}
      >
        <span style={{ fontSize: "1.1rem" }}>
          <MdLogout />
        </span>
        Logout
      </button>
    </div>
  );
};

export default CustomerSidebar;
