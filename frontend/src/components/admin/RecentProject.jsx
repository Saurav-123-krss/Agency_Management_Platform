import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios.js";

const statusStyles = {
  "In Progress": "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Assigned: "bg-purple-100 text-purple-700",
  Completed: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

export default function RecentProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const response = await API.get("/projects/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProjects(response.data.slice(-4).reverse());
      } catch (err) {
        setError(
          err.response?.data?.detail || "Unable to load recent projects.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm mt-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-black">Recent Projects</h2>

          <p className="text-sm text-gray-500 mt-1">
            Overview of your latest projects
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/projects")}
          className="text-sm font-semibold text-black hover:underline"
        >
          View All
        </button>
      </div>

      {loading ? (
        <p className="py-8 text-center text-gray-500">Loading projects...</p>
      ) : error ? (
        <p className="py-8 text-center text-red-500">{error}</p>
      ) : projects.length === 0 ? (
        <p className="py-8 text-center text-gray-500">No projects found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#E8DCCB] text-gray-500 text-sm">
                <th className="py-4">Project</th>
                <th className="py-4">Client</th>
                <th className="py-4">Employee</th>
                <th className="py-4">Deadline</th>
                <th className="py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b border-[#E8DCCB] last:border-0"
                >
                  <td className="py-4 font-semibold text-black">
                    {project.project_name}
                  </td>

                  <td className="py-4 text-gray-600">
                    {project.client_name || "Not Available"}
                  </td>

                  <td className="py-4 text-gray-600">
                    {project.employee_name || "Not Assigned"}
                  </td>

                  <td className="py-4 text-gray-600">
                    {project.deadline || "Not Set"}
                  </td>

                  <td className="py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        statusStyles[project.status] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {project.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
