import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/axios";

export default function EditProject() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    projectName: "",
    category: "",
    description: "",
    budget: "",
    deadline: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch existing project details
  useEffect(() => {
    const fetchProject = async () => {
      const token = localStorage.getItem("access_token");
      const userId = localStorage.getItem("user_id");

      if (!token || !userId) {
        navigate("/client/login");
        return;
      }

      try {
        const response = await API.get(`/projects/client/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const project = response.data.find(
          (item) => String(item.id) === String(id),
        );

        if (!project) {
          setError("Project not found.");
          return;
        }

        if (project.status !== "Pending") {
          setError("Only pending projects can be edited.");
          return;
        }

        setFormData({
          projectName: project.project_name || "",
          category: project.category || "",
          description: project.description || "",
          budget: project.budget || "",
          deadline: project.deadline || "",
        });
      } catch (err) {
        setError(err.response?.data?.detail || "Unable to load project.");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id, navigate]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update project in PostgreSQL through FastAPI
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access_token");
    const userId = localStorage.getItem("user_id");

    if (!token || !userId) {
      navigate("/client/login");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await API.put(
        `/projects/${id}/client/${userId}`,
        {
          project_name: formData.projectName,
          category: formData.category,
          description: formData.description,
          budget: Number(formData.budget),
          deadline: formData.deadline,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Project updated successfully!");

      navigate("/client/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to update project.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFF2E1] flex items-center justify-center">
        <p>Loading project details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FFF2E1] flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
          <h2 className="text-xl font-bold text-red-600">{error}</h2>

          <button
            onClick={() => navigate("/client/dashboard")}
            className="mt-5 bg-[#151613] text-white px-5 py-2 rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF2E1] p-6 md:p-10">
      <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-bold text-black mb-2">Edit Project</h1>

        <p className="text-gray-500 mb-8">Update your project details below.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-medium mb-2">Project Name</label>

            <input
              type="text"
              name="projectName"
              value={formData.projectName}
              onChange={handleChange}
              required
              className="w-full border border-[#E8DCCB] rounded-lg p-3 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Project Category</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full border border-[#E8DCCB] rounded-lg p-3 outline-none"
            >
              <option value="">Select Category</option>
              <option value="Web Development">Web Development</option>
              <option value="Graphic Design">Graphic Design</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Project Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
              className="w-full border border-[#E8DCCB] rounded-lg p-3 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Budget (₹)</label>

            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              min="1"
              required
              className="w-full border border-[#E8DCCB] rounded-lg p-3 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Deadline</label>

            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
              className="w-full border border-[#E8DCCB] rounded-lg p-3 outline-none focus:border-black"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="bg-[#151613] text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/client/dashboard")}
              className="border border-[#E8DCCB] px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
