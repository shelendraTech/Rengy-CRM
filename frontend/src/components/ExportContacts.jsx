import Swal from "sweetalert2";

import { useGetContactsQuery } from "../features/api/apiSlice.js";

const ExportContacts = () => {
  const { data, isLoading } = useGetContactsQuery({
    page: 1,
    search: "",
    status: "All",
  });

  const handleExport = async () => {
    try {
      if (isLoading) {
        return;
      }

      const contacts = data?.data || [];

      if (contacts.length === 0) {
        await Swal.fire({
          title: "No Contacts",
          text: "There are no contacts available to export.",
          icon: "info",
          confirmButtonText: "OK",
        });

        return;
      }

      // CSV headers
      const headers = ["Name", "Email", "Phone", "Company", "Status", "Notes"];

      // CSV rows
      const rows = contacts.map((contact) => [
        contact.name,
        contact.email,
        contact.phone,
        contact.company,
        contact.status,
        contact.notes,
      ]);

      // Escape CSV values
      const escapeCSV = (value) => {
        if (value === null || value === undefined) {
          return "";
        }

        const stringValue = String(value);

        return `"${stringValue.replace(/"/g, '""')}"`;
      };

      // Create CSV content
      const csvContent = [headers, ...rows]
        .map((row) => row.map(escapeCSV).join(","))
        .join("\n");

      // Create Blob
      const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      // Create download URL
      const url = URL.createObjectURL(blob);

      // Create download link
      const link = document.createElement("a");

      link.href = url;

      link.download = "contacts.csv";

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      // Cleanup
      URL.revokeObjectURL(url);

      // Success message
      await Swal.fire({
        title: "Export Successful!",
        text: `${contacts.length} contacts exported successfully.`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
        timerProgressBar: true,
      });
    } catch (error) {
      console.error("CSV export error:", error);

      await Swal.fire({
        title: "Export Failed",
        text: "Unable to export contacts.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={isLoading}
      className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isLoading ? "Loading..." : "Export CSV"}
    </button>
  );
};

export default ExportContacts;
