// ?variant="standard" title="AdminSidebar.jsx" id="63821"
import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "⌂" },
    { name: "Requests", path: "/admin/requests", icon: "📩" },
    { name: "Projects", path: "/admin/projects", icon: "📁" },
    { name: "Employees", path: "/admin/employees", icon: "👥" },
    { name: "Clients", path: "/admin/clients", icon: "👤" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-[#E8DCCB] p-6">
      <h2 className="text-2xl font-bold text-black mb-10">
        Creative<span className="text-orange-500">.</span>
      </h2>

      <nav className="space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                isActive
                  ? "bg-[#151613] text-white"
                  : "text-gray-600 hover:bg-[#FFF2E1]"
              }`
            }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
