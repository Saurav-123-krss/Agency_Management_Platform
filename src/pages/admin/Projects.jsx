import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../api/axios";
import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminHeader from "../../components/admin/AdminHeader.jsx";

export default function Projects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedEmployees, setSelectedEmployees] = useState({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch projects and employees from FastAPI
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("access_token");
      const role = localStorage.getItem("user_role");

      if (!token || role !== "admin") {
        navigate("/admin/login");
        return;
      }

      try {
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const [projectResponse, employeeResponse] = await Promise.all([
          API.get("/projects/", config),
          API.get("/employees/", config),
        ]);

        setProjects(projectResponse.data);
        setEmployees(employeeResponse.data);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("user_id");
          localStorage.removeItem("user_role");

          navigate("/admin/login");
          return;
        }

        setError(err.response?.data?.detail || "Unable to load projects.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  // Search and filter projects
  const filteredProjects = projects.filter((project) => {
    const employee = employees.find((item) => item.id === project.employee_id);

    const employeeName = employee?.name || "";

    const matchesSearch = `
      ${project.project_name}
      ${project.client_id}
      ${employeeName}
    `
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Assign employee using FastAPI
  const handleAssign = async (projectId) => {
    const employeeId = selectedEmployees[projectId];

    if (!employeeId) {
      setError("Please select an employee first.");
      setMessage("");
      return;
    }

    const token = localStorage.getItem("access_token");

    try {
      setError("");
      setMessage("");

      const response = await API.put(
        `/projects/${projectId}/assign`,
        {
          employee_id: Number(employeeId),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // Update project using backend response
      setProjects((previousProjects) =>
        previousProjects.map((project) =>
          project.id === projectId
            ? {
                ...project,
                employee_id: response.data.employee_id,
                status: response.data.status,
              }
            : project,
        ),
      );

      setMessage(
        `Employee ${response.data.employee_name} assigned successfully!`,
      );

      setSelectedEmployees((previous) => ({
        ...previous,
        [projectId]: "",
      }));

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user_id");
        localStorage.removeItem("user_role");

        navigate("/admin/login");
        return;
      }

      setError(err.response?.data?.detail || "Unable to assign employee.");
    }
  };

  // Status styles
  const statusStyles = {
    Pending: "bg-yellow-100 text-yellow-700",
    Assigned: "bg-purple-100 text-purple-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
  };

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-8">
          {/* Page Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-black">Projects</h1>

            <p className="text-gray-500 mt-2">
              Manage projects and assign employees.
            </p>
          </div>

          {/* Success Message */}
          {message && (
            <div className="bg-green-100 text-green-700 p-4 rounded-lg mb-5">
              {message}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
              {error}
            </div>
          )}

          {/* Search and Filter */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-black">
                  All Projects ({filteredProjects.length})
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  View and manage project assignments.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="border border-[#E8DCCB] rounded-lg px-4 py-3 outline-none focus:border-black"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-[#E8DCCB] rounded-lg px-4 py-3 outline-none"
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Projects Table */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="overflow-x-auto">
              {loading ? (
                <p className="text-center text-gray-500 py-8">
                  Loading projects...
                </p>
              ) : (
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b text-gray-500 text-sm">
                      <th className="py-4">Project</th>
                      <th className="py-4">Client</th>
                      <th className="py-4">Employee</th>
                      <th className="py-4">Deadline</th>
                      <th className="py-4">Status</th>
                      <th className="py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredProjects.map((project) => {
                      const assignedEmployee = employees.find(
                        (employee) => employee.id === project.employee_id,
                      );

                      return (
                        <tr key={project.id} className="border-b last:border-0">
                          <td className="py-4 font-semibold text-black">
                            {project.project_name}
                          </td>

                          <td className="py-4 text-gray-600">
                            {project.client_id}
                          </td>

                          <td className="py-4">
                            <select
                              value={
                                selectedEmployees[project.id] ??
                                (project.employee_id
                                  ? String(project.employee_id)
                                  : "")
                              }
                              onChange={(e) =>
                                setSelectedEmployees((previous) => ({
                                  ...previous,
                                  [project.id]: e.target.value,
                                }))
                              }
                              className="border border-[#E8DCCB] rounded-lg p-2 outline-none"
                            >
                              <option value="">
                                {assignedEmployee
                                  ? assignedEmployee.name
                                  : "Select Employee"}
                              </option>

                              {employees.map((employee) => (
                                <option key={employee.id} value={employee.id}>
                                  {employee.name}
                                </option>
                              ))}
                            </select>
                          </td>

                          <td className="py-4 text-gray-600">
                            {project.deadline}
                          </td>

                          <td className="py-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs ${
                                statusStyles[project.status] ||
                                "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {project.status}
                            </span>
                          </td>

                          <td className="py-4">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleAssign(project.id)}
                                className="bg-[#151613] text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                              >
                                Assign
                              </button>

                              <button
                                onClick={() =>
                                  navigate(`/project/${project.id}`)
                                }
                                className="bg-[#FFF2E1] text-black px-4 py-2 rounded-lg hover:bg-[#E8DCCB] transition"
                              >
                                View Details
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}

              {/* Empty State */}
              {!loading && filteredProjects.length === 0 && (
                <p className="text-center text-gray-500 py-8">
                  No projects found.
                </p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
