import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function EmployeeDashboard() {
  const employeeName = "Amit Kumar";

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "E-commerce Website",
      client: "Rahul Sharma",
      deadline: "28 Dec 2026",
      status: "In Progress",
    },
    {
      id: 2,
      name: "Business Website",
      client: "Sneha Gupta",
      deadline: "05 Jan 2027",
      status: "Pending",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setProjects((previousProjects) =>
      previousProjects.map((project) =>
        project.id === id ? { ...project, status: newStatus } : project,
      ),
    );
  };

  const completedProjects = projects.filter(
    (project) => project.status === "Completed",
  ).length;

  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isEmployeeLoggedIn");

    if (isLoggedIn !== "true") {
      navigate("/employee/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isEmployeeLoggedIn");
    localStorage.removeItem("employeeName");

    navigate("/employee/login");
  };

  return (
    <div className="min-h-screen bg-[#FFF2E1]">
      {/* Header */}

      <header className="bg-white border-b border-[#E8DCCB] px-8 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-black">PixelFlow</h1>
          <p className="text-sm text-gray-500">Employee Portal</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#FFF2E1] flex items-center justify-center font-bold">
            A
          </div>

          <div>
            <p className="font-semibold text-black">{employeeName}</p>
            <p className="text-xs text-gray-500">Employee</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-[#151613] text-white px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black">
            Welcome back, {employeeName}!
          </h1>

          <p className="text-gray-500 mt-2">
            Here are the projects assigned to you.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <p className="text-gray-500 text-sm">Total Projects</p>
            <h2 className="text-3xl font-bold mt-2">{projects.length}</h2>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <p className="text-gray-500 text-sm">Completed Projects</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {completedProjects}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <p className="text-gray-500 text-sm">Pending Projects</p>
            <h2 className="text-3xl font-bold text-orange-500 mt-2">
              {
                projects.filter((project) => project.status === "Pending")
                  .length
              }
            </h2>
          </div>
        </div>

        {/* Projects Table */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-6">My Assigned Projects</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-4">Project</th>
                  <th className="py-4">Client</th>
                  <th className="py-4">Deadline</th>
                  <th className="py-4">Status</th>
                  <th className="py-4">Update Status</th>
                </tr>
              </thead>

              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-b last:border-0">
                    <td className="py-4 font-semibold">{project.name}</td>

                    <td className="py-4 text-gray-600">{project.client}</td>

                    <td className="py-4 text-gray-600">{project.deadline}</td>

                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                        {project.status}
                      </span>
                    </td>

                    <td className="py-4">
                      <select
                        value={project.status}
                        onChange={(e) =>
                          updateStatus(project.id, e.target.value)
                        }
                        className="border border-[#E8DCCB] rounded-lg p-2 outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
