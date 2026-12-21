import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const PuzzleApi = createApi({
  reducerPath: "puzzleApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1/admin",
  }),
  tagTypes: ["Puzzle"],
  endpoints: (builder) => ({
    getPuzzles: builder.query({
      query: (token) => ({
        url: `/puzzle`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["Puzzle"],
    }),
    createPuzzle: builder.mutation({
      query: ({ data, token }) => ({
        url: `/puzzle`,
        method: "POST",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["Puzzle"],
    }),
    modifyPuzzle: builder.mutation({
      query: ({ data, token, id }) => ({
        url: `/puzzle?puzzle_id=${id}`,
        method: "PUT",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["Puzzle"],
    }),
    deletePuzzle: builder.mutation({
      query: ({ token, id }) => ({
        url: `/puzzle?puzzle_id=${id}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["Puzzle"],
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const {
  useGetPuzzlesQuery,
  useCreatePuzzleMutation,
  useModifyPuzzleMutation,
  useDeletePuzzleMutation,
} = PuzzleApi;
