import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

export default function EmployeeDashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [employeeName, setEmployeeName] = useState("");

  const token = localStorage.getItem("access_token");
  const userId = localStorage.getItem("user_id");
  const role = localStorage.getItem("user_role");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchProjects = async () => {
    try {
      const response = await API.get(`/projects/employee/${userId}`, config);
      setProjects(response.data);

      const profileResponse = await API.get("/employees/me", config);
      setEmployeeName(profileResponse.data.name);

    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
        return;
      }

      setError(err.response?.data?.detail || "Unable to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || role !== "employee" || !userId) {
      navigate("/employee/login");
      return;
    }

    fetchProjects();
  }, []);

  const updateStatus = async (projectId, status) => {
    setUpdatingId(projectId);
    setError("");

    try {
      await API.put(`/projects/${projectId}/status`, { status }, config);

      setProjects((previousProjects) =>
        previousProjects.map((project) =>
          project.id === projectId ? { ...project, status } : project,
        ),
      );
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to update project status.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_role");
    localStorage.removeItem("isEmployeeLoggedIn");

    navigate("/employee/login");
  };

  return (
    <div className="min-h-screen bg-[#FFF2E1]">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-10">
        <h1 className="text-2xl font-bold text-black"></h1>

        <div className="flex items-center gap-4">
          <span className="font-medium text-black">
            {employeeName ? `Welcome, ${employeeName}` : "Loading..."}
          </span>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-black px-5 py-2 text-white hover:bg-gray-800"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        <h2 className="mb-2 text-3xl font-bold text-black">My Projects</h2>

        <p className="mb-8 text-gray-700">
          View your assigned projects and update their progress.
        </p>

        {error && (
          <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-gray-700">Loading projects...</p>
        ) : projects.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <h3 className="text-xl font-semibold text-black">
              No Projects Assigned
            </h3>
            <p className="mt-2 text-gray-600">
              Your assigned projects will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-1 md:grid-rows-2 lg:grid-rows-2">
            {projects.map((project) => (
              <div
                key={project.id}
                className="h-auto min-h-0 min-w-0 self-start rounded-xl bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-black">
                    {project.project_name}
                  </h3>

                  <span className="rounded-full bg-[#FFF2E1] px-3 py-1 text-xs font-semibold text-black">
                    {project.status}
                  </span>
                </div>

                <p className="mb-4 min-w-0 max-w-full text-sm text-gray-600 whitespace-pre-wrap [overflow-wrap:anywhere]">
                  {project.description || "No description available."}
                </p>

                <div className="space-y-2 text-sm text-gray-700">
                  <p>
                    <strong>Project ID:</strong> {project.id}
                  </p>
                  <p>
                    <strong>Category:</strong> {project.category}
                  </p>
                  <p>
                    <strong>Deadline:</strong> {project.deadline}
                  </p>
                </div>

                <div className="mt-6">
                  <label className="mb-2 block text-sm font-semibold text-black">
                    Update Status
                  </label>

                  <select
                    value={project.status}
                    disabled={
                      updatingId === project.id ||
                      project.status === "Completed"
                    }
                    onChange={(e) => updateStatus(project.id, e.target.value)}
                    className="w-50% rounded-lg border border-gray-300 bg-white px-3 py-3 text-black outline-none focus:border-black disabled:opacity-60"
                  >
                    <option value="Assigned">Assigned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                  {updatingId === project.id && (
                    <p className="mt-2 text-sm text-gray-500">
                      Updating status...
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
