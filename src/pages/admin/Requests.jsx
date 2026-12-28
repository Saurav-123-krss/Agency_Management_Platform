import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import API from "../../api/axios.js";

export default function Requests() {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Assigned":
        return "bg-blue-100 text-blue-700";

      case "In Progress":
        return "bg-purple-100 text-purple-700";

      case "Completed":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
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

        setRequests(projectsResponse.data);
        setEmployees(employeesResponse.data);
      } catch (err) {
        setError(err.response?.data?.detail || "Unable to load requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleStatusChange = (id, status) => {
    const updatedRequests = requests.map((request) =>
      request.id === id ? { ...request, status } : request,
    );

    updateRequests(updatedRequests);
  };

  const handleEmployeeChange = (id, employee) => {
    const updatedRequests = requests.map((request) =>
      request.id === id ? { ...request, selectedEmployee: employee } : request,
    );

    updateRequests(updatedRequests);
  };

  const handleAssign = async (projectId) => {
    const request = requests.find((item) => item.id === projectId);

    if (!request?.selectedEmployee) {
      alert("Please select an employee first.");
      return;
    }

    try {
      const token = localStorage.getItem("access_token");

      await API.put(
        `/projects/${projectId}/assign`,
        {
          employee_id: Number(request.selectedEmployee),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Employee assigned successfully!");

      setRequests((prev) =>
        prev.map((item) =>
          item.id === projectId
            ? {
                ...item,
                employee_id: Number(request.selectedEmployee),
                status: "Assigned",
              }
            : item,
        ),
      );
    } catch (error) {
      alert(error.response?.data?.detail || "Assignment failed.");
    }
  };
  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-6 md:p-8">
          <h1 className="text-3xl font-bold text-black">Project Requests</h1>

          <p className="text-gray-500 mt-2 mb-8">
            Review requests and assign projects to employees.
          </p>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-[#E8DCCB]">
              <h2 className="text-xl font-bold">
                All Requests ({requests.length})
              </h2>
            </div>

            {requests.length === 0 ? (
              <p className="p-10 text-center text-gray-500">
                No project requests found.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#FFF2E1]">
                    <tr>
                      <th className="p-4">Client</th>
                      <th className="p-4">Project</th>
                      <th className="p-4">Budget</th>
                      <th className="p-4">Deadline</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Employee</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {requests.map((request) => (
                      <tr
                        key={request.id}
                        className="border-t border-[#E8DCCB]"
                      >
                        <td className="p-4">{request.client_name}</td>

                        <td className="p-4 font-medium">
                          {request.project_name}
                        </td>

                        <td className="p-4">₹{request.budget}</td>

                        <td className="p-4">{request.deadline}</td>

                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(request.status)}`}
                          >
                            {request.status}
                          </span>
                        </td>

                        <td className="p-4">
                          {request.status === "Accepted" ||
                          request.status === "Assigned" ? (
                            <select
                              value={setEmployees || ""}
                              onChange={(e) =>
                                setSelectedEmployee(e.target.value)
                              }
                              className="border rounded-lg p-2"
                            >
                              <option value="">Select Employee</option>

                              {employees.map((employee) => (
                                <option key={employee.id} value={employee.id}>
                                  {employee.name}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="text-gray-400">Not Available</span>
                          )}
                        </td>

                        <td className="p-4">
                          <div className="flex flex-wrap gap-2">
                            {/* View Details */}

                            <button
                              onClick={() => navigate(`/project/${request.id}`)}
                              className="bg-[#FFF2E1] text-black px-3 py-2 rounded-lg hover:bg-[#E8DCCB] transition"
                            >
                              View Details
                            </button>

                            {request.status === "Pending" ? (
                              <>
                                <button
                                  onClick={() =>
                                    handleStatusChange(request.id, "Accepted")
                                  }
                                  className="bg-green-600 text-white px-3 py-1 rounded-lg"
                                >
                                  Accept
                                </button>

                                <button
                                  onClick={() =>
                                    handleStatusChange(request.id, "Rejected")
                                  }
                                  className="bg-red-500 text-white px-3 py-2 rounded-lg"
                                >
                                  Reject
                                </button>
                              </>
                            ) : request.status === "Accepted" ? (
                              <button
                                onClick={() => handleAssign(request.id)}
                                disabled={!request.selectedEmployee}
                                className="bg-[#151613] text-white px-3 py-2 rounded-lg disabled:opacity-40"
                              >
                                Assign
                              </button>
                            ) : request.status === "Assigned" ? (
                              <span className="text-green-700 font-medium">
                                Assigned ✓
                              </span>
                            ) : (
                              <span className="text-gray-400">Rejected</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
