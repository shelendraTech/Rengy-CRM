import { useGetActivitiesQuery } from "../features/api/apiSlice.js";

import Navbar from  "../coponents/Navbar.jsx";
import { useState } from "react";

const ActivityLogs = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, error } = useGetActivitiesQuery({
    page,
    limit: 10,
  });

  const activities = data?.data || [];
  const pagination = data?.pagination || {};

  const getActionStyle = (action) => {
    switch (action) {
      case "ADD":
        return "bg-green-100 text-green-700";

      case "EDIT":
        return "bg-blue-100 text-blue-700";

      case "DELETE":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Loading */}

        {isLoading && (
          <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
            Loading activity logs...
          </div>
        )}

        {/* Error */}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
            {error?.data?.message || "Failed to load activity logs"}
          </div>
        )}

        {/* Activity Table */}

        {!isLoading && !error && (
          <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Action
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Contact
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Email
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Date
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                  {activities.length === 0 ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-6 py-10 text-center text-gray-500"
                      >
                        No activity logs found
                      </td>
                    </tr>
                  ) : (
                    activities.map((activity) => (
                      <tr key={activity._id} className="hover:bg-gray-50">
                        {/* Action */}

                        <td className="whitespace-nowrap px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getActionStyle(
                              activity.action,
                            )}`}
                          >
                            {activity.action}
                          </span>
                        </td>

                        {/* Contact */}

                        <td className="whitespace-nowrap px-6 py-4">
                          <span className="font-medium text-gray-900">
                            {activity.contactName || "-"}
                          </span>
                        </td>

                        {/* Email */}

                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          {activity.metadata?.email || "-"}
                        </td>

                        {/* Date */}

                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          {activity.createdAt
                            ? new Date(activity.createdAt).toLocaleString()
                            : "-"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="flex items-center justify-between border-t px-6 py-4">
                <p className="text-sm text-gray-500">
                  Page {pagination.page || page} of {pagination.totalPages || 1}
                </p>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={page === 1 || isFetching}
                    onClick={() => setPage((prev) => prev - 1)}
                    className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50"
                  >
                    Previous
                  </button>

                  <span className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white">
                    {page}
                  </span>

                  <button
                    type="button"
                    disabled={
                      page >= (pagination.totalPages || 1) || isFetching
                    }
                    onClick={() => setPage((prev) => prev + 1)}
                    className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ActivityLogs;
