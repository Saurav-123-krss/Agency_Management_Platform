import { useEffect, useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar.jsx";
import AdminHeader from "../../components/admin/AdminHeader.jsx";
import API from "../../api/axios";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchClients = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("access_token");

      const response = await API.get("/clients/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setClients(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load clients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const filteredClients = clients.filter((client) =>
    `${client.name} ${client.email}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-black">Clients</h1>

            <p className="mt-2 text-gray-500">
              Manage and view all your agency clients.
            </p>
          </div>

          {/* Search and Client Count */}
          <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-4 md:flex-row">
              <div>
                <h2 className="text-xl font-bold text-black">
                  All Clients ({filteredClients.length})
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  View client information and project details.
                </p>
              </div>

              <input
                type="text"
                placeholder="Search clients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-[#E8DCCB] px-4 py-3 outline-none focus:border-black md:w-72"
              />
            </div>
          </div>

          {/* Clients Table */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            {error && (
              <p className="mb-4 rounded-lg bg-red-100 p-4 text-red-700">
                {error}
              </p>
            )}

            {loading ? (
              <p className="py-8 text-center text-gray-500">
                Loading clients...
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b text-sm text-gray-500">
                      <th className="py-4">Client</th>
                      <th className="py-4">Client ID</th>
                      <th className="py-4">Projects</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredClients.map((client) => (
                      <tr
                        key={client.id}
                        className="border-b last:border-0 transition hover:bg-[#FFF9F1]"
                      >
                        <td className="py-4">
                          <p className="font-semibold text-black">
                            {client.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {client.email}
                          </p>
                        </td>

                        <td className="py-4 text-gray-600">#{client.id}</td>

                        <td className="py-4 font-semibold text-black">
                          {client.projects}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredClients.length === 0 && (
                  <p className="py-8 text-center text-gray-500">
                    No clients found.
                  </p>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
