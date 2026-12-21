import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const DashboardApi = createApi({
  reducerPath: "DashboardApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1/admin",
  }),
  endpoints: (builder) => ({
    getDashboardInfo: builder.query({
      query: (token) => ({
        url: `/dashboard`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const { useGetDashboardInfoQuery } = DashboardApi;
