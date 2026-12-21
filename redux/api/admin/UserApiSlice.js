import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const AdminApi = createApi({
  reducerPath: "userAPISlice",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1/admin",
  }),
  tagTypes: ["user"],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: ([token, page, limit, search]) => ({
        url: `/users?page=${page}&limit=${limit}&search=${search}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["user"],
    }),
    deleteUser: builder.mutation({
      query: ({ token, userId }) => ({
        url: `/users?id=${userId}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["user"],
    }),
    updateUserRole: builder.mutation({
      query: ({ token, userId }) => ({
        url: `/users?id=${userId}`,
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["user"],
    }),
    removeAdmin: builder.mutation({
      query: ({ token, userId }) => ({
        url: `/users?id=${userId}&purpose=deleteAdmin`,
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["user"],
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const {
  useGetUsersQuery,
  useDeleteUserMutation,
  useUpdateUserRoleMutation,
  useRemoveAdminMutation,
} = AdminApi;
