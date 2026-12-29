import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      const token = localStorage.getItem("access_token");
      const role = localStorage.getItem("user_role");
      const userId = localStorage.getItem("user_id");

      if (!token || !role) {
        navigate("/admin/login");
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      try {
        let projectData;

        if (role === "admin") {
          const response = await API.get(`/projects/${id}`, config);
          projectData = response.data;
        } else if (role === "client") {
          const response = await API.get(`/projects/client/${userId}`, config);

          projectData = response.data.find(
            (item) => String(item.id) === String(id),
          );

          if (!projectData) {
            throw new Error("Project not found.");
          }
        } else {
          throw new Error("You don't have permission to view this project.");
        }

        setProject(projectData);
      } catch (err) {
        setError(
          err.response?.data?.detail ||
            err.message ||
            "Unable to load project details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id, navigate]);

  if (loading) {
    return <div className="p-10 text-center">Loading project details...</div>;
  }

  if (error || !project) {
    return (
      <div className="p-10 text-center text-red-500">
        {error || "Project not found"}

        <button
          onClick={() => navigate(-1)}
          className="mx-auto mt-4 block rounded bg-gray-800 px-5 py-2 text-white"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF2E1] p-6 text-black md:p-10">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-black hover:text-gray-500"
        >
          ← Back
        </button>

        <div className="rounded-xl border border-gray-800 bg-white p-6 md:p-8">
          <h1 className="mb-8 text-3xl font-bold">{project.project_name}</h1>

          <div className="grid gap-6 sm:grid-cols-2">
            <Detail label="Project ID" value={project.id} />

            <Detail
              label="Client Name"
              value={project.client_name || "Not available"}
            />

            <Detail label="Category" value={project.category} />

            <Detail
              label="Budget"
              value={`₹${project.budget ?? "Not available"}`}
            />

            <Detail label="Deadline" value={project.deadline} />

            <Detail
              label="Assigned Employee"
              value={project.employee_name || "Not Assigned"}
            />

            <Detail label="Project Status" value={project.status} />
          </div>

          <div className="mt-8">
            <h2 className="mb-3 text-lg font-semibold">Description</h2>

            <p className="min-w-0 max-w-full whitespace-pre-wrap wrap-anywhere">
              {project.description || "No description available."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-sm text-gray-400">{label}</p>
      <p className="font-medium wrap-anywhere">{value ?? "Not available"}</p>
    </div>
  );
}
