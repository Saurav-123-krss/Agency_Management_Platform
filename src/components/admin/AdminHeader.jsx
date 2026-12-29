import { useNavigate } from "react-router-dom";

export default function AdminHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_role");

    localStorage.removeItem("isAdminLoggedIn");
    localStorage.removeItem("isEmployeeLoggedIn");
    localStorage.removeItem("isClientLoggedIn");

    navigate("/");
  };

  return (
    <header className="flex items-center justify-between bg-white px-8 py-5 border-b border-[#E8DCCB]">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-black">Admin Dashboard</h1>

        <p className="text-sm text-gray-500 mt-1">
          Manage your agency
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Notification */}
        <button className="relative text-2xl">
          🔔
          <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#FFF2E1] flex items-center justify-center font-bold">
            A
          </div>

          <div>
            <p className="font-semibold text-black">Admin</p>

            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="bg-[#151613] text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
