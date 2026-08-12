import { useState } from "react";

import {
  useGetContactsQuery,
  useCreateContactMutation,
  useUpdateContactMutation,
  useDeleteContactMutation,
} from "../features/api/apiSlice.js";

import Navbar from "../coponents/Navbar.jsx";
import AddContact from "../coponents/AddContact.jsx";
import ExportContacts from "../coponents/ExportContacts.jsx";
import Swal from "sweetalert2";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  status: "Lead",
  notes: "",
};

const Contacts = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);

  const [editingContact, setEditingContact] = useState(null);

  const [formData, setFormData] = useState(initialForm);

  const [formError, setFormError] = useState("");

  const { data, isLoading, isFetching, error } = useGetContactsQuery({
    page,
    search,
    status,
  });

  const contacts = data?.data || [];

  const pagination = data?.pagination || {};

  const [createContact, { isLoading: isCreating }] = useCreateContactMutation();

  const [updateContact, { isLoading: isUpdating }] = useUpdateContactMutation();

  const [deleteContact, { isLoading: isDeleting }] = useDeleteContactMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = () => {
    setEditingContact(null);

    setFormData(initialForm);

    setFormError("");

    setShowModal(true);
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);

    setFormData({
      name: contact.name || "",
      email: contact.email || "",
      phone: contact.phone || "",
      company: contact.company || "",
      status: contact.status || "Lead",
      notes: contact.notes || "",
    });

    setFormError("");

    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);

    setEditingContact(null);

    setFormData(initialForm);

    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError("");

    try {
      if (editingContact) {
        await updateContact({
          id: editingContact._id,
          ...formData,
        }).unwrap();
      } else {
        await createContact(formData).unwrap();
      }

      handleClose();
    } catch (error) {
      setFormError(error?.data?.message || "Something went wrong.");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This contact will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      await deleteContact(id).unwrap();

      await Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
        timerProgressBar: true,
      });
    } catch (error) {
      await Swal.fire({
        title: "Error!",
        text: error?.data?.message || "Failed to delete contact.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);

    setPage(1);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);

    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {showAddContact && (
        <AddContact onClose={() => setShowAddContact(false)} />
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Contacts</h1>

              <p className="mt-1 text-sm text-gray-500">Manage your contacts</p>
            </div>

            <div className="flex items-center gap-3">
              <ExportContacts />

              <button
                type="button"
                onClick={() => setShowAddContact(true)}
                className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                + Add Contact
              </button>
            </div>
          </div>
        </header>

        <div className="mb-6 rounded-xl border bg-white p-4 shadow-sm mt-3">
          <div className="flex flex-col gap-4 md:flex-row">
            

            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Search
              </label>

              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search by name or email..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="w-full md:w-52">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                value={status}
                onChange={handleStatusChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="All">All Status</option>

                <option value="Lead">Lead</option>

                <option value="Prospect">Prospect</option>

                <option value="Customer">Customer</option>
              </select>
            </div>
          </div>
        </div>

        {isLoading && (
          <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
            Loading contacts...
          </div>
        )}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
            {error?.data?.message || "Failed to load contacts"}
          </div>
        )}

        {!isLoading && !error && (
          <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Name
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Email
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Phone
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Company
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                  {contacts.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-10 text-center text-gray-500"
                      >
                        No contacts found
                      </td>
                    </tr>
                  ) : (
                    contacts.map((contact) => (
                      <tr key={contact._id} className="hover:bg-gray-50">
                        <td className="whitespace-nowrap px-6 py-4">
                          <span className="font-medium text-gray-900">
                            {contact.name}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          {contact.email}
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          {contact.phone}
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          {contact.company}
                        </td>

                        <td className="whitespace-nowrap px-6 py-4">
                          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                            {contact.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleEdit(contact)}
                            className="mr-3 text-sm font-medium text-blue-600 hover:text-blue-800"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => handleDelete(contact._id)}
                            className="text-sm font-medium text-red-600 hover:text-red-800 disabled:opacity-50"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 border-t px-6 py-4 sm:flex-row">
              <p className="text-sm text-gray-500">
                Page {pagination.page || page} of {pagination.totalPages || 1} (
                {pagination.total || 0} contacts)
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page === 1 || isFetching}
                  onClick={() => setPage((prev) => prev - 1)}
                  className="rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>

                <span className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white">
                  {page}
                </span>

                <button
                  type="button"
                  disabled={page >= (pagination.totalPages || 1) || isFetching}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingContact ? "Edit Contact" : "Add Contact"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {editingContact
                    ? "Update contact information"
                    : "Create a new contact"}
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="text-2xl text-gray-400 hover:text-gray-700"
              >
                ×
              </button>
            </div>

            {formError && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter name"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Phone
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Company
                </label>

                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Enter company"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="Lead">Lead</option>

                  <option value="Prospect">Prospect</option>

                  <option value="Customer">Customer</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Enter notes"
                  rows="3"
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isCreating || isUpdating}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isCreating || isUpdating
                    ? "Saving..."
                    : editingContact
                      ? "Update Contact"
                      : "Create Contact"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contacts;
