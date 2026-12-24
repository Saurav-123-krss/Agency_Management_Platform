import { useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminHeader from "../../components/admin/AdminHeader.jsx";

export default function Clients() {
  const [clients] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      company: "Tech Solutions",
      phone: "+91 9876543210",
      projects: 3,
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Singh",
      email: "priya@gmail.com",
      company: "Creative Studio",
      phone: "+91 9876543211",
      projects: 2,
      status: "Active",
    },
    {
      id: 3,
      name: "Amit Verma",
      email: "amit@gmail.com",
      company: "Digital World",
      phone: "+91 9876543212",
      projects: 1,
      status: "Inactive",
    },
    {
      id: 4,
      name: "Sneha Gupta",
      email: "sneha@gmail.com",
      company: "Business Hub",
      phone: "+91 9876543213",
      projects: 4,
      status: "Active",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredClients = clients.filter((client) =>
    `${client.name} ${client.email} ${client.company}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-8">
          {/* Page Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-black">Clients</h1>

            <p className="text-gray-500 mt-2">
              Manage and view all your agency clients.
            </p>
          </div>

          {/* Search and Client Count */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-black">
                  All Clients ({filteredClients.length})
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  View client information and project details.
                </p>
              </div>

              <input
                type="text"
                placeholder="Search clients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-[#E8DCCB] rounded-lg px-4 py-3 outline-none focus:border-black w-full md:w-72"
              />
            </div>
          </div>

          {/* Clients Table */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-gray-500 text-sm">
                    <th className="py-4">Client</th>
                    <th className="py-4">Company</th>
                    <th className="py-4">Phone</th>
                    <th className="py-4">Projects</th>
                    <th className="py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredClients.map((client) => (
                    <tr
                      key={client.id}
                      className="border-b last:border-0 hover:bg-[#FFF9F1] transition"
                    >
                      <td className="py-4">
                        <p className="font-semibold text-black">
                          {client.name}
                        </p>

                        <p className="text-sm text-gray-500">{client.email}</p>
                      </td>

                      <td className="py-4 text-gray-600">{client.company}</td>

                      <td className="py-4 text-gray-600">{client.phone}</td>

                      <td className="py-4 font-semibold text-black">
                        {client.projects}
                      </td>

                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            client.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {client.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredClients.length === 0 && (
                <p className="text-center text-gray-500 py-8">
                  No clients found.
                </p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
