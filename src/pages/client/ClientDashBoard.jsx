import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

export default function ClientDashboard() {
  const navigate = useNavigate();

  const [clientName, setClientName] = useState("");

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      const token = localStorage.getItem("access_token");
      const userId = localStorage.getItem("user_id");

      // Check authentication
      if (!token || !userId) {
        navigate("/client/login");
        return;
      }

      try {
        // Get logged-in client's projects from FastAPI
        const response = await API.get(`/projects/client/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProjects(response.data);

        const profileResponse = await API.get("/clients/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setClientName(profileResponse.data.name);

      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("user_id");
          localStorage.removeItem("user_role");
          localStorage.removeItem("isClientLoggedIn");

          navigate("/client/login");
        } else {
          setError(err.response?.data?.detail || "Unable to load projects.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_role");
    localStorage.removeItem("isClientLoggedIn");
    localStorage.removeItem("clientName");

    navigate("/client/login");
  };

  const completedProjects = projects.filter(
    (project) => project.status === "Completed",
  ).length;

  const activeProjects = projects.filter(
    (project) => project.status === "In Progress",
  ).length;

  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";

      case "In Progress":
        return "bg-blue-100 text-blue-700";

      case "Assigned":
        return "bg-purple-100 text-purple-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF2E1]">
      {/* Header */}
      <header className="bg-white border-b border-[#E8DCCB] px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-black">
          <span className="text-orange-500">.</span>
        </h1>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="font-semibold text-black">{clientName}</p>
            <p className="text-sm text-gray-500">Client</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-[#151613] text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 md:p-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-black">
              Welcome, {clientName}!
            </h2>

            <p className="text-gray-500 mt-2">
              Track and manage your creative projects.
            </p>
          </div>

          <button
            onClick={() => navigate("/client/request-project")}
            className="bg-[#151613] text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            + Request New Project
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center py-10 text-gray-600">
            Loading your projects...
          </p>
        )}

        {/* Error */}
        {error && <p className="text-center py-5 text-red-600">{error}</p>}

        {!loading && !error && (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-gray-500">Total Projects</p>
                <h3 className="text-3xl font-bold mt-3">{projects.length}</h3>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-gray-500">In Progress</p>
                <h3 className="text-3xl font-bold mt-3">{activeProjects}</h3>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-gray-500">Completed Projects</p>
                <h3 className="text-3xl font-bold mt-3">{completedProjects}</h3>
              </div>
            </div>

            {/* Projects Table */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-[#E8DCCB]">
                <h3 className="text-xl font-bold text-black">My Projects</h3>

                <p className="text-sm text-gray-500 mt-1">
                  Check the latest status of your projects.
                </p>
              </div>

              {projects.length === 0 ? (
                <div className="p-10 text-center">
                  <h3 className="text-xl font-semibold text-gray-700">
                    No Projects Found
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Submit your first project request to get started.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-[#FFF2E1]">
                      <tr>
                        <th className="p-4">Project Name</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Deadline</th>
                        <th className="p-4">Assigned Employee</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Check Details</th>
                      </tr>
                    </thead>

                    <tbody>
                      {projects.map((project) => (
                        <tr
                          key={project.id}
                          className="border-t border-[#E8DCCB]"
                        >
                          <td className="p-4 font-medium text-black">
                            {project.project_name}
                          </td>

                          <td className="p-4 text-gray-600">
                            {project.category}
                          </td>

                          <td className="p-4 text-gray-600">
                            {project.deadline}
                          </td>

                          <td className="p-4 text-gray-600">
                            {project.employee_name || "Not Assigned"}
                          </td>

                          <td className="p-4">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(project.status)}`}
                            >
                              {project.status}
                            </span>
                          </td>

                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              {/* View Details */}
                              <button
                                onClick={() =>
                                  navigate(`/project/${project.id}`)
                                }
                                className="bg-[#151613] text-white px-3 py-2 rounded-lg hover:bg-gray-800 transition"
                              >
                                View Details
                              </button>

                              {/* Edit Project */}
                              {project.status === "Pending" ? (
                                <button
                                  onClick={() =>
                                    navigate(
                                      `/client/edit-project/${project.id}`,
                                    )
                                  }
                                  className="bg-green-600 font-bold text-black px-5 py-2 rounded-lg hover:bg-green-700 transition"
                                >
                                  Edit
                                </button>
                              ) : (
                                <button
                                  disabled
                                  className="bg-gray-200 text-gray-500 px-3 py-2 rounded-lg cursor-not-allowed"
                                  title="Only pending projects can be edited"
                                >
                                  Edit
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
