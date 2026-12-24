import { useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminHeader from "../../components/admin/AdminHeader.jsx";

export default function Projects() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "E-commerce Website",
      client: "Rahul Sharma",
      employee: "Amit Kumar",
      deadline: "28 Dec 2026",
      status: "In Progress",
    },
    {
      id: 2,
      name: "Brand Identity Design",
      client: "Priya Singh",
      employee: "Neha Verma",
      deadline: "30 Dec 2026",
      status: "Pending",
    },
    {
      id: 3,
      name: "Mobile App UI",
      client: "Rohit Verma",
      employee: "Ankit Raj",
      deadline: "02 Jan 2027",
      status: "Completed",
    },
    {
      id: 4,
      name: "Business Website",
      client: "Sneha Gupta",
      employee: "Amit Kumar",
      deadline: "05 Jan 2027",
      status: "In Progress",
    },
  ]);

  const employees = ["Amit Kumar", "Neha Verma", "Rahul Singh"];

  const [selectedEmployees, setSelectedEmployees] = useState({});
  const [message, setMessage] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      `${project.name} ${project.client} ${project.employee}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleAssign = (projectId) => {
    const employee = selectedEmployees[projectId];

    if (!employee) {
      setMessage("Please select an employee first.");
      return;
    }

    setProjects((previousProjects) =>
      previousProjects.map((project) =>
        project.id === projectId ? { ...project, employee } : project,
      ),
    );

    setMessage("Employee assigned successfully!");
  };

  const statusStyles = {
    "In Progress": "bg-blue-100 text-blue-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Completed: "bg-green-100 text-green-700",
  };

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-black">Projects</h1>

            <p className="text-gray-500 mt-2">
              Manage projects and assign employees.
            </p>
          </div>

          {message && (
            <div className="bg-green-100 text-green-700 p-4 rounded-lg mb-5">
              {message}
            </div>
          )}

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
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="overflow-x-auto">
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
                  {filteredProjects.map((project) => (
                    <tr key={project.id} className="border-b last:border-0">
                      <td className="py-4 font-semibold text-black">
                        {project.name}
                      </td>

                      <td className="py-4 text-gray-600">{project.client}</td>

                      <td className="py-4">
                        <select
                          value={
                            selectedEmployees[project.id] ?? project.employee
                          }
                          onChange={(e) =>
                            setSelectedEmployees((previous) => ({
                              ...previous,
                              [project.id]: e.target.value,
                            }))
                          }
                          className="border border-[#E8DCCB] rounded-lg p-2 outline-none"
                        >
                          {employees.map((employee) => (
                            <option key={employee} value={employee}>
                              {employee}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="py-4 text-gray-600">{project.deadline}</td>

                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            statusStyles[project.status]
                          }`}
                        >
                          {project.status}
                        </span>
                      </td>

                      <td className="py-4">
                        <button
                          onClick={() => handleAssign(project.id)}
                          className="bg-[#151613] text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                        >
                          Assign
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredProjects.length === 0 && (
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
