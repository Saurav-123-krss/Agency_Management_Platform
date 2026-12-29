const projects = [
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
];

const statusStyles = {
  "In Progress": "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Completed: "bg-green-100 text-green-700",
};

export default function RecentProjects() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm mt-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-black">Recent Projects</h2>
          <p className="text-sm text-gray-500 mt-1">
            Overview of your latest projects
          </p>
        </div>

        <button className="text-sm font-semibold text-black hover:underline">
          View All
        </button>
      </div>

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
                  {project.name}
                </td>

                <td className="py-4 text-gray-600">{project.client}</td>

                <td className="py-4 text-gray-600">{project.employee}</td>

                <td className="py-4 text-gray-600">{project.deadline}</td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      statusStyles[project.status]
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
    </div>
  );
}
