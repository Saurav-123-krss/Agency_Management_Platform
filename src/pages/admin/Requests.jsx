import { useState } from "react";

const initialRequests = [
  {
    id: 1,
    client: "Rahul Sharma",
    project: "E-commerce Website",
    budget: "₹50,000",
    date: "24 Dec 2026",
    status: "Pending",
  },
  {
    id: 2,
    client: "Priya Singh",
    project: "Brand Identity Design",
    budget: "₹25,000",
    date: "23 Dec 2026",
    status: "Pending",
  },
  {
    id: 3,
    client: "Amit Verma",
    project: "Mobile Application",
    budget: "₹80,000",
    date: "22 Dec 2026",
    status: "Accepted",
  },
];

export default function Requests() {
  const [requests, setRequests] = useState(initialRequests);

  const updateStatus = (id, newStatus) => {
    setRequests((previousRequests) =>
      previousRequests.map((request) =>
        request.id === id ? { ...request, status: newStatus } : request,
      ),
    );
  };

  return (
    <div className="flex min-h-screen bg-[#FFF2E1]">
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black">Project Requests</h1>

          <p className="text-gray-500 mt-2">
            Manage project requests submitted by your clients.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#E8DCCB] text-gray-500 text-sm">
                  <th className="py-4">Client</th>
                  <th className="py-4">Project</th>
                  <th className="py-4">Budget</th>
                  <th className="py-4">Date</th>
                  <th className="py-4">Status</th>
                  <th className="py-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-b border-[#E8DCCB] last:border-0"
                  >
                    <td className="py-4 font-semibold">{request.client}</td>

                    <td className="py-4">{request.project}</td>

                    <td className="py-4">{request.budget}</td>

                    <td className="py-4">{request.date}</td>

                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          request.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : request.status === "Accepted"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {request.status}
                      </span>
                    </td>

                    <td className="py-4">
                      {request.status === "Pending" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateStatus(request.id, "Accepted")}
                            className="bg-green-600 text-white px-3 py-2 rounded-lg text-xs"
                          >
                            Accept
                          </button>

                          <button
                            onClick={() => updateStatus(request.id, "Rejected")}
                            className="bg-red-500 text-white px-3 py-2 rounded-lg text-xs"
                          >
                            Reject
                          </button>
                        </div>
                      )}

                      {request.status !== "Pending" && (
                        <span className="text-gray-400 text-sm">No action</span>
                      )}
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
