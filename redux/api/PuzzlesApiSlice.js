import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const puzzlesApi = createApi({
  reducerPath: "faqsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1/puzzles",
  }),
  endpoints: (builder) => ({
    getPuzzles: builder.query({
      query: (token) => ({
        url: `/`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const { useGetPuzzlesQuery } = puzzlesApi;
