import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  credentials: "include",

  prepareHeaders: (headers) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: "api",

  baseQuery,

  tagTypes: ["Auth", "Contacts", "Activities"],

  endpoints: (builder) => ({
    // AUTH
    signup: builder.mutation({
      query: (userData) => ({
        url: "/auth/signup",
        method: "POST",
        body: userData,
      }),
    }),

    signin: builder.mutation({
      query: (userData) => ({
        url: "/auth/signin",
        method: "POST",
        body: userData,
      }),
    }),

    refresh: builder.mutation({
      query: () => ({
        url: "/auth/refresh",
        method: "POST",
      }),
    }),

    logout: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),

      invalidatesTags: ["Auth", "Contacts", "Activities"],
    }),

    getMe: builder.query({
      query: () => "/auth/me",
      providesTags: ["Auth"],
    }),

    // GET CONTACTS
    getContacts: builder.query({
      query: ({ page = 1, search = "", status = "All" } = {}) => {
        const params = new URLSearchParams();

        params.append("page", page);

        if (search) {
          params.append("search", search);
        }

        if (status !== "All") {
          params.append("status", status);
        }

        return `/contacts?${params.toString()}`;
      },

      providesTags: ["Contacts"],
    }),

    // GET SINGLE CONTACT
    getContact: builder.query({
      query: (id) => `/contacts/${id}`,

      providesTags: ["Contacts"],
    }),

    // CREATE CONTACT
    createContact: builder.mutation({
      query: (contactData) => ({
        url: "/contacts",
        method: "POST",
        body: contactData,
      }),

      invalidatesTags: ["Contacts", "Activities"],
    }),

    // UPDATE CONTACT
    updateContact: builder.mutation({
      query: ({ id, ...contactData }) => ({
        url: `/contacts/${id}`,
        method: "PUT",
        body: contactData,
      }),

      invalidatesTags: ["Contacts", "Activities"],
    }),

    // DELETE CONTACT
    deleteContact: builder.mutation({
      query: (id) => ({
        url: `/contacts/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: ["Contacts", "Activities"],
    }),

    // ACTIVITY LOG
    getActivities: builder.query({
      query: ({ page = 1, limit = 10 } = {}) => {
        return `/activities?page=${page}&limit=${limit}`;
      },

      providesTags: ["Activities"],
    }),
  }),
});

export const {
  useSignupMutation,
  useSigninMutation,
  useRefreshMutation,
  useLogoutMutation,
  useGetMeQuery,

  useGetContactsQuery,
  useGetContactQuery,
  useCreateContactMutation,
  useUpdateContactMutation,
  useDeleteContactMutation,

  useGetActivitiesQuery,
} = apiSlice;
