import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminHeader from "../../components/admin/AdminHeader.jsx";
import RecentProjects from "../../components/admin/RecentProject.jsx";

export default function AdminDash() {
  const stats = [
    { title: "Total Projects", value: 120, icon: "📁" },
    { title: "Pending Requests", value: 18, icon: "📩" },
    { title: "Active Employees", value: 24, icon: "👥" },
    { title: "Completed Projects", value: 85, icon: "✅" },
  ];

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="flex-1">
        <AdminHeader />

        <main className="p-8">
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
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">
            <h2 className="text-xl font-bold text-black mb-4">
              Recent Activity
            </h2>

            <p className="text-gray-500">
              Your recent project activities will appear here.
            </p>

            <RecentProjects />
          </div>
        </main>
      </div>
    </div>
  );
}
