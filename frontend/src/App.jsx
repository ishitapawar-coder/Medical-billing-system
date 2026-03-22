import "./App.css";
import Categories from "./components/Categories";
import Suppliers from "./components/Suppliers";
import Products from "./components/Product";
import Users from "./components/Users";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/login";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashbord";
import CustomerDashboard from "./pages/CustomerDashboard";
import CustomerProfile from "./pages/customer/CustomerProfile";
import CustomerProducts from "./pages/customer/CustomerProducts";
import CustomerOrders from "./pages/customer/CustomerOrders";
import AdminOrders from "./components/AdminOrders";
import AdminProfile from "./components/AdminProfile";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />

        {/* Admin routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="products" element={<Products />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="users" element={<Users />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>

        {/* Customer routes */}
        <Route
          path="/customer/dashboard"
          element={
            <ProtectedRoute role="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<CustomerProfile />} />
          <Route path="products" element={<CustomerProducts />} />
          <Route path="orders" element={<CustomerOrders />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
