import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

export default function ProjectRequest() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    project_name: "",
    category: "",
    description: "",
    budget: "",
    deadline: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = localStorage.getItem("access_token");
    const role = localStorage.getItem("user_role");

    if (!token || role !== "client") {
      navigate("/client/login");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post(
        "/projects/create",
        {
          ...formData,
          budget: Number(formData.budget),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setSuccess("Project request submitted successfully!");

      setFormData({
        project_name: "",
        category: "",
        description: "",
        budget: "",
        deadline: "",
      });

      console.log("Created project:", response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to submit project request.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF2E1] px-4 py-10">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-lg md:p-10">
        <button
          onClick={() => navigate("/client/dashboard")}
          className="mb-6 text-sm font-medium text-gray-600 hover:text-black"
        >
          ← Back to Dashboard
        </button>

        <h1 className="mb-2 text-3xl font-bold text-black">
          Request a Project
        </h1>

        <p className="mb-8 text-gray-600">
          Tell us about your project. Our team will review your request.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block font-semibold text-black">
              Project Name
            </label>
            <input
              type="text"
              name="project_name"
              value={formData.project_name}
              onChange={handleChange}
              placeholder="Enter project name"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-black">
              Project Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-black outline-none focus:border-black"
            >
              <option value="">Select category</option>
              <option value="Graphic Design">Graphic Design</option>
              <option value="Video Editing">Video Editing</option>
              <option value="Logo Design">Logo Design</option>
              <option value="Social Media Design">Social Media Design</option>
              <option value="Web Design">Web Design</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-black">
              Project Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your project requirements..."
              rows="5"
              required
              wrap="soft"
              className="block w-full max-w-full resize-y overflow-y-auto wrap-break-word rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-black">
              Budget (₹)
            </label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="Enter your budget"
              min="1"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-black">
              Deadline
            </label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-black"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-100 p-3 text-red-700">{error}</p>
          )}

          {success && (
            <p className="rounded-lg bg-green-100 p-3 text-green-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800 disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Project Request"}
          </button>
        </form>
      </div>
    </div>
  );
}
