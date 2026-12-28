import { useEffect, useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminHeader from "../../components/admin/AdminHeader.jsx";
import RecentProjects from "../../components/admin/RecentProject.jsx";
import API from "../../api/axios.js";

export default function AdminDash() {
  const [stats, setStats] = useState([
    { title: "Total Projects", value: 0, icon: "📁" },
    { title: "Pending Requests", value: 0, icon: "📩" },
    { title: "Total Employees", value: 0, icon: "👥" },
    { title: "Completed Projects", value: 0, icon: "✅" },
  ]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const [projectsResponse, employeesResponse] = await Promise.all([
          API.get("/projects/", config),
          API.get("/employees/", config),
        ]);

        const projects = projectsResponse.data;
        const employees = employeesResponse.data;

        setStats([
          {
            title: "Total Projects",
            value: projects.length,
            icon: "📁",
          },
          {
            title: "Pending Requests",
            value: projects.filter((project) => project.status === "Pending")
              .length,
            icon: "📩",
          },
          {
            title: "Total Employees",
            value: employees.length,
            icon: "👥",
          },
          {
            title: "Completed Projects",
            value: projects.filter((project) => project.status === "Completed")
              .length,
            icon: "✅",
          },
        ]);
      } catch (err) {
        setError(
          err.response?.data?.detail || "Unable to load dashboard data.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-8">
          {error && <p className="mb-4 text-red-600">{error}</p>}

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {stats.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <div className="text-3xl mb-4">{item.icon}</div>

                <h2 className="text-gray-500 text-sm">{item.title}</h2>

                <p className="text-3xl font-bold text-black mt-2">
                  {loading ? "..." : item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
            <h2 className="text-xl font-bold text-black mb-4">
              Recent Activity
            </h2>

            <RecentProjects />
          </div>
        </main>
      </div>
    </div>
  );
}
