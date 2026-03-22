import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const Dashbord = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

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

export default Dashbord;
