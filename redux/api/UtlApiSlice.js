import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const UtlApis = createApi({
  reducerPath: "utlApis",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1",
  }),
  endpoints: (builder) => ({
    getUserSideFaqs: builder.query({
      query: (token) => ({
        url: `/faq`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    updateBagNumber: builder.mutation({
      query: ({ token, bagId, data }) => ({
        url: `/admin/bag?bagId=${bagId}`,
        method: "POST",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    getBagNumbers: builder.query({
      query: (token) => ({
        url: `/admin/bag`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const {
  useGetUserSideFaqsQuery,
  useUpdateBagNumberMutation,
  useGetBagNumbersQuery,
} = UtlApis;
