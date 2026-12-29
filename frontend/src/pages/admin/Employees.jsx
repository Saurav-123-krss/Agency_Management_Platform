import { useEffect, useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminHeader from "../../components/admin/AdminHeader.jsx";
import API from "../../api/axios";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("access_token")}`,
    },
  });

  // Fetch employees from PostgreSQL through FastAPI
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/employees/", getConfig());

      setEmployees(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Add employee to database
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await API.post("/employees/register", formData, getConfig());

      setSuccess("Employee added successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "",
      });

      setShowForm(false);

      await fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to add employee.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-black">Employees</h1>
              <p className="mt-2 text-gray-500">
                Manage your agency employees.
              </p>
            </div>

            <button
              onClick={() => {
                setShowForm(!showForm);
                setError("");
                setSuccess("");
              }}
              className="rounded-lg bg-[#151613] px-5 py-3 text-white"
            >
              + Add Employee
            </button>
          </div>

          {error && (
            <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-lg bg-green-100 p-4 text-green-700">
              {success}
            </div>
          )}

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="mb-8 rounded-2xl bg-white p-6 shadow-sm"
            >
              <h2 className="mb-5 text-xl font-bold">Add New Employee</h2>

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Employee Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border p-3"
                  required
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border p-3"
                  required
                />

                <input
                  type="password"
                  placeholder="Temporary Password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border p-3"
                  minLength={8}
                  required
                />

                <input
                  type="text"
                  placeholder="Job Role (e.g. Designer)"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      role: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border p-3"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="mt-5 rounded-lg bg-[#151613] px-6 py-3 text-white disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Employee"}
              </button>
            </form>
          )}

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">
              All Employees ({employees.length})
            </h2>

            {loading ? (
              <p className="py-8 text-center text-gray-500">
                Loading employees...
              </p>
            ) : employees.length === 0 ? (
              <p className="py-8 text-center text-gray-500">
                No employees found.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b text-sm text-gray-500">
                      <th className="py-4">ID</th>
                      <th className="py-4">Name</th>
                      <th className="py-4">Email</th>
                      <th className="py-4">Role</th>
                    </tr>
                  </thead>

                  <tbody>
                    {employees.map((employee) => (
                      <tr key={employee.id} className="border-b last:border-0">
                        <td className="py-4">{employee.id}</td>

                        <td className="py-4 font-semibold">{employee.name}</td>

                        <td className="py-4 text-gray-600">{employee.email}</td>

                        <td className="py-4 text-gray-600">
                          {employee.role || "Not specified"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
