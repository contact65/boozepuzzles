import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const AdminFaqApi = createApi({
  reducerPath: "adminFaqApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1/admin",
  }),
  tagTypes: ["Faq"],
  endpoints: (builder) => ({
    getFaqs: builder.query({
      query: (token) => ({
        url: `/faq`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["Faq"],
    }),
    createFaq: builder.mutation({
      query: ({ data, token }) => ({
        url: `/faq`,
        method: "POST",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      /* invalidatesTags: ["Faq"], */
    }),

    deleteFaq: builder.mutation({
      query: ({ token, id }) => ({
        url: `/faq?faqId=${id}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["Faq"],
    }),
    modifyFaq: builder.mutation({
      query: ({ data, token, id }) => ({
        url: `/faq?faqId=${id}`,
        method: "PUT",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      /* invalidatesTags: ["Faq"], */
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const {
  useGetFaqsQuery,
  useCreateFaqMutation,
  useDeleteFaqMutation,
  useModifyFaqMutation,
} = AdminFaqApi;
