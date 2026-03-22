import { Outlet } from "react-router-dom";
import CustomerSidebar from "../components/CustomerSidebar";

const CustomerDashboard = () => {
  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div
        style={{
          marginLeft: "240px",
          padding: "1.5rem",
          flex: 1,
          minHeight: "100vh",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default CustomerDashboard;
