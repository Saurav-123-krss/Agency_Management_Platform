import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar.jsx";
import Home from "./pages/Home.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminDash from "./pages/admin/AdminDash.jsx";
import Requests from "./pages/admin/Requests.jsx";
import Employees from "./pages/admin/Employees.jsx";
import Clients from "./pages/admin/Clients.jsx";
import Projects from "./pages/admin/Projects.jsx";
import EmployeeDash from "./pages/employee/EmployeeDash.jsx";
import EmployeeLogin from "./pages/employee/EmployeeLogin.jsx";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
          </>
        }
      />

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/requests" element={<Requests />} />
      <Route path="/admin/dashboard" element={<AdminDash />} />
      <Route path="/admin/employees" element={<Employees />} />
      <Route path="/admin/Clients" element={<Clients />} />
      <Route path="/admin/Projects" element={<Projects />} />
      <Route path="/employee/dashboard" element={<EmployeeDash />} />
      <Route path="/employee/login" element={<EmployeeLogin />} />
    </Routes>
  );
}
