import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  MdDashboard,
  MdCategory,
  MdInventory,
  MdPeople,
  MdPerson,
  MdLogout,
} from "react-icons/md";
import { FaTruck, FaShoppingCart } from "react-icons/fa";

const menuItems = [
  { label: "Dashboard", path: "/admin/dashboard", icon: <MdDashboard /> },
  {
    label: "Categories",
    path: "/admin/dashboard/categories",
    icon: <MdCategory />,
    isParent: true,
  },
  {
    label: "Products",
    path: "/admin/dashboard/products",
    icon: <MdInventory />,
    isParent: false,
  },
  {
    label: "Suppliers",
    path: "/admin/dashboard/suppliers",
    icon: <FaTruck />,
    isParent: false,
  },
  {
    label: "Orders",
    path: "/admin/dashboard/orders",
    icon: <FaShoppingCart />,
    isParent: false,
  },
  {
    label: "Users",
    path: "/admin/dashboard/users",
    icon: <MdPeople />,
    isParent: false,
  },
  {
    label: "Profile",
    path: "/admin/dashboard/profile",
    icon: <MdPerson />,
    isParent: false,
  },
];

const Sidebar = () => {
  const { logout } = useAuth();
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
      {/* Logo area */}
      <div style={{ marginBottom: "2rem", padding: "0.5rem" }}>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: "700",
            margin: 0,
            color: "white",
            letterSpacing: "0.3px",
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
          Inventory Management
        </p>
      </div>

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
              end={item.isParent}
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

export default Sidebar;
