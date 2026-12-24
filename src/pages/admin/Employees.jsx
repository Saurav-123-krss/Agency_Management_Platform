import { useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminHeader from "../../components/admin/AdminHeader.jsx";

export default function Employees() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Amit Kumar",
      email: "amit@gmail.com",
      role: "Frontend Developer",
      status: "Active",
    },
    {
      id: 2,
      name: "Neha Verma",
      email: "neha@gmail.com",
      role: "UI/UX Designer",
      status: "Active",
    },
    {
      id: 3,
      name: "Rahul Singh",
      email: "rahul@gmail.com",
      role: "Backend Developer",
      status: "Inactive",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEmployee = {
      id: Date.now(),
      ...formData,
      status: "Active",
    };

    setEmployees((previous) => [...previous, newEmployee]);

    setFormData({
      name: "",
      email: "",
      role: "",
    });

    setShowForm(false);
  };

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-black">Employees</h1>
              <p className="text-gray-500 mt-2">
                Manage your agency employees.
              </p>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-[#151613] text-white px-5 py-3 rounded-lg"
            >
              + Add Employee
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 mb-8 shadow-sm"
            >
              <h2 className="text-xl font-bold mb-5">Add New Employee</h2>

              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Employee Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="border p-3 rounded-lg"
                  required
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="border p-3 rounded-lg"
                  required
                />

                <input
                  type="text"
                  placeholder="Job Role"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                  className="border p-3 rounded-lg"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-5 bg-[#151613] text-white px-6 py-3 rounded-lg"
              >
                Save Employee
              </button>
            </form>
          )}

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-6">
              All Employees ({employees.length})
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-gray-500 text-sm">
                    <th className="py-4">Name</th>
                    <th className="py-4">Email</th>
                    <th className="py-4">Role</th>
                    <th className="py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id} className="border-b last:border-0">
                      <td className="py-4 font-semibold">{employee.name}</td>

                      <td className="py-4 text-gray-600">{employee.email}</td>

                      <td className="py-4 text-gray-600">{employee.role}</td>

                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            employee.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {employee.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
